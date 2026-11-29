import assert from "node:assert/strict";
import test from "node:test";
import { setEnvironmentContext } from "@netlify/blobs";
import { fujairah } from "../collab-runtime/fujairah-runtime.mjs";
import handler, { config, createFujairahHandler } from "../functions/collab-fujairah.mjs";

const base = "https://demo.example/collab/api/fujairah";
const time = "2026-11-29T09:00:00.000Z";
const propertyId = "hotel-cove";
const serviceId = "hotel-dune";

function uuid(number) {
  return `00000000-0000-4000-8000-${String(number).padStart(12, "0")}`;
}

function harness({ domain = fujairah } = {}) {
  const records = new Map();
  let wallTime = time;
  let nextId = 0;
  let nextKey = 99;
  let storeCalls = 0;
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
      records.set(id, { data: structuredClone(data), etag: String(data.version) });
      return { modified: true };
    },
  };
  const handle = createFujairahHandler({
    domain,
    getStore: () => { storeCalls += 1; return store; },
    newId: () => uuid(++nextId),
    now: () => wallTime,
  });

  function send(path, { role, sessionId, method = "GET", body, contentType = "application/json", simulate = false } = {}) {
    const headers = new Headers();
    if (role) headers.set("X-Fujairah-Role", role);
    if (sessionId) headers.set("X-Fujairah-Session", sessionId);
    if (body !== undefined) headers.set("Content-Type", contentType);
    if (simulate) headers.set("X-Fujairah-Simulate", "due");
    return handle(new Request(base + path, { method, headers, body }));
  }

  function open() {
    return send("/sessions", { method: "POST" });
  }

  function envelope(type, expectedVersion, payload = {}, property = propertyId) {
    return { type, propertyId: property, expectedVersion, idempotencyKey: uuid(++nextKey), payload };
  }

  function act(sessionId, input, role, simulate) {
    return send("/actions", { sessionId, role, simulate, method: "POST", body: JSON.stringify(input) });
  }

  return { send, open, envelope, act, records, storeCalls: () => storeCalls, setWallTime: (at) => { wallTime = at; } };
}

async function expectStatus(response, status, code) {
  assert.equal(response.status, status);
  const body = await response.json();
  if (code) assert.equal(body.code, code);
  return body;
}

test("the Netlify entrypoint opens sessions in separate deploy and local stores", async (t) => {
  const saved = process.env.NETLIFY_BLOBS_CONTEXT;
  t.after(() => {
    if (saved === undefined) delete process.env.NETLIFY_BLOBS_CONTEXT;
    else process.env.NETLIFY_BLOBS_CONTEXT = saved;
  });
  const context = {
    siteID: "example-site",
    token: "synthetic-test-token",
    edgeURL: "https://blobs.example",
    uncachedEdgeURL: "https://blobs.example",
    primaryRegion: "us-east-1",
  };
  const writes = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    writes.push({ path: decodeURIComponent(new URL(url).pathname), condition: new Headers(options.headers).get("if-none-match") });
    return new Response(null, { status: 200 });
  });

  const open = () => new Request(base + "/sessions", { method: "POST" });
  setEnvironmentContext(context);
  await expectStatus(await handler(open(), { deploy: { id: "" } }), 201);
  await expectStatus(await handler(open(), { deploy: { id: "exampleDeploy" } }), 201);
  assert.deepEqual(writes.map(({ condition }) => condition), ["*", "*"]);
  assert.match(writes[0].path, /\/site:collab-fujairah-v1\//);
  assert.match(writes[1].path, /\/deploy:exampleDeploy:collab-fujairah-v1\//);
});

