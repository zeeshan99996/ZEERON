const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const inputPath = "C:\\Users\\surface\\.gemini\\antigravity\\brain\\0e608357-72e1-4777-a917-3d110e7e9227\\.user_uploaded\\media_1787061743675.png";
const outputBlackPath = path.resolve(__dirname, '../public/logo.png');
const outputWhitePath = path.resolve(__dirname, '../public/logo-white.png');

const data = fs.readFileSync(inputPath);
const srcPng = PNG.sync.read(data);

// Create transparent black logo
const blackPng = new PNG({ width: srcPng.width, height: srcPng.height });
// Create transparent white logo
const whitePng = new PNG({ width: srcPng.width, height: srcPng.height });

for (let y = 0; y < srcPng.height; y++) {
  for (let x = 0; x < srcPng.width; x++) {
    const idx = (srcPng.width * y + x) << 2;
    const r = srcPng.data[idx];
    const g = srcPng.data[idx + 1];
    const b = srcPng.data[idx + 2];

    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

    if (luminance < 35) {
      // Fully transparent background
      blackPng.data[idx] = 0;
      blackPng.data[idx + 1] = 0;
      blackPng.data[idx + 2] = 0;
      blackPng.data[idx + 3] = 0;

      whitePng.data[idx] = 0;
      whitePng.data[idx + 1] = 0;
      whitePng.data[idx + 2] = 0;
      whitePng.data[idx + 3] = 0;
    } else {
      // Smooth alpha edge transition
      const alpha = Math.min(255, Math.max(0, Math.round(((luminance - 35) / (255 - 35)) * 255)));

      // Pure solid black monogram (#09090b)
      blackPng.data[idx] = 9;
      blackPng.data[idx + 1] = 9;
      blackPng.data[idx + 2] = 11;
      blackPng.data[idx + 3] = alpha;

      // Pure white monogram (#ffffff) for dark backgrounds (footer)
      whitePng.data[idx] = 255;
      whitePng.data[idx + 1] = 255;
      whitePng.data[idx + 2] = 255;
      whitePng.data[idx + 3] = alpha;
    }
  }
}

const blackBuffer = PNG.sync.write(blackPng);
const whiteBuffer = PNG.sync.write(whitePng);

fs.writeFileSync(outputBlackPath, blackBuffer);
fs.writeFileSync(outputWhitePath, whiteBuffer);

console.log('SUCCESS: Generated transparent black logo at:', outputBlackPath);
console.log('SUCCESS: Generated transparent white logo at:', outputWhitePath);
