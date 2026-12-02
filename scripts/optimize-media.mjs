/**
 * Pipeline de Otimização de Mídia — Far Cry Brasil (2026)
 *
 * Converte automaticamente:
 *  - Imagens em public/images/ -> public/images/optimized/*.jxl (JPEG XL via cjxl) + *.webp (via cwebp)
 *  - Trailers em public/videos/*.mp4 -> public/videos/optimized/*.webm (VP9/Opus via ffmpeg)
 *
 * Pré-requisitos opcionais no PATH:
 *  - libjxl (`cjxl`) para JPEG XL: https://github.com/libjxl/libjxl/releases
 *  - libwebp (`cwebp`) para WebP: https://developers.google.com/speed/webp/download
 *  - FFmpeg (`ffmpeg`) para WebM VP9: https://ffmpeg.org/download.html
 *
 * Uso:
 *  npm run optimize:media
 *
 * Depois de gerar os arquivos otimizados, adicione no seu .env.local:
 *  NEXT_PUBLIC_USE_OPTIMIZED_MEDIA=true
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "images");
const IMAGES_OUT = path.join(ROOT, "public", "images", "optimized");
const VIDEOS_DIR = path.join(ROOT, "public", "videos");
const VIDEOS_OUT = path.join(ROOT, "public", "videos", "optimized");

function hasBin(bin) {
  try {
    execFileSync(bin, ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    try {
      execFileSync(bin, ["--version"], { stdio: "ignore" });
      return true;
    } catch {
      return false;
    }
  }
}

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (full.startsWith(IMAGES_OUT) || full.startsWith(VIDEOS_OUT)) continue;
    if (entry.isDirectory()) {
      walk(full, results);
    } else {
      results.push(full);
    }
  }
  return results;
}

const canJxl = hasBin("cjxl");
const canWebp = hasBin("cwebp");
const canFfmpeg = hasBin("ffmpeg");

console.log("=== Far Cry Brasil — Pipeline de Otimização de Mídia ===");
console.log(`cjxl (JPEG XL): ${canJxl ? "OK" : "não encontrado no PATH"}`);
console.log(`cwebp (WebP):   ${canWebp ? "OK" : "não encontrado no PATH"}`);
console.log(`ffmpeg (WebM):  ${canFfmpeg ? "OK" : "não encontrado no PATH"}`);
console.log("");

if (canJxl || canWebp) {
  const imageFiles = walk(IMAGES_DIR).filter((f) => /\.(jpe?g|png)$/i.test(f));
  console.log(`Processando ${imageFiles.length} imagens...`);
  for (const file of imageFiles) {
    const rel = path.relative(IMAGES_DIR, file);
    const baseOut = path.join(IMAGES_OUT, rel.replace(/\.(jpe?g|png)$/i, ""));
    fs.mkdirSync(path.dirname(baseOut), { recursive: true });

    if (canJxl) {
      const outJxl = `${baseOut}.jxl`;
      if (!fs.existsSync(outJxl)) {
        execFileSync("cjxl", [file, outJxl, "-d", "1.5", "-e", "7"], { stdio: "inherit" });
      }
    }
    if (canWebp) {
      const outWebp = `${baseOut}.webp`;
      if (!fs.existsSync(outWebp)) {
        execFileSync("cwebp", ["-q", "82", file, "-o", outWebp], { stdio: "inherit" });
      }
    }
  }
}

if (canFfmpeg && fs.existsSync(VIDEOS_DIR)) {
  const videoFiles = fs
    .readdirSync(VIDEOS_DIR)
    .filter((f) => f.endsWith(".mp4"))
    .map((f) => path.join(VIDEOS_DIR, f));

  fs.mkdirSync(VIDEOS_OUT, { recursive: true });
  console.log(`Processando ${videoFiles.length} trailers MP4 -> WebM (VP9)...`);

  for (const file of videoFiles) {
    const outWebm = path.join(VIDEOS_OUT, path.basename(file, ".mp4") + ".webm");
    if (fs.existsSync(outWebm)) continue;
    execFileSync(
      "ffmpeg",
      [
        "-i",
        file,
        "-c:v",
        "libvpx-vp9",
        "-crf",
        "32",
        "-b:v",
        "0",
        "-row-mt",
        "1",
        "-c:a",
        "libopus",
        "-b:a",
        "128k",
        outWebm,
      ],
      { stdio: "inherit" },
    );
  }
}

console.log("\nConcluído! Para ativar no site, defina NEXT_PUBLIC_USE_OPTIMIZED_MEDIA=true no .env.local.");
