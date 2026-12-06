/**
 * AI勉強会 アジェンダ自動追加（Google Apps Script）
 *
 * 対象カレンダーを定期的に確認し、タイトルに「AI勉強会」（空白の有無は問わない）を含む予定の説明欄に
 * アジェンダがまだ無ければ、AI Park の最新状況（GitHub Issue）を反映したアジェンダを書き込む。
 *
 * 設置手順は同じフォルダの README.md を参照。
 */

// ===== 設定 =====
const CONFIG = {
  // 対象カレンダーのIDをここに設定する。メインカレンダーなら自分のメールアドレス
  // （サブカレンダーの場合は、カレンダーの設定 →「カレンダーの統合」に表示されるカレンダー ID）
  CALENDAR_ID: "YOUR_CALENDAR_ID",
  // この文字列をタイトルに含む予定を対象にする
  TITLE_KEYWORD: "AI勉強会",
  // 何日先までの予定を確認するか
  LOOKAHEAD_DAYS: 60,
  GITHUB_REPO: "kanta13jp1/ai-park",
  SITE_URL: "https://kanta13jp1.github.io/ai-park",
};

// アジェンダの目印。説明欄にこれがあれば追加済みとみなす（消すと次回の実行で作り直す）
const AGENDA_MARKER = "【アジェンダ（自動生成）】";
// 1回の実行で処理する予定の上限件数と、処理打ち切りの経過時間上限（4分）
const MAX_EVENTS_PER_RUN = 3;
const MAX_EXECUTION_MS = 4 * 60 * 1000;

/** タイトル照合用に半角・全角スペースを含む空白文字を除去する */
function normalizeTitle_(text) {
  return String(text || "").replace(/\s+/g, "");
}

/** 定期実行の本体：対象の予定にアジェンダを追加する */
function addAgendaToStudySessions() {
  if (!CONFIG.CALENDAR_ID || CONFIG.CALENDAR_ID === "YOUR_CALENDAR_ID") {
    throw new Error("CONFIG.CALENDAR_ID を設定してください");
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(0)) {
    console.log("他の実行が進行中のため今回の実行を見送ります");
    return;
  }

  try {
    const startedAt = Date.now();
    const calendar = CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
    if (!calendar) throw new Error("カレンダーが見つかりません: " + CONFIG.CALENDAR_ID);

    const now = new Date();
    const until = new Date(now.getTime() + CONFIG.LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000);
    const normalizedKeyword = normalizeTitle_(CONFIG.TITLE_KEYWORD);
    const targets = calendar
      .getEvents(now, until)
      .filter((e) => normalizeTitle_(e.getTitle()).indexOf(normalizedKeyword) !== -1)
      .filter((e) => (e.getDescription() || "").indexOf(AGENDA_MARKER) === -1);
    if (targets.length === 0) return;

    if (Date.now() - startedAt > MAX_EXECUTION_MS) {
      console.log(
        "実行時間が4分を超えたため残りの予定を次回実行に回します（残件数: " + targets.length + "件）"
      );
      return;
    }

    const status = fetchParkStatus_();
    let processed = 0;
    for (let i = 0; i < targets.length; i++) {
      if (processed >= MAX_EVENTS_PER_RUN) {
        const remaining = targets.length - processed;
        console.log(
          "1回の処理上限(" +
            MAX_EVENTS_PER_RUN +
            "件)に達したため残りの予定を次回実行に回します（残件数: " +
            remaining +
            "件）"
        );
        break;
      }
      if (Date.now() - startedAt > MAX_EXECUTION_MS) {
        const remaining = targets.length - processed;
        console.log(
          "実行時間が4分を超えたため残りの予定を次回実行に回します（残件数: " + remaining + "件）"
        );
        break;
      }

      const event = targets[i];
      const current = event.getDescription() || "";
      const agenda = buildAgenda(status, event.getStartTime(), CONFIG.SITE_URL);
      event.setDescription(current ? current + "\n\n" + agenda : agenda);
      processed += 1;
      console.log("アジェンダを追加: " + event.getTitle() + " " + event.getStartTime());
    }
  } finally {
    lock.releaseLock();
  }
}

/**
 * AI Park の状況（公開 Issue の一覧）を集める（test ラベルは除外）
 * GitHub API を直接呼ぶと Google の共有 IP の上限（403）に当たりやすいため、
 * サイトが公開している park-status.json を優先して読み、失敗したときだけ GitHub API を使う。
 */
