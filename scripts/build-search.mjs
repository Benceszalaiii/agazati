import { Glob, spawnSync } from "bun";
import { existsSync } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const adapterOutput = ".next/output";
const usesVercelAdapter = existsSync(join(adapterOutput, "config.json"));
let site = ".next/server/app";
let output = "public/_pagefind";

if (usesVercelAdapter) {
  const functions = join(adapterOutput, "functions");
  site = ".next/pagefind-source";
  output = join(adapterOutput, "static", "_pagefind");

  // Restore route-shaped filenames so Pagefind generates valid search URLs.
  await mkdir(site, { recursive: true });
  const pages = new Glob("**/*.prerender-fallback.html");
  for await (const file of pages.scan(functions)) {
    const destination = join(site, file.replace(/\.prerender-fallback\.html$/, ".html"));
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(join(functions, file), destination);
  }
}

const result = spawnSync(
  ["pagefind", "--site", site, "--output-path", output],
  { stdout: "inherit", stderr: "inherit" },
);
process.exit(result.exitCode ?? 1);
