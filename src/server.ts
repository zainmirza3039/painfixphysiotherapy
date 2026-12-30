import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// Only cache anonymous HTML for known public, read-only routes. The short CDN
// TTL keeps public content fresh while avoiding any caching of patient, admin,
// authentication, booking, or server-function responses.
function applyPublicPageCache(request: Request, response: Response): Response {
  const url = new URL(request.url);
  const path = url.pathname;
  const isPublicPage =
    path === "/" ||
    /^\/(about|our-team|services(?:\/[^/]+)?|conditions(?:\/[^/]+)?|blog(?:\/[^/]+)?|fitness(?:\/[^/]+)?|diet-nutrition(?:\/[^/]+)?|dr-[a-z0-9-]+-pt-multan|hijama-cupping-therapy-multan|physiotherapist-in-multan|physiotherapy-in-multan|physiotherapy-clinic-in-multan)$/.test(
      path,
    );

  if (
    request.method !== "GET" ||
    !isPublicPage ||
    url.search ||
    request.headers.has("cookie") ||
    request.headers.has("authorization") ||
    response.status !== 200 ||
    !(response.headers.get("content-type") ?? "").includes("text/html") ||
    response.headers.has("set-cookie") ||
    response.headers.has("cache-control")
  ) {
    return response;
  }

  const vary = response.headers.get("vary") ?? "";
  if (vary === "*" || /(?:^|,)\s*(?:cookie|authorization)\s*(?:,|$)/i.test(vary)) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("cache-control", "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return applyPublicPageCache(request, normalized);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
