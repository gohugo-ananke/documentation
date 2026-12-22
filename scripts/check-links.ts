import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Builds the site with the theme pinned in go.mod, then checks its internal
// links offline. HUGO_MODULE_REPLACEMENTS can select a local theme checkout.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Pages mention http://localhost:1313/, so use a host that no page contains.
const origin = "http://documentation.invalid";
const site = mkdtempSync(join(tmpdir(), "ananke-documentation-links-"));
// Keep the production path, so that links without /documentation/ fail.
const destination = join(site, "documentation");

function run(command: string, args: string[]): void {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`${command} failed (${result.status ?? result.signal}).`);
}

try {
  // Do not add --minify: lychee finds only the first link of a minified page
  // and then reports success.
  run("hugo", [
    "--quiet",
    "--environment",
    "production",
    "--baseURL",
    `${origin}/documentation/`,
    "--destination",
    destination,
  ]);
  run(join(root, "node_modules", ".bin", "pagefind"), ["--site", destination]);
  run("lychee", [
    "--config",
    "lychee.offline.toml",
    "--root-dir",
    site,
    "--remap",
    `^${origin}/(.*) ${pathToFileURL(site).href}/$1`,
    `${destination}/**/*.html`,
  ]);
} catch (error) {
  console.error(
    `Link check: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
} finally {
  rmSync(site, { recursive: true, force: true });
}