test("records Department introduction and a senior-management meeting on the meeting track", async () => {
  assert.ok(fujairah, "Stage a matching demo checkout with the Fujairah package first.");
  const api = harness();
  const initial = await expectStatus(await api.open(), 201);
  assert.equal(initial.dataMode, "synthetic");
  assert.equal(initial.contractVersion, 1);
  const { sessionId } = initial;
  for (const [type, version, payload, role, property] of [
    ["enrollment.select_track", 0, { track: "meeting" }],
    ["enrollment.select_track", 1, { track: "service" }, undefined, serviceId],
    ["introduction.request", 2, {}],
    ["introduction.record", 3, {}, "department"],
    ["meeting.schedule", 4, { scheduledAt: time }],
    ["meeting.record", 5, {
      participantRoles: ["general_manager", "department_liaison"],
      topics: ["collaboration"],
      learnings: ["process_exchange"],
      followUp: "share_summary",
      outcome: "knowledge_exchange",
    }],
  ]) {
    const view = await expectStatus(await api.act(sessionId, api.envelope(type, version, payload, property), role), 200);
    assert.equal(view.version, version + 1);
  }
  const response = await api.send("/session", { sessionId, role: propertyId });
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  const view = await expectStatus(response, 200);
  assert.equal(view.properties.length, 1);
  assert.equal(view.properties[0].track, "meeting");
  assert.equal(view.properties[0].introduction.status, "held");
  assert.equal(view.properties[0].introduction.outcome, "knowledge_exchange");
  assert.equal(view.properties[0].introduction.supportRef, "demo-support-hotel-cove");
  assert.equal(view.events.length, 5);
  assert.ok(view.events.every((event) => event.propertyId === propertyId));
  assert.equal(Object.hasOwn(view, "replay"), false);
});

test("the integrated service flow can simulate day 45, cancel and export without exposing pool terms", async () => {
  const api = harness();
  let view = await expectStatus(await api.open(), 201);
  const { sessionId } = view;
  const apply = async (type, payload = {}, role = "operator", property = serviceId, simulate = false) => {
    view = await expectStatus(await api.act(sessionId, api.envelope(type, view.version, payload, property), role, simulate), 200);
  };
  await apply("enrollment.select_track", { track: "service" });
  await apply("introduction.request");
  await apply("introduction.record", {}, "department");
  await apply("pilot.offer", { arm: "paid", plan: "standard" });
  const offerRevision = view.version;
  await apply("pilot.sign", { offerRevision }, serviceId);
  const conditions = {
    checkIn: "2026-12-10", checkOut: "2026-12-12", occupancy: 2, room: "standard",
    terms: "refundable", taxes: "included", device: "mobile", channel: "direct",
  };
  await apply("findings.observe", { conditions, kind: "mobile_booking", result: "problem" });
  const findingId = `demo-finding-${view.version}`;
  await apply("findings.repeat", { findingId, conditions, result: "problem" });
  await apply("findings.propose", { findingId, repair: "restore_mobile_booking_button", rollback: "restore_previous_setting" });
  const scope = { findingId, scopeVersion: view.version };
  await apply("findings.approve", scope, serviceId);
  await apply("findings.apply", scope);
  await apply("findings.retest", { ...scope, conditions, result: "clear" });
  await apply("meeting.schedule", { scheduledAt: "2026-12-08T09:00:00.000Z" });
  await apply("subscription.select_option", { option: "free_month" }, serviceId);
  await expectStatus(await api.act(sessionId, api.envelope("subscription.advance", view.version, {}, serviceId), "operator"), 409, "conversion_not_due");
  await apply("clock.day_45");
  const pilot = view.properties.find(({ id }) => id === serviceId).extensions.pilot;
  assert.equal(pilot.subscription.startedAt, pilot.participation.endsAt);
  assert.equal(view.now, pilot.participation.endsAt);
  assert.equal(pilot.subscription.firstMonth.amountMinor, 0);
  const meeting = api.envelope("meeting.record", view.version, {
    participantRoles: ["general_manager"],
    topics: ["collaboration"],
    learnings: ["process_exchange"],
    followUp: "share_summary",
    outcome: "knowledge_exchange",
  }, serviceId);
  await expectStatus(await api.act(sessionId, meeting, "operator", true), 200);
  view = await expectStatus(await api.send("/session", { sessionId }), 200);
  assert.equal(view.properties.find(({ id }) => id === serviceId).introduction.heldAt, view.now);
  await apply("subscription.cancel", {}, serviceId);
  assert.equal(view.properties[0].extensions.pilot.subscription.cancelledAt, pilot.participation.endsAt);
  await apply("measurement.record", { scenario: "verify_only" });
  await apply("pool.configure", {
    basis: "fixed_amount", terms: { fixedAmountMinor: 112_233 }, startsOn: "2027-03-01",
    endsOn: "2027-05-28", minimumClients: 4, minimumCollectedRevenueMinor: 1_000_000,
  }, "department", null);
  const cycleRevision = view.version;
  await apply("pool.evaluate", { cycleRevision, billableClients: 4, collectedRevenueMinor: 1_000_000, collectedDeltaLinkedMinor: 0, collectedSubscriptionMinor: 1_000_000 }, "operator", null);
  const assessmentRevision = view.version;
  api.setWallTime("2027-02-20T09:00:00.000Z");
  await apply("pool.configure", {
    basis: "fixed_amount", terms: { fixedAmountMinor: 100_000 }, startsOn: "2027-07-01",
    endsOn: "2027-12-01", minimumClients: 4, minimumCollectedRevenueMinor: 1_000_000,
  }, "department", null);
  assert.equal(view.programme.pool.activeCycle.assessment.revision, assessmentRevision);
  await apply("pool.record_receipt", { cycleRevision, assessmentRevision }, "department", null, true);
  assert.equal(view.now, "2027-05-28T00:00:00.000Z");
  assert.equal(view.programme.pool.activeCycle.receipt.amountMinor, 112_233);
  assert.equal(view.programme.pool.cycle.receipt, null);
  const hotel = await expectStatus(await api.send("/session?export=viewer", { sessionId, role: serviceId }), 200);
  assert.equal(hotel.properties[0].worksheet.measurement.comparison, "verify_only");
  const publicExport = await expectStatus(await api.send("/session?export=public", { sessionId, role: "department" }), 200);
  assert.equal(publicExport.scope, "public");
  for (const restricted of [hotel, publicExport]) assert.doesNotMatch(JSON.stringify(restricted), /pool|112233|fixed_amount/);
});

