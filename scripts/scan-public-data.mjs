import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SKIPPED_DIRECTORIES = new Set([
  ".git",
  ".astro",
  "node_modules",
  "test-results",
]);
const SKIPPED_FILES = new Set(["scripts/scan-public-data.mjs"]);
const TEXT_EXTENSIONS = new Set([
  "",
  ".astro",
  ".css",
  ".html",
  ".js",
  ".json",
  ".lock",
  ".md",
  ".mjs",
  ".svg",
  ".ts",
  ".txt",
  ".xml",
  ".yaml",
  ".yml",
]);

const REPOSITORY_RULES = [
  { name: "OpenAI-style secret key", pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { name: "AWS access key", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  {
    name: "assigned credential or token",
    pattern:
      /["']?(?:password|secret|token|api[_-]?key|client[_-]?secret|private[_-]?key)["']?\s*[:=]\s*["']?[A-Za-z0-9_./+=-]{6,}/i,
  },
  {
    name: "machine-specific Unix home path",
    pattern: /\/(?:home|Users)\/(?!\.{3}(?:\/|$))[A-Za-z0-9._-]{2,}\//,
  },
  {
    name: "machine-specific Windows user path",
    pattern: /\b[A-Z]:\\Users\\[^\\\s]+\\/i,
  },
  {
    name: "email address",
    pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  },
  {
    name: "Salesforce org ID shape",
    pattern: /\b00D[A-Za-z0-9]{12}(?:[A-Za-z0-9]{3})?\b/,
  },
  {
    name: "Salesforce instance URL",
    pattern: /https?:\/\/[A-Za-z0-9.-]+\.(?:my\.)?salesforce\.com\b/i,
  },
  { name: "orgId field", pattern: /\borgId\b/i },
  { name: "instanceUrl field", pattern: /\binstanceUrl\b/i },
  { name: "sessionId field", pattern: /\bsessionId\b/i },
  { name: "accessToken field", pattern: /\baccessToken\b/i },
  { name: "refreshToken field", pattern: /\brefreshToken\b/i },
];

const PUBLIC_OUTPUT_RULES = [
  {
    name: "internal planning filename",
    pattern:
      /(?:CURRENT_STATE|DECISION_LOG|SAMPLE_REPORT_PROVENANCE|deployment-and-publication-gates)\.md/i,
  },
  {
    name: "raw evidence path",
    pattern: /(?:raw[_-]?evidence|evidence\/raw|redacted\/evidence)/i,
  },
  {
    name: "private repository URL",
    pattern:
      /(?:github|gitlab|bitbucket)\.com\/[A-Za-z0-9_.-]+\/salesforce-org-hygiene(?:\.git)?/i,
  },
  { name: "client script element", pattern: /<script\b/i },
  { name: "embedded frame", pattern: /<iframe\b/i },
  { name: "form destination", pattern: /<form\b[^>]*\baction\s*=/i },
  {
    name: "external executable or asset reference",
    pattern:
      /\b(?:src|action)\s*=\s*["']https?:\/\/|<link\b[^>]*\brel\s*=\s*["'](?:stylesheet|preload|modulepreload|icon)["'][^>]*\bhref\s*=\s*["']https?:\/\//i,
  },
  {
    name: "browser data or network API",
    pattern:
      /\b(?:fetch|sendBeacon|localStorage|sessionStorage)\s*\(|\bdocument\.cookie\b/i,
  },
];

const findings = [];
const scannedFiles = [];
const buildFiles = [];

function addFinding(file, line, rule) {
  findings.push(`${file}${line ? `:${line}` : ""}: ${rule}`);
}

async function walk(relative = ".") {
  const absolute = path.join(ROOT, relative);
  const info = await stat(absolute);

  if (info.isDirectory()) {
    const entries = await readdir(absolute, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.isDirectory() && SKIPPED_DIRECTORIES.has(entry.name)) {
        continue;
      }
      const child =
        relative === "." ? entry.name : path.join(relative, entry.name);
      await walk(child);
    }
    return;
  }

  const normalized = relative.split(path.sep).join("/");
  if (SKIPPED_FILES.has(normalized)) {
    return;
  }

  const extension = path.extname(normalized).toLowerCase();
  if (!TEXT_EXTENSIONS.has(extension)) {
    addFinding(normalized, null, "unexpected unscanned file type");
    return;
  }

  const text = await readFile(absolute, "utf8");
  const lines = text.split(/\r?\n/);
  scannedFiles.push(normalized);
  if (normalized.startsWith("dist/")) {
    buildFiles.push(normalized);
  }

  for (const [index, line] of lines.entries()) {
    for (const rule of REPOSITORY_RULES) {
      if (rule.pattern.test(line)) {
        addFinding(normalized, index + 1, rule.name);
      }
    }
    if (normalized.startsWith("dist/")) {
      for (const rule of PUBLIC_OUTPUT_RULES) {
        if (rule.pattern.test(line)) {
          addFinding(normalized, index + 1, rule.name);
        }
      }
    }
  }
}

try {
  await stat(path.join(ROOT, "dist"));
} catch {
  console.error(
    "Public-data scan cannot run: dist is missing. Build the site first.",
  );
  process.exit(1);
}

await walk();

const allowedBuildFile = (file) =>
  file === "dist/index.html" ||
  file === "dist/404.html" ||
  file === "dist/robots.txt" ||
  file === "dist/sitemap.xml" ||
  file === "dist/favicon.svg" ||
  /^dist\/_astro\/[A-Za-z0-9_.-]+\.css$/.test(file);

for (const file of buildFiles) {
  if (!allowedBuildFile(file)) {
    addFinding(file, null, "unexpected production-build artifact or route");
  }
  if (file.endsWith(".map")) {
    addFinding(file, null, "forbidden source-map artifact");
  }
}

for (const required of [
  "dist/index.html",
  "dist/404.html",
  "dist/robots.txt",
  "dist/sitemap.xml",
]) {
  if (!buildFiles.includes(required)) {
    addFinding(required, null, "required production-build artifact missing");
  }
}

if (findings.length) {
  console.error("Repository or production-build safety indicators found:");
  for (const finding of [...new Set(findings)].sort()) {
    console.error(`- ${finding}`);
  }
  process.exit(1);
}

console.log(
  `Repository and production build passed the public-data scan (${scannedFiles.length} text files; ${buildFiles.length} build artifacts).`,
);
