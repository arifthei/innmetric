import { randomUUID } from "node:crypto";
import { getDeployStore } from "@netlify/blobs";
import { fujairah } from "../collab-runtime/fujairah-runtime.mjs";

const base = "/collab/api/fujairah";
const routes = {
  [base + "/sessions"]: "POST",
  [base + "/session"]: "GET",
  [base + "/actions"]: "POST",
};
export const config = {
  path: ["/collab/api/fujairah/sessions", "/collab/api/fujairah/session", "/collab/api/fujairah/actions"],
};
const headers = { "Cache-Control": "private, no-store", "Vary": "X-Fujairah-Session, X-Fujairah-Role" };
const maxBodyBytes = 8192;
const maxAttempts = 4;

function response(data, status = 200, extraHeaders = {}) {
  return Response.json(data, { status, headers: { ...headers, ...extraHeaders } });
}

function failure(status, code, error, extraHeaders) {
  return response({ code, error }, status, extraHeaders);
}

async function readAction(request, FujairahError) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new FujairahError(415, "invalid_content_type", "Send a JSON action.");
  }
  const reader = request.body?.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  try {
    while (reader) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        throw new FujairahError(413, "action_too_large", "This demo action is too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch (error) {
    if (error instanceof FujairahError) throw error;
    throw new FujairahError(400, "invalid_json", "Invalid JSON action.");
  } finally {
    reader?.releaseLock();
  }
}

function actionTime(runtime, state, actor, action, requested, now) {
  const previousClose = state.events.findLast((event) =>
    event.propertyId === action.propertyId && event.action === "subscription.advance",
  )?.at;
  let at = previousClose && previousClose > now ? previousClose : now;
  if (requested !== "due" || actor.role === "hotel") return at;
  if (action.type === "subscription.advance" && action.propertyId) {
    const view = runtime.project(state, actor, action.propertyId);
    const endsAt = view.properties[0].extensions.pilot?.participation?.endsAt;
    if (endsAt && endsAt > at) at = endsAt;
  }
  if (action.type === "pool.record_receipt" && action.propertyId === null && actor.role === "department") {
    const pool = runtime.project(state, actor).programme.pool;
    const cycle = [pool?.cycle, ...(pool?.completedCycles ?? [])].find(
      (item) => item?.revision === action.payload?.cycleRevision,
    );
    const endsAt = cycle && `${cycle.endsOn}T00:00:00.000Z`;
    if (endsAt && endsAt > at) at = endsAt;
  }
  return at;
}

export function createFujairahHandler({
  domain,
  getStore,
  newId = randomUUID,
  now = () => new Date().toISOString(),
}) {
  return async function handle(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "");
    if (!Object.hasOwn(routes, path)) {
      return failure(404, "not_found", "Unknown Fujairah demo route.");
    }
    if (request.method !== routes[path]) {
      return failure(405, "method_not_allowed", "Method unavailable.", { Allow: routes[path] });
    }
    if (!domain) {
      return failure(404, "demo_unavailable", "This build does not include the Fujairah demo.");
    }

    const { runtime, contractVersion, FujairahError, isRequestKey, parseAction } = domain;
    try {
      const creating = path === base + "/sessions";
      const sessionId = request.headers.get("X-Fujairah-Session");
      if (!creating && !isRequestKey(sessionId)) {
        return failure(400, "session_required", "Open a Fujairah demo session first.");
      }
      const actor = runtime.adapters.auth.resolve({
        sessionId: creating ? undefined : sessionId,
        roleHint: request.headers.get("X-Fujairah-Role") ?? undefined,
      });
      if (!actor) {
        return failure(403, "forbidden", "Choose a supported demo role.");
      }

      if (creating) {
        const store = getStore();
        const state = runtime.createSession();
        const view = runtime.project(state, actor);
        for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
          const id = newId();
          if ((await store.setJSON(id, state, { onlyIfNew: true })).modified) {
            return response({ ...view, sessionId: id }, 201);
          }
        }
        return failure(503, "session_unavailable", "Could not open a demo session. Try again.");
      }

      const action = path === base + "/actions"
        ? parseAction(await readAction(request, FujairahError))
        : null;
      const propertyId = url.searchParams.get("propertyId") ?? undefined;
      const store = getStore();
      const at = action ? now() : undefined;
      for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        const saved = await store.getWithMetadata(sessionId, { type: "json" });
        if (!saved) return failure(404, "session_not_found", "This demo session has expired. Open a new one.");
        if (saved.data.contractVersion !== contractVersion || saved.data.dataMode !== "synthetic") {
          return failure(409, "session_incompatible", "This demo has changed. Open a new session.");
        }
        if (!action) {
          const view = runtime.project(saved.data, actor, propertyId);
          const audience = url.searchParams.get("export");
          if (!audience) return response(view);
          if (!["viewer", "public"].includes(audience) || !domain.exportFujairah) {
            return failure(400, "export_unavailable", "Choose an available demo export.");
          }
          return response(domain.exportFujairah(view, { audience, propertyId }));
        }

        const next = runtime.applyAction(saved.data, actor, action, actionTime(
          runtime, saved.data, actor, action, request.headers.get("X-Fujairah-Simulate"), at,
        ));
        if (next === saved.data || (await store.setJSON(sessionId, next, { onlyIfMatch: saved.etag })).modified) {
          return response(runtime.project(next, actor));
        }
      }
      return failure(409, "version_conflict", "Another change was just saved. Refresh the demo and try again.");
    } catch (error) {
      if (error instanceof FujairahError) return failure(error.status, error.code, error.message);
      return failure(503, "demo_unavailable", "The Fujairah demo could not load. Try again.");
    }
  };
}

export default createFujairahHandler({
  domain: fujairah,
  getStore: () => getDeployStore({ name: "collab-fujairah-v1", consistency: "strong" }),
});
