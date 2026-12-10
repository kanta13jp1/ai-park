const ALLOWED_DOMAIN = "@ml-mightylink.com";

export function getAuthenticatedCorporateEmail(request) {
  const raw = request.headers.get("Cf-Access-Authenticated-User-Email") || "";
  const normalized = raw.trim().toLowerCase();
  if (!normalized || !normalized.endsWith(ALLOWED_DOMAIN)) {
    return null;
  }
  return normalized;
}

const portalWorker = {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/gcp-usage-live") {
      const email = getAuthenticatedCorporateEmail(request);
      if (!email) {
        return new Response(JSON.stringify({ error: "Forbidden" }), {
          status: 403,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "private, no-store",
          },
        });
      }

      const raw = await env.AI_PARK_PRIVATE_DATA.get("gcp-usage-live");
      if (!raw) {
        return new Response(JSON.stringify({ error: "Not found" }), {
          status: 404,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "private, no-store",
          },
        });
      }

      return new Response(raw, {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "private, no-store",
        },
      });
    }

    if (url.pathname === "/api/me") {
      const email = getAuthenticatedCorporateEmail(request);
      if (!email) {
        return new Response(JSON.stringify({ error: "Forbidden" }), {
          status: 403,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "private, no-store",
          },
        });
      }

      return new Response(JSON.stringify({ authenticated: true, email }), {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "private, no-store",
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};

export default portalWorker;
