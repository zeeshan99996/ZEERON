const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const inputPath = "C:\\Users\\surface\\.gemini\\antigravity\\brain\\0e608357-72e1-4777-a917-3d110e7e9227\\.user_uploaded\\media_1787064797654.png";
const outputBlackPath = path.resolve(__dirname, '../public/logo.png');
const outputWhitePath = path.resolve(__dirname, '../public/logo-white.png');

const data = fs.readFileSync(inputPath);
const srcPng = PNG.sync.read(data);

// 1. Find bounding box of logo content (non-black pixels)
let minX = srcPng.width, minY = srcPng.height, maxX = 0, maxY = 0;

for (let y = 0; y < srcPng.height; y++) {
  for (let x = 0; x < srcPng.width; x++) {
    const idx = (srcPng.width * y + x) << 2;
    const r = srcPng.data[idx];
    const g = srcPng.data[idx + 1];
    const b = srcPng.data[idx + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum > 40) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

console.log('Detected Logo Bounding Box:', { minX, minY, maxX, maxY, width: maxX - minX + 1, height: maxY - minY + 1 });

// Add small margin around bounding box
const pad = 12;
minX = Math.max(0, minX - pad);
minY = Math.max(0, minY - pad);
maxX = Math.min(srcPng.width - 1, maxX + pad);
maxY = Math.min(srcPng.height - 1, maxY + pad);

const cropW = maxX - minX + 1;
const cropH = maxY - minY + 1;

const croppedBlack = new PNG({ width: cropW, height: cropH });
const croppedWhite = new PNG({ width: cropW, height: cropH });

for (let y = 0; y < cropH; y++) {
  for (let x = 0; x < cropW; x++) {
    const srcX = minX + x;
    const srcY = minY + y;
    const srcIdx = (srcPng.width * srcY + srcX) << 2;
    const dstIdx = (cropW * y + x) << 2;

    const r = srcPng.data[srcIdx];
    const g = srcPng.data[srcIdx + 1];
    const b = srcPng.data[srcIdx + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum < 35) {
      // Background transparent
      croppedBlack.data[dstIdx] = 0;
      croppedBlack.data[dstIdx + 1] = 0;
      croppedBlack.data[dstIdx + 2] = 0;
      croppedBlack.data[dstIdx + 3] = 0;

      croppedWhite.data[dstIdx] = 0;
      croppedWhite.data[dstIdx + 1] = 0;
      croppedWhite.data[dstIdx + 2] = 0;
      croppedWhite.data[dstIdx + 3] = 0;
    } else {
      // Smooth alpha ramp
      const alpha = Math.min(255, Math.max(0, Math.round(((lum - 35) / (255 - 35)) * 255)));

      // Solid Black Logo (#09090b)
      croppedBlack.data[dstIdx] = 9;
      croppedBlack.data[dstIdx + 1] = 9;
      croppedBlack.data[dstIdx + 2] = 11;
      croppedBlack.data[dstIdx + 3] = alpha;

      // Solid White Logo (#ffffff)
      croppedWhite.data[dstIdx] = 255;
      croppedWhite.data[dstIdx + 1] = 255;
      croppedWhite.data[dstIdx + 2] = 255;
      croppedWhite.data[dstIdx + 3] = alpha;
    }
  }
}

fs.writeFileSync(outputBlackPath, PNG.sync.write(croppedBlack));
fs.writeFileSync(outputWhitePath, PNG.sync.write(croppedWhite));

console.log(`Saved cropped black logo (${cropW}x${cropH}) to:`, outputBlackPath);
console.log(`Saved cropped white logo (${cropW}x${cropH}) to:`, outputWhitePath);
