#!/usr/bin/env node
/**
 * Builds the InnMetric collaboration apps (github.com/arifthei/innmetric-replit) at the commits pinned in
 * collab.source.json (/collab/, Fujairah B2G), collab2.source.json (/collab2/, Obsolete demo + partners)
 * and fujairah.source.json (/fujairah/, proposal only)
 * and stages them into web/public/ before the Next build. Netlify CI runs this from netlify.toml; outputs
 * are not committed.
 *
 * Local use:
 *   npm run stage:collab                         # clone pinned commit(s), install, build, stage both apps
 *   COLLAB_SOURCE_DIR=../../innmetric-replit npm run stage:collab
 *                                                # build an existing checkout instead (marked as unpinned)
 *   COLLAB_SKIP_INSTALL=1                        # reuse that checkout's node_modules
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const configFiles = ["collab.source.json", "collab2.source.json", "fujairah.source.json"];

function fail(message) {
  console.error(`[stage-collab] ${message}`);
  process.exit(1);
}

function loadConfig(fileName) {
  const config = JSON.parse(readFileSync(path.join(webDir, fileName), "utf8"));
  const buildScript = config.buildScript ?? "build";
  if (!/^[0-9a-f]{40}$/.test(config.commit)) fail(`${fileName}: commit must be a full 40-character SHA.`);
  if (!/^\/[a-z0-9-]+\/$/.test(config.basePath)) fail(`${fileName}: basePath must look like /collab/.`);
  if (config.apiBase !== undefined && !config.apiBase.startsWith(config.basePath)) fail(`${fileName}: apiBase must live under basePath.`);
  if (!/^[a-z0-9:_-]+$/i.test(buildScript)) fail(`${fileName}: invalid buildScript "${buildScript}".`);
  if (!Array.isArray(config.entryRoutes)) fail(`${fileName}: entryRoutes must be an array.`);
  for (const route of config.entryRoutes) {
    if (!/^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(route)) fail(`${fileName}: invalid entry route "${route}".`);
  }
  return { ...config, fileName, buildScript };
}

function run(command, args, options = {}) {
  console.log(`[stage-collab] ${command} ${args.join(" ")}`);
  execFileSync(command, args, { stdio: "inherit", ...options });
}

const configs = configFiles.map(loadConfig);
const seenBasePaths = new Set();
for (const config of configs) {
  if (seenBasePaths.has(config.basePath)) fail(`Duplicate basePath "${config.basePath}".`);
  seenBasePaths.add(config.basePath);
}

const localSource = process.env.COLLAB_SOURCE_DIR ? path.resolve(process.env.COLLAB_SOURCE_DIR) : null;
if (process.env.NETLIFY === "true" && (localSource || process.env.COLLAB_SKIP_INSTALL === "1")) {
  fail("Netlify builds must install and build the exact source pins without local overrides.");
}
const tempDirs = [];
const checkouts = new Map();
const installed = new Set();

function resolveCheckout(config) {
  const cacheKey = localSource ? "local" : `${config.repository}#${config.commit}`;
  if (checkouts.has(cacheKey)) {
    const cached = checkouts.get(cacheKey);
    const pinned = cached.commit === config.commit && !cached.dirty;
    if (!localSource && !pinned) fail(`Fetched ${cached.commit}, expected ${config.commit}.`);
    if (localSource && !pinned) {
      console.warn(`[stage-collab] ${cached.sourceDir} is at ${cached.commit}${cached.dirty ? " with uncommitted changes" : ""}, not the pinned ${config.commit} (${config.fileName}). Do not deploy this build.`);
    }
    return { ...cached, pinned };
  }

  let sourceDir = localSource;
  if (!sourceDir) {
    const tempDir = mkdtempSync(path.join(os.tmpdir(), "innmetric-collab-"));
    tempDirs.push(tempDir);
    sourceDir = tempDir;
    run("git", ["init", "--quiet", sourceDir]);
    run("git", ["-C", sourceDir, "fetch", "--quiet", "--depth", "1", config.repository, config.commit]);
    run("git", ["-C", sourceDir, "checkout", "--quiet", "--detach", "FETCH_HEAD"]);
  }

  let commit = "unknown";
  try {
    commit = execFileSync("git", ["-C", sourceDir, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {}
  let dirty = false;
  if (localSource) {
    try {
      dirty = execFileSync("git", ["-C", sourceDir, "status", "--porcelain"], { encoding: "utf8" }).trim() !== "";
    } catch {}
  }

  const entry = { sourceDir, commit, dirty, cacheKey };
  checkouts.set(cacheKey, entry);

  // A local checkout with uncommitted changes is never the pinned revision, even at the pinned commit.
  const pinned = commit === config.commit && !dirty;
  if (!localSource && !pinned) fail(`Fetched ${commit}, expected ${config.commit}.`);
  if (localSource && !pinned) {
    console.warn(`[stage-collab] ${sourceDir} is at ${commit}${dirty ? " with uncommitted changes" : ""}, not the pinned ${config.commit} (${config.fileName}). Do not deploy this build.`);
  }
  return { ...entry, pinned };
}

try {
  const resolved = [];
  for (const config of configs) {
    const checkout = resolveCheckout(config);
    resolved.push({ config, checkout });

    const pnpm = ["--yes", `pnpm@${config.pnpm}`];
    const installKey = `${checkout.cacheKey}::${config.pnpm}::${config.package}`;
    if (process.env.COLLAB_SKIP_INSTALL !== "1" && !installed.has(installKey)) {
      // devDependencies hold the whole Vite toolchain, so install without NODE_ENV=production.
      const installEnv = { ...process.env, CI: "true" };
      delete installEnv.NODE_ENV;
      run("npx", [...pnpm, "install", "--frozen-lockfile", "--filter", `${config.package}...`], {
        cwd: checkout.sourceDir,
        env: installEnv,
      });
      installed.add(installKey);
    }

    const buildEnv = {
      ...process.env,
      CI: "true",
      NODE_ENV: "production",
      BASE_PATH: config.basePath,
      PORT: String(config.port),
    };
    delete buildEnv.VITE_DEMO_API_BASE;
    if (config.apiBase) buildEnv.VITE_DEMO_API_BASE = config.apiBase;
    run("npx", [...pnpm, "--filter", config.package, "run", config.buildScript], {
      cwd: checkout.sourceDir,
      env: buildEnv,
    });

    const dist = path.join(checkout.sourceDir, config.dist);
    const indexHtml = readFileSync(path.join(dist, "index.html"), "utf8");
    const assetRefs = [...indexHtml.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
    for (const ref of assetRefs) {
      if (/^(https?:)?\/\//.test(ref)) continue;
      if (!ref.startsWith(config.basePath)) fail(`${config.fileName}: index.html references "${ref}" outside ${config.basePath}. Check BASE_PATH.`);
      if (!existsSync(path.join(dist, ref.slice(config.basePath.length)))) fail(`${config.fileName}: index.html references missing file "${ref}".`);
    }

    const target = path.join(webDir, "public", config.basePath.replace(/^\/|\/$/g, ""));
    rmSync(target, { recursive: true, force: true });
    mkdirSync(path.dirname(target), { recursive: true });
    cpSync(dist, target, { recursive: true });

    // Explicit entry files: each known route loads directly, with no SPA fallback that could swallow assets.
    for (const route of config.entryRoutes) {
      mkdirSync(path.join(target, route), { recursive: true });
      writeFileSync(path.join(target, route, "index.html"), indexHtml);
    }

    writeFileSync(
      path.join(target, "build.json"),
      `${JSON.stringify({
        repository: config.repository,
        commit: checkout.commit,
        pinned: checkout.pinned,
        basePath: config.basePath,
        apiBase: config.apiBase,
        buildScript: config.buildScript,
      }, null, 2)}\n`,
    );

    const assets = readdirSync(path.join(target, "assets")).length;
    console.log(`[stage-collab] Staged ${checkout.commit.slice(0, 12)}${checkout.pinned ? "" : " (unpinned)"} into ${path.relative(webDir, target)}/ with ${assets} assets and ${config.entryRoutes.length + 1} entry files.`);
  }

  // The Netlify API and UI use the same rules, role projections, fixtures and action schema.
  const runtime = path.join(webDir, "netlify", "collab-runtime");
  mkdirSync(runtime, { recursive: true });

  const fujairahEntry = resolved[0];
  const obsoleteEntry = resolved[1] ?? resolved[0];

  for (const [source, output] of [
    ["artifacts/api-server/src/demo/domain.ts", "domain.ts"],
    ["artifacts/api-server/src/demo/projection.ts", "projection.ts"],
    ["lib/api-zod/src/generated/api.ts", "schema.ts"],
    ["fixtures/programme-demo.json", "programme-demo.json"],
    ["fixtures/hotel-service.json", "hotel-service.json"],
  ]) {
    cpSync(path.join(obsoleteEntry.checkout.sourceDir, source), path.join(runtime, output));
  }

  const fujairahSource = path.join(fujairahEntry.checkout.sourceDir, "lib", "fujairah-domain");
  const fujairahTarget = path.join(runtime, "fujairah");
  rmSync(fujairahTarget, { recursive: true, force: true });
  const hasFujairah = existsSync(fujairahSource);
  if (hasFujairah) {
    mkdirSync(fujairahTarget);
    cpSync(path.join(fujairahSource, "package.json"), path.join(fujairahTarget, "package.json"));
    cpSync(path.join(fujairahSource, "src"), path.join(fujairahTarget, "src"), { recursive: true });
    if (!existsSync(path.join(fujairahTarget, "src", "index.ts"))) fail("Missing Fujairah runtime entry.");
  }
  writeFileSync(
    path.join(runtime, "fujairah-runtime.mjs"),
    hasFujairah ? 'export * as fujairah from "./fujairah/src/index.ts";\n' : "export const fujairah = null;\n",
  );
} finally {
  for (const tempDir of tempDirs) {
    rmSync(tempDir, { recursive: true, force: true });
  }
}