function fetchParkStatus_() {
  const sources = [
    CONFIG.SITE_URL + "/park-status.json",
    "https://api.github.com/repos/" + CONFIG.GITHUB_REPO + "/issues?state=open&per_page=100&sort=created&direction=desc",
  ];
  let issues = null;
  for (const url of sources) {
    try {
      const res = UrlFetchApp.fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        muteHttpExceptions: true,
      });
      if (res.getResponseCode() === 200) {
        issues = JSON.parse(res.getContentText()).filter(
          (i) => !i.pull_request && !i.labels.some((l) => l.name === "test")
        );
        break;
      }
      console.warn(url + " -> " + res.getResponseCode());
    } catch (err) {
      console.warn(url + " の取得に失敗しました: " + (err && err.message ? err.message : err));
    }
  }
  if (!issues) return null;
  const byLabel = (name) => issues.filter((i) => i.labels.some((l) => l.name === name));
  return {
    feedback: byLabel("feedback"),
    projects: byLabel("ai-project"),
    interviews: byLabel("interview"),
    ambassadors: byLabel("ambassador"),
    ideas: byLabel("idea"),
  };
}

/**
 * アジェンダ本文を組み立てる（外部 API を使わない純粋関数）
 * @param {?{feedback: Object[], projects: Object[], interviews: Object[], ambassadors: Object[], ideas: Object[]}} status
 * @param {Date} start 予定の開始日時
 * @param {string} siteUrl
 */
function buildAgenda(status, start, siteUrl) {
  const title = (i) => "・#" + i.number + " " + i.title.replace(/^\[[^\]]+\]\s*/, "");
  const list = (items, empty) => (items.length ? items.slice(0, 5).map(title).join("\n") : "・" + empty);
  const lines = [
    AGENDA_MARKER,
    "目的：AI活用の知見共有と AI Park の進捗確認",
    "",
    "1. 前回からの振り返り・アクションの確認（5分）",
    "",
    "2. AI Park の更新とロードマップ（10分）",
    "・開発ロードマップ：" + siteUrl + "/roadmap",
  ];
  if (status) {
    lines.push(
      "",
      "3. 新しいご意見・改善要望（" + status.feedback.length + "件・10分）",
      list(status.feedback, "新しいご意見はありません"),
      "・ボード：" + siteUrl + "/feedback-todo",
      "",
      "4. 社内AIプロジェクトの共有（" + status.projects.length + "件・10分）",
      list(status.projects, "新しい登録はありません"),
      "・一覧：" + siteUrl + "/ai-projects",
      "・アイデア宣言 " + status.ideas.length + "件：" + siteUrl + "/idea-board",
      "",
      "5. 取材立候補・アンバサダー応募の確認（5分）",
      "・取材立候補 " + status.interviews.length + "件 / アンバサダー応募 " + status.ambassadors.length + "件"
    );
  } else {
    lines.push("", "3〜5. ご意見・プロジェクト・応募の確認（GitHub から取得できなかったため各ページで確認）");
  }
  lines.push(
    "",
    "6. 自由相談・次回までのアクション（10分）",
    "",
    "※ " +
      Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy/MM/dd HH:mm") +
      " 時点の情報で自動生成（開催日 " +
      Utilities.formatDate(start, "Asia/Tokyo", "yyyy/MM/dd") +
      "）。作り直す場合は「" +
      AGENDA_MARKER +
      "」以降を削除してください。"
  );
  return lines.join("\n");
}

/**
 * 初回に1度だけ実行：1時間ごとの定期実行を登録する（重複登録はしない）
 * ※ 既存のトリガー（例：旧10分間隔トリガー）は setupTrigger() では自動で置き換わりません。
 *   間隔を変更・再登録する場合は、Apps Script エディタ左メニューの「トリガー（時計アイコン）」から
 *   既存の addAgendaToStudySessions トリガーを削除したうえで setupTrigger() を再実行してください。
 */
function setupTrigger() {
  const name = "addAgendaToStudySessions";
  if (ScriptApp.getProjectTriggers().some((t) => t.getHandlerFunction() === name)) return;
  ScriptApp.newTrigger(name).timeBased().everyHours(1).create();
}
