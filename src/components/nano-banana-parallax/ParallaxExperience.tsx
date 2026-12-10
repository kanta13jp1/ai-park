"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { basePath } from "@/lib/basePath";
import styles from "./ParallaxExperience.module.css";

/**
 * 出どころ: 2026-12-10 に gemini-nano-banana-3 と Google の
 * nano-banana-parallax スキルで生成した 3 シーン x 3 レイヤーの PoC。
 * 移植元 QA 記録は qa_result.txt / qa_log.txt / qa-captures/qa_report.json。
 * 画像上の工房は AI 生成画像の場面であり、実在の施設案内ではない。
 */

const T1_START = 0.34;
const T1_END = 0.42;
const T2_START = 0.67;
const T2_END = 0.75;

const scenes = [
  {
    id: 1,
    label: "場面 1",
    title: "雪の夜に灯る窓",
    body: "AI生成した雪景色を背景・中景・近景に分け、スクロール量に応じて異なる速度で動かします。描かれた工房は画像上の場面です。",
    jumpProgress: 0.2,
    layers: [
      {
        file: "s1-scene-3840.webp",
        alt: "雪の森に建つ木造工房の外観と暖かい窓明かり",
        className: styles.layerScene,
      },
      {
        file: "s1-mid-3840.webp",
        alt: "作業台の手前を照らすオイルランタンと木工道具",
        className: styles.layerMid,
      },
      {
        file: "s1-near-3840.webp",
        alt: "雪をまとった松の枝先の近景",
        className: styles.layerNear,
      },
    ],
  },
  {
    id: 2,
    label: "場面 2",
    title: "作業台の奥行き",
    body: "工房内部、作業台、吊り下げ照明と柱の近景を重ねた場面です。細いポインターの環境では、ポインター移動でも視差が少し変わります。",
    jumpProgress: 0.52,
    layers: [
      {
        file: "s2-scene-3840.webp",
        alt: "木工道具が並ぶ工房内部と雪景色の窓",
        className: styles.layerScene,
      },
      {
        file: "s2-mid-3840.webp",
        alt: "鉋くずと組みかけの木製ランタンが載る作業台",
        className: styles.layerMid,
      },
      {
        file: "s2-near-3840.webp",
        alt: "吊り下げ照明と柱の近景フレーム",
        className: styles.layerNear,
      },
    ],
  },
  {
    id: 3,
    label: "場面 3",
    title: "夜明けのランタン",
    body: "夜明けの窓光と木製ランタンの場面です。画像レイヤーとスクロール演出を確認するための技術PoCとして掲載しています。",
    jumpProgress: 0.88,
    layers: [
      {
        file: "s3-scene-3840.webp",
        alt: "夜明けの窓光が差し込む工房と完成したランタン",
        className: styles.layerScene,
      },
      {
        file: "s3-mid-3840.webp",
        alt: "木台に据えられた完成品の木製ランタン",
        className: styles.layerMid,
      },
      {
        file: "s3-near-3840.webp",
        alt: "朝光を浴びた雪の松枝の近景",
        className: styles.layerNear,
      },
    ],
  },
] as const;

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;
const easeInOutCubic = (value: number) =>
  value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;

function windowOpacity(
  progress: number,
  fadeInStart: number,
  fullStart: number,
  fullEnd: number | null,
  fadeOutEnd: number,
) {
  if (progress < fadeInStart) return 0;
  if (progress < fullStart) {
    return clamp01((progress - fadeInStart) / (fullStart - fadeInStart));
  }
  if (fullEnd === null || progress <= fullEnd) return 1;
  if (progress < fadeOutEnd) {
    return 1 - clamp01((progress - fullEnd) / (fadeOutEnd - fullEnd));
  }
  return 0;
}

