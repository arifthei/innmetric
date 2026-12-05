import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "innmetric-copy-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = (file, content) => {
    const path = join(root, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  };
  write("index.html", "<a>Request a distribution review</a>");
  const lint = (...args) => spawnSync(process.execPath, [
    fileURLToPath(new URL("./lint-copy.mjs", import.meta.url)),
    ...args,
  ], { cwd: root, encoding: "utf8" });
  return { lint, write };
}

test("local copy lint still works before staging, but the deployment gate requires staged files", (t) => {
  const { lint, write } = fixture(t);
  const local = lint();
  assert.equal(local.status, 0, local.stderr);
  assert.match(local.stdout, /0 staged Fujairah files/);

  const deploy = lint("--require-fujairah");
  assert.equal(deploy.status, 1);
  assert.match(deploy.stderr, /web\/public\/fujairah: missing staged proposal HTML or JavaScript/);

  write("web/public/fujairah/index.html", "<title>Proposal</title>");
  const incomplete = lint();
  assert.equal(incomplete.status, 1);
  assert.match(incomplete.stderr, /missing staged proposal HTML or JavaScript/);
});

test("staged proposal copy uses the same punctuation rules, without checking the demo or requiring a CTA", (t) => {
  const { lint, write } = fixture(t);
  write("web/public/collab/assets/demo.js", 'const copy = "Red, blue, and green";');
  write("web/public/fujairah/index.html", "<title>Fujairah proposal</title>");
  write("web/public/fujairah/assets/proposal.js", 'const copy = "Red, blue and green";');
  write("web/public/fujairah/assets/proposal.css", ".label{display:block}");
  const clean = lint("--require-fujairah");
  assert.equal(clean.status, 0, clean.stderr);
  assert.match(clean.stdout, /3 staged Fujairah files/);

  write("web/public/fujairah/index.html", "<title>Fujairah &ndash; proposal</title>");
  write("web/public/fujairah/assets/proposal.js", 'const copy = "Red, blue, and green";');
  const violations = lint("--require-fujairah");
  assert.equal(violations.status, 1);
  assert.match(violations.stderr, /web\/public\/fujairah\/index\.html: en dash/);
  assert.match(violations.stderr, /web\/public\/fujairah\/assets\/proposal\.js: Oxford comma/);
  assert.doesNotMatch(violations.stderr, /web\/public\/collab\/|missing site-wide CTA/);
});
