import assert from "node:assert/strict";
import test from "node:test";
import { config, createDemoHandler } from "../functions/collab-demo.mjs";

const origin = "https://demo.example";

function harness() {
  const records = new Map();
  const store = {
    async getWithMetadata(id) {
      const record = records.get(id);
      return record ? structuredClone(record) : null;
    },
    async setJSON(id, data, condition) {
      const prior = records.get(id);
      if (condition.onlyIfNew ? prior : !prior || condition.onlyIfMatch !== prior.etag) {
        return { modified: false };
      }
      records.set(id, { data: structuredClone(data), etag: String(data.events.length) });
      return { modified: true };
    },
  };
  return createDemoHandler({ getStore: () => store });
}

test("serves the obsolete demo API under /collab2/api and rejects /collab/api", async () => {
  assert.deepEqual(config.path, [
    "/collab2/api/healthz",
    "/collab2/api/demo",
    "/collab2/api/demo/actions",
    "/collab2/api/demo/export",
  ]);
  const handle = harness();

  const health = await handle(new Request(`${origin}/collab2/api/healthz`));
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: "ok" });

  const oldRoute = await handle(new Request(`${origin}/collab/api/demo`));
  assert.equal(oldRoute.status, 404);

  const open = await handle(new Request(`${origin}/collab2/api/demo`));
  assert.equal(open.status, 200);
  assert.equal(open.headers.get("cache-control"), "private, no-store");
  const initial = await open.json();
  assert.ok(initial.sessionId);
  assert.equal(initial.version, 1);

  const act = await handle(new Request(`${origin}/collab2/api/demo/actions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Demo-Session": initial.sessionId,
    },
    body: JSON.stringify({
      action: "role.switch",
      payload: { role: "department" },
      idempotencyKey: "switch-role-1",
    }),
  }));
  assert.equal(act.status, 200);
  const updated = await act.json();
  assert.equal(updated.version, 2);
  assert.equal(updated.state.role, "department");

  const exported = await handle(new Request(`${origin}/collab2/api/demo/export`, {
    headers: { "X-Demo-Session": initial.sessionId },
  }));
  assert.equal(exported.status, 200);
  const exportBody = await exported.json();
  assert.equal(exportBody.dataMode, "synthetic");
  assert.equal(exportBody.sessionId, initial.sessionId);
});