export default function ParallaxExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sceneRefs = useRef<Array<HTMLDivElement | null>>([]);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const [motionPaused, setMotionPaused] = useState(false);
  const systemReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const staticMode = systemReducedMotion || motionPaused;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let animationFrame = 0;

    // 大きな透明レイヤーが場面遷移時に未描画にならないよう、先にデコードを促す。
    stage.querySelectorAll("img").forEach((image) => {
      void image.decode().catch(() => undefined);
    });

    const setLayer = (
      index: number,
      translateX: number,
      translateY: number,
      scale: number,
    ) => {
      const layer = layerRefs.current[index];
      if (!layer) return;
      layer.style.transform = `translate3d(${translateX.toFixed(3)}%, ${translateY.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`;
    };

    const setPanel = (index: number, opacity: number) => {
      const panel = panelRefs.current[index];
      if (!panel) return;
      panel.style.opacity = opacity.toFixed(3);
      panel.style.visibility = opacity <= 0.005 ? "hidden" : "visible";
    };

    const render = () => {
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = clamp01(-section.getBoundingClientRect().top / scrollable);
      const pointerX = staticMode ? 0 : pointerCurrentRef.current.x;
      const pointerY = staticMode ? 0 : pointerCurrentRef.current.y;
      const [scene1, scene2, scene3] = sceneRefs.current;
      if (!scene1 || !scene2 || !scene3) return;

      stage.dataset.progress = progress.toFixed(3);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      let scene1Visible = false;
      let scene2Visible = false;
      let scene3Visible = false;

      if (staticMode) {
        scene1Visible = progress < 0.38;
        scene2Visible = progress >= 0.38 && progress < 0.71;
        scene3Visible = progress >= 0.71;
        scene1.style.clipPath = "none";
        scene2.style.clipPath = "none";
        scene3.style.clipPath = "none";
      } else {
        scene1Visible = progress < T1_END;
        scene2Visible = progress >= T1_START && progress < T2_END;
        scene3Visible = progress >= T2_START;
        scene1.style.clipPath = "none";

        if (progress < T1_START) {
          scene2.style.clipPath = "inset(50% 50% round 16px)";
        } else if (progress < T1_END) {
          const amount = easeInOutCubic(
            clamp01((progress - T1_START) / (T1_END - T1_START)),
          );
          const inset = (1 - amount) * 50;
          scene2.style.clipPath = `inset(${inset.toFixed(2)}% ${inset.toFixed(2)}% round ${((1 - amount) * 16).toFixed(1)}px)`;
        } else {
          scene2.style.clipPath = "none";
        }

        if (progress < T2_START) {
          scene3.style.clipPath = "inset(0% 0% 0% 100%)";
        } else if (progress < T2_END) {
          const amount = easeInOutCubic(
            clamp01((progress - T2_START) / (T2_END - T2_START)),
          );
          scene3.style.clipPath = `inset(0% 0% 0% ${((1 - amount) * 100).toFixed(2)}%)`;
        } else {
          scene3.style.clipPath = "none";
        }
      }

      scene1.style.visibility = scene1Visible ? "visible" : "hidden";
      scene2.style.visibility = scene2Visible ? "visible" : "hidden";
      scene3.style.visibility = scene3Visible ? "visible" : "hidden";

      if (scene1Visible) {
        const amount = staticMode ? 0 : clamp01(progress / T1_END);
        setLayer(0, -pointerX * 0.4, -pointerY * 0.3, 1.04 + amount * 0.16);
        setLayer(
          1,
          pointerX * 0.9,
          10 + amount * 38 + pointerY * 0.6,
          1.02 + amount * 0.12,
        );
        setLayer(
          2,
          pointerX * 1.9,
          -amount * 18 + pointerY * 1.4,
          1.02 + amount * 0.4,
        );
      }

      if (titleRef.current) {
        const titleOpacity = staticMode
          ? 0
          : progress <= 0.03
            ? 1
            : 1 - clamp01((progress - 0.03) / 0.08);
        titleRef.current.style.opacity = titleOpacity.toFixed(3);
        titleRef.current.style.visibility =
          titleOpacity <= 0.005 || !scene1Visible ? "hidden" : "visible";
        const driftY = staticMode ? 0 : clamp01(progress / 0.12) * -18;
        titleRef.current.style.transform = `translate3d(calc(-50% + ${(pointerX * 0.5).toFixed(2)}%), calc(-50% + ${driftY.toFixed(1)}px), 0)`;
      }

      if (scene2Visible) {
        const amount = staticMode
          ? 0.35
          : clamp01((progress - T1_START) / (T2_END - T1_START));
        setLayer(
          3,
          lerp(2, -3, amount) - pointerX * 0.45,
          -pointerY * 0.35,
          1.05 + amount * 0.08,
        );
        setLayer(
          4,
          lerp(3, -6, amount) + pointerX,
          lerp(12, 4, amount) + pointerY * 0.7,
          1.04 + amount * 0.08,
        );
        setLayer(
          5,
          lerp(4, -10, amount) + pointerX * 2.1,
          pointerY * 1.4,
          1.04 + amount * 0.16,
        );
      }

      if (scene3Visible) {
        const amount = staticMode
          ? 0.5
          : clamp01((progress - T2_START) / (1 - T2_START));
        setLayer(
          6,
          lerp(2, -1.5, amount) - pointerX * 0.4,
          -pointerY * 0.3,
          1.08 - amount * 0.05,
        );
        setLayer(
          7,
          lerp(-12, -17, amount) + pointerX,
          lerp(12, 6, amount) + pointerY * 0.6,
          0.96 + amount * 0.05,
        );
        setLayer(
          8,
          lerp(-2, -14, amount) + pointerX * 2,
          lerp(-2, -10, amount) + pointerY * 1.3,
          1.02 + amount * 0.12,
        );
      }

      if (staticMode) {
        setPanel(0, scene1Visible ? 1 : 0);
        setPanel(1, scene2Visible ? 1 : 0);
        setPanel(2, scene3Visible ? 1 : 0);
      } else {
        setPanel(0, windowOpacity(progress, 0.12, 0.16, 0.28, 0.32));
        setPanel(1, windowOpacity(progress, 0.44, 0.48, 0.61, 0.65));
        setPanel(2, windowOpacity(progress, 0.77, 0.82, null, 1.01));
      }
    };

    const tick = () => {
      animationFrame = 0;
      const target = pointerTargetRef.current;
      const current = pointerCurrentRef.current;
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      render();
      if (
        !staticMode &&
        (Math.abs(target.x - current.x) > 0.002 ||
          Math.abs(target.y - current.y) > 0.002)
      ) {
        animationFrame = window.requestAnimationFrame(tick);
      }
    };

    const scheduleRender = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (staticMode || window.matchMedia("(pointer: coarse)").matches) return;
      const rect = stage.getBoundingClientRect();
      pointerTargetRef.current = {
        x: ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2,
        y: ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2,
      };
      scheduleRender();
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
      scheduleRender();
    };

    render();
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", scheduleRender, { passive: true });
    stage.addEventListener("pointermove", handlePointerMove, { passive: true });
    stage.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", scheduleRender);
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [staticMode]);

  const jumpToProgress = (progress: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const top =
      window.scrollY + section.getBoundingClientRect().top + scrollable * progress;
    window.scrollTo({ top, behavior: staticMode ? "instant" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className={styles.experience}
      aria-labelledby="nano-banana-parallax-experience-heading"
    >
      <h2 id="nano-banana-parallax-experience-heading" className="sr-only">
        スクロール駆動パララックスの表示
      </h2>
      <div ref={stageRef} className={styles.stage} data-progress="0.000">
        {scenes.map((scene, sceneIndex) => (
          <div
            key={scene.id}
            ref={(node) => {
              sceneRefs.current[sceneIndex] = node;
            }}
            className={styles.scene}
            data-scene={scene.id}
          >
            {scene.layers.map((layer, layerIndex) => (
              <div
                key={layer.file}
                ref={(node) => {
                  layerRefs.current[sceneIndex * 3 + layerIndex] = node;
                }}
                className={`${styles.layer} ${layer.className}`}
              >
                <Image
                  src={`${basePath}/images/nano-banana-parallax/${layer.file}`}
                  alt={layer.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, calc(100vw - 288px)"
                  className={styles.layerImage}
                  loading="eager"
                  priority={sceneIndex === 0 && layerIndex === 0}
                  draggable={false}
                />
              </div>
            ))}
            {sceneIndex === 0 ? (
              <div ref={titleRef} className={styles.coverTitle} aria-hidden="true">
                <span>光と手仕事の工房</span>
              </div>
            ) : null}
          </div>
        ))}

        <p className={styles.stageBadge}>技術PoC · AI生成画像</p>

        {scenes.map((scene, sceneIndex) => (
          <article
            key={scene.id}
            ref={(node) => {
              panelRefs.current[sceneIndex] = node;
            }}
            className={`${styles.panel} ${styles[`panel${scene.id}`]}`}
          >
            <p className={styles.panelLabel}>{scene.label} / 3</p>
            <h3>{scene.title}</h3>
            <p>{scene.body}</p>
          </article>
        ))}

        <div className={styles.controls}>
          <div
            className={styles.sceneButtons}
            role="group"
            aria-label="パララックスの場面へ移動"
          >
            {scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                className={styles.controlButton}
                onClick={() => jumpToProgress(scene.jumpProgress)}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.controlButton}
            aria-pressed={staticMode}
            disabled={systemReducedMotion}
            onClick={() => setMotionPaused((current) => !current)}
          >
            {systemReducedMotion
              ? "動きを抑えた表示"
              : motionPaused
                ? "視差を再開"
                : "視差を止める"}
          </button>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <div ref={progressRef} className={styles.progressBar} />
        </div>
      </div>
    </section>
  );
}
