import { spawnSync } from "node:child_process";
import {
  existsSync,
  rmSync,
  mkdirSync,
  renameSync,
  readdirSync,
  statSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join, extname } from "node:path";

const root = process.cwd();
const outDir = join(root, "out");
const distDir = join(root, "dist-cpanel");
const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
const zipName = `redefinerealtors-cpanel-${stamp}.zip`;
const zipPath = join(distDir, zipName);

// Many cPanel/LiteSpeed hosts return 403 for paths under "/_next/".
const ASSET_DIR = "next-assets";

function run(cmd, args, env = {}) {
  const result = spawnSync(cmd, args, {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status || 1);
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function rewriteAssetPaths() {
  const fromDir = join(outDir, "_next");
  const toDir = join(outDir, ASSET_DIR);
  if (!existsSync(fromDir)) {
    console.warn("No out/_next folder found; skipping rename.");
    return;
  }
  if (existsSync(toDir)) rmSync(toDir, { recursive: true, force: true });
  renameSync(fromDir, toDir);

  const textExt = new Set([
    ".html",
    ".js",
    ".css",
    ".json",
    ".txt",
    ".xml",
    ".svg",
    ".map",
  ]);

  let changed = 0;
  for (const file of walk(outDir)) {
    if (!textExt.has(extname(file).toLowerCase())) continue;
    const before = readFileSync(file, "utf8");
    // Cover absolute, basePath-prefixed, and escaped forms.
    const after = before
      .replaceAll("/_next/", `/${ASSET_DIR}/`)
      .replaceAll("/nextjs-live/_next/", `/nextjs-live/${ASSET_DIR}/`)
      .replaceAll("%2F_next%2F", `%2F${ASSET_DIR}%2F`)
      .replaceAll("\\/_next\\/", `\\/${ASSET_DIR}\\/`);
    if (after !== before) {
      writeFileSync(file, after);
      changed += 1;
    }
  }
  console.log(`Renamed _next → ${ASSET_DIR} and updated ${changed} files.`);
}

function writeHtaccess() {
  const body = `# Redefine Realtors — static export (lives in /nextjs-live/)
Options -MultiViews
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # If a pretty path maps to a folder with index.html, keep the trailing slash
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !/$
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.*)$ $1/ [R=301,L]
</IfModule>

ErrorDocument 404 /nextjs-live/404.html

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType video/mp4 "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
`;
  writeFileSync(join(outDir, ".htaccess"), body);

  const rootHint = join(distDir, "public_html-htaccess-SNIPPET.txt");
  writeFileSync(
    rootHint,
    `# Paste this into public_html/.htaccess ABOVE the WordPress block.
# Keep the LiteSpeed block as-is. Do NOT leave fragile /_next rewrites —
# this build uses /nextjs-live/next-assets/ instead (hosts often 403 /_next/).

# BEGIN Next.js Static Site
<IfModule mod_rewrite.c>
RewriteEngine On

# Already inside the Next.js folder — stop
RewriteRule ^nextjs-live/ - [L]

# Homepage → Next.js
RewriteRule ^$ nextjs-live/index.html [L]

# Keep real WordPress files/dirs (wp-admin, wp-content, existing files)
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Send everything else to the Next.js export
RewriteRule ^(.*)$ nextjs-live/$1 [L]
</IfModule>
# END Next.js Static Site

# Then leave the existing "# BEGIN WordPress" block below this.
`
  );
}

console.log("Building static export for cPanel (basePath=/nextjs-live)…");
rmSync(outDir, { recursive: true, force: true });
rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

const build = spawnSync("npx", ["next", "build"], {
  cwd: root,
  env: { ...process.env, CPANEL: "1" },
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (!existsSync(outDir)) {
  console.error("Build finished but out/ was not created.");
  process.exit(build.status || 1);
}
if (build.status !== 0) {
  console.warn(
    `next build exited with code ${build.status}, but out/ exists — continuing (often the security-upgrade nudge).`
  );
}

// Security nudge sometimes exits non-zero after a successful export — continue if out exists.
rewriteAssetPaths();
writeHtaccess();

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
  const z = spawnSync("bash", ["-lc", `cd "${outDir}" && zip -r "${zipPath}" .`], {
    stdio: "inherit",
  });
  if (z.status !== 0) process.exit(z.status || 1);
}

const sizeMb = (statSync(zipPath).size / (1024 * 1024)).toFixed(1);
console.log(`\nReady:`);
console.log(`  Zip: ${zipPath} (${sizeMb} MB)`);
console.log(`  Extract into: public_html/nextjs-live/`);
console.log(`  Then update public_html/.htaccess using:`);
console.log(`  ${join(distDir, "public_html-htaccess-SNIPPET.txt")}`);