test("a cancelled pilot can advance the shared clock but not past a later meeting; post-only review uses the advanced clock", async () => {
  const api = harness();
  let view = await expectStatus(await api.open(), 201);
  const { sessionId } = view;
  const apply = async (type, payload = {}, role = "operator") => {
    view = await expectStatus(await api.act(sessionId, api.envelope(type, view.version, payload, serviceId), role), 200);
  };
  await apply("enrollment.select_track", { track: "service" });
  await apply("introduction.request");
  await apply("introduction.record", {}, "department");
  await apply("pilot.offer", { arm: "paid", plan: "standard" });
  await apply("pilot.sign", { offerRevision: view.version }, serviceId);
  await apply("subscription.cancel", {}, serviceId);
  await expectStatus(await api.act(sessionId, api.envelope("measurement.record", view.version, { scenario: "verify_only" }, serviceId)), 409, "retest_required");
  await apply("meeting.schedule", { scheduledAt: "2027-03-01T00:00:00.000Z" });
  await apply("clock.day_45");
  const pilot = view.properties.find(({ id }) => id === serviceId).extensions.pilot;
  assert.equal(pilot.subscription.status, "cancelled");
  assert.equal(pilot.subscription.conversion, null);
  assert.equal(view.now, pilot.participation.endsAt);
  const meeting = api.envelope("meeting.record", view.version, {
    participantRoles: ["general_manager"], topics: ["collaboration"], learnings: [],
    followUp: "none", outcome: "knowledge_exchange",
  }, serviceId);
  await expectStatus(await api.act(sessionId, meeting), 409, "meeting_not_due");
  await apply("measurement.record", { scenario: "verify_only" });
  const worksheetRevision = view.version;
  for (const role of ["operator", serviceId, "department"]) {
    await apply("worksheet.sign", { worksheetRevision }, role);
  }
  const worksheet = view.properties.find(({ id }) => id === serviceId).extensions.measurement;
  assert.equal(worksheet.status, "reconciled");
  for (const decision of Object.values(worksheet.decisions)) assert.equal(decision.at, pilot.participation.endsAt);
  assert.equal((await expectStatus(await api.open(), 201)).now, time);
  api.setWallTime("2026-11-29T09:02:00.000Z");
  const refresh = await expectStatus(await api.send("/session", { sessionId }), 200);
  assert.equal(Date.parse(refresh.now) - Date.parse(pilot.participation.endsAt), 120_000);
});

