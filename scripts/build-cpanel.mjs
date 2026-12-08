import { spawnSync } from "node:child_process";
import { existsSync, rmSync, mkdirSync, copyFileSync, readdirSync, statSync, createWriteStream } from "node:fs";
import { join, relative } from "node:path";
import { createRequire } from "node:module";

const root = process.cwd();
const outDir = join(root, "out");
const distDir = join(root, "dist-cpanel");
const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
const zipName = `redefinerealtors-cpanel-${stamp}.zip`;
const zipPath = join(distDir, zipName);

function run(cmd, args, env = {}) {
  const result = spawnSync(cmd, args, {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

console.log("Building static export for cPanel…");
rmSync(outDir, { recursive: true, force: true });
rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

run("npx", ["next", "build"], { CPANEL: "1" });

if (!existsSync(outDir)) {
  console.error("Build finished but out/ was not created.");
  process.exit(1);
}

// Prefer system tar/Compress-Archive on Windows; fall back to a tiny zip via PowerShell.
console.log(`Zipping ${outDir} → ${zipPath}`);
if (process.platform === "win32") {
  const ps = `
    $src = '${outDir.replace(/'/g, "''")}';
    $dst = '${zipPath.replace(/'/g, "''")}';
    if (Test-Path $dst) { Remove-Item $dst -Force }
    Compress-Archive -Path (Join-Path $src '*') -DestinationPath $dst -CompressionLevel Optimal
  `;
  const z = spawnSync("powershell", ["-NoProfile", "-Command", ps], {
    cwd: root,
    stdio: "inherit",
  });
  if (z.status !== 0) process.exit(z.status || 1);
} else {
  run("zip", ["-r", zipPath, "."], {});
  // zip from inside out/
  const z = spawnSync("bash", ["-lc", `cd "${outDir}" && zip -r "${zipPath}" .`], {
    stdio: "inherit",
  });
  if (z.status !== 0) process.exit(z.status || 1);
}

const sizeMb = (statSync(zipPath).size / (1024 * 1024)).toFixed(1);
console.log(`\nReady for cPanel upload:`);
console.log(`  ${zipPath}`);
console.log(`  Size: ${sizeMb} MB`);
console.log(`\nUpload steps:`);
console.log(`  1. In cPanel File Manager, open public_html (or your domain folder).`);
console.log(`  2. Upload this zip and Extract it there.`);
console.log(`  3. Make sure index.html sits in the web root.`);
console.log(`  4. Point the domain document root at that folder if needed.`);
