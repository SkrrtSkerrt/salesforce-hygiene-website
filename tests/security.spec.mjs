import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../scripts/scan-public-data.mjs",
);

function fixture(extra = {}) {
  const root = mkdtempSync(path.join(tmpdir(), "sf-hygiene-scan-"));
  mkdirSync(path.join(root, "dist"), { recursive: true });
  writeFileSync(
    path.join(root, "dist/index.html"),
    "<!doctype html><title>Safe</title>",
  );
  writeFileSync(
    path.join(root, "dist/404.html"),
    "<!doctype html><title>Missing</title>",
  );
  writeFileSync(
    path.join(root, "dist/robots.txt"),
    "User-agent: *\nAllow: /\n",
  );
  writeFileSync(
    path.join(root, "dist/sitemap.xml"),
    '<?xml version="1.0"?><urlset></urlset>',
  );
  for (const [relative, content] of Object.entries(extra)) {
    const absolute = path.join(root, relative);
    mkdirSync(path.dirname(absolute), { recursive: true });
    writeFileSync(absolute, content);
  }
  return root;
}

function run(root) {
  return spawnSync(process.execPath, [script], {
    cwd: root,
    encoding: "utf8",
  });
}

test("scanner accepts the minimal allowlisted static build", () => {
  const root = fixture();
  try {
    execFileSync(process.execPath, [script], { cwd: root, stdio: "pipe" });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("scanner rejects quoted generic credentials", () => {
  const key = `api_${"key"}`;
  const root = fixture({ "config.json": `{ "${key}": "quotedsecretvalue" }` });
  try {
    const result = run(root);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /assigned credential or token/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("scanner rejects bare Salesforce instance URLs", () => {
  const hostname = ["fictional", "my", "salesforce", "com"].join(".");
  const root = fixture({ "notes.txt": `https://${hostname}` });
  try {
    const result = run(root);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Salesforce instance URL/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("scanner rejects unexpected production routes", () => {
  const root = fixture({ "dist/prototype-v2/index.html": "<!doctype html>" });
  try {
    const result = run(root);
    assert.notEqual(result.status, 0);
    assert.match(
      result.stderr,
      /unexpected production-build artifact or route/,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("scanner rejects external built assets and form destinations", () => {
  const host = ["https:", "", "third-party.invalid", "collect"].join("/");
  const root = fixture({
    "dist/index.html": `<!doctype html><form action="${host}"></form>`,
  });
  try {
    const result = run(root);
    assert.notEqual(result.status, 0);
    assert.match(
      result.stderr,
      /form destination|external executable or asset reference/,
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
