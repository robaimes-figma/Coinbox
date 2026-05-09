#!/usr/bin/env node
/**
 * Publishes the same library build to the public npm registry under a
 * different package name than the Figma-private manifest in package.json.
 *
 * 1. Merges publish/public.package.patch.json over package.json (shallow;
 *    publishConfig is merged).
 * 2. Runs build:lib, then npm publish --ignore-scripts (build already done).
 * 3. Restores the original package.json even if publish fails.
 *
 * Edit publish/public.package.patch.json: "name" must be a scope you can
 * publish on npmjs, and must not be a scope routed to Figma in your .npmrc.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = path.join(root, "package.json");
const patchPath = path.join(root, "publish", "public.package.patch.json");

function mergePackage(base, patch) {
  const out = { ...base };
  for (const key of Object.keys(patch)) {
    if (
      key === "publishConfig" &&
      patch.publishConfig &&
      typeof patch.publishConfig === "object"
    ) {
      out.publishConfig = {
        ...(base.publishConfig ?? {}),
        ...patch.publishConfig,
      };
    } else {
      out[key] = patch[key];
    }
  }
  return out;
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const original = fs.readFileSync(pkgPath, "utf8");
const base = JSON.parse(original);
let patch;
try {
  patch = readJson(patchPath);
} catch {
  console.error(`Missing or invalid patch file: ${patchPath}`);
  process.exit(1);
}

if (!patch.name || typeof patch.name !== "string") {
  console.error('publish/public.package.patch.json must include a string "name".');
  process.exit(1);
}

const merged = mergePackage(base, patch);
fs.writeFileSync(pkgPath, `${JSON.stringify(merged, null, 2)}\n`, "utf8");

const npm = process.platform === "win32" ? "npm.cmd" : "npm";

/** Do not call process.exit() inside try — finally may not run before exit. */
let exitCode = 0;
try {
  const build = spawnSync(npm, ["run", "build:lib"], {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  });
  if (build.status !== 0) {
    exitCode = build.status ?? 1;
  } else {
    const pub = spawnSync(
      npm,
      [
        "publish",
        "--ignore-scripts",
        // Scope lines in .npmrc (e.g. @devmadev → Figma) override publishConfig;
        // force npmjs for this publish.
        "--registry=https://registry.npmjs.org/",
      ],
      {
        cwd: root,
        stdio: "inherit",
        env: process.env,
      },
    );
    exitCode = pub.status ?? 0;
  }
} finally {
  fs.writeFileSync(pkgPath, original, "utf8");
}
process.exit(exitCode);
