#!/usr/bin/env node
/**
 * Run: node scripts/generate-icons.js
 * Generates PWA icons using the canvas package.
 * Install: npm install canvas
 */

const { createCanvas } = require("canvas");
const fs = require("fs");
const path = require("path");

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const outDir = path.join(__dirname, "../public/icons");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#060d1f");
  bg.addColorStop(1, "#0f1f3d");
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * 0.18);
  ctx.fill();

  // Moon
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.32;

  ctx.fillStyle = "#f5c842";
  ctx.shadowColor = "rgba(245,200,66,0.6)";
  ctx.shadowBlur = size * 0.12;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Bite out
  ctx.fillStyle = "#0a1628";
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(cx + r * 0.38, cy - r * 0.1, r * 0.82, 0, Math.PI * 2);
  ctx.fill();

  const buf = canvas.toBuffer("image/png");
  fs.writeFileSync(path.join(outDir, `icon-${size}x${size}.png`), buf);
  console.log(`✓ icon-${size}x${size}.png`);
}

sizes.forEach(drawIcon);
console.log("All icons generated!");