test("isolates sessions and properties and refuses unknown roles, routes and methods", async () => {
  const api = harness();
  const first = await expectStatus(await api.open(), 201);
  const second = await expectStatus(await api.open(), 201);
  assert.notEqual(first.sessionId, second.sessionId);
  await expectStatus(await api.act(first.sessionId, api.envelope("enrollment.select_track", 0, { track: "meeting" })), 200);
  const other = await expectStatus(await api.send("/session", { sessionId: second.sessionId }), 200);
  assert.equal(other.version, 0);
  assert.equal(other.properties.find(({ id }) => id === propertyId).track, null);
  await expectStatus(await api.send("/session?propertyId=hotel-dune", { sessionId: first.sessionId, role: propertyId }), 404, "property_not_found");
  await expectStatus(await api.act(first.sessionId, api.envelope("enrollment.select_track", 1, { track: "meeting" }, serviceId), propertyId), 404, "property_not_found");
  await expectStatus(await api.act(first.sessionId, api.envelope("introduction.request", 1), propertyId), 403, "forbidden");
  await expectStatus(await api.send("/session", { sessionId: uuid(89) }), 404, "session_not_found");
  await expectStatus(await api.send("/session"), 400, "session_required");
  await expectStatus(await api.send("/session", { sessionId: first.sessionId, role: "unlisted" }), 403, "forbidden");
  await expectStatus(await api.send("/demo"), 404, "not_found");
  const methodError = await api.send("/actions");
  assert.equal(methodError.headers.get("allow"), "POST");
  await expectStatus(methodError, 405, "method_not_allowed");
  assert.deepEqual(config.path, ["/collab/api/fujairah/sessions", "/collab/api/fujairah/session", "/collab/api/fujairah/actions"]);
});

test("concurrent writes preserve each event once and reject a stale competing update", async () => {
  const api = harness();
  const { sessionId } = await expectStatus(await api.open(), 201);
  const action = api.envelope("enrollment.select_track", 0, { track: "meeting" });
  const conflict = api.envelope("enrollment.select_track", 0, { track: "service" }, serviceId);
  const results = await Promise.all([
    api.act(sessionId, action),
    api.act(sessionId, action),
    api.act(sessionId, conflict),
  ]);
  await expectStatus(results[0], 200);
  await expectStatus(results[1], 200);
  await expectStatus(results[2], 409, "version_conflict");
  const saved = await expectStatus(await api.send("/session", { sessionId }), 200);
  assert.equal(saved.events.length, 1);
  await expectStatus(await api.act(sessionId, { ...action, payload: { track: "service" } }), 409, "idempotency_conflict");
});

test("rejects invalid or oversized JSON and safely disables an older staged runtime", async () => {
  const api = harness();
  const { sessionId } = await expectStatus(await api.open(), 201);
  const options = { sessionId, method: "POST" };
  await expectStatus(await api.send("/actions", { ...options, body: "{" }), 400, "invalid_json");
  await expectStatus(await api.send("/actions", { ...options, body: "a".repeat(8193) }), 413, "action_too_large");
  await expectStatus(await api.send("/actions", { ...options, body: "{}", contentType: "text/plain" }), 415, "invalid_content_type");
  assert.equal(api.records.get(sessionId).data.version, 0);
  const older = harness({ domain: null });
  await expectStatus(await older.open(), 404, "demo_unavailable");
  assert.equal(older.storeCalls(), 0);
});
