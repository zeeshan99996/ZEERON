const fs = require('fs');
const path = require('path');
const https = require('https');

const assetsDir = path.resolve(__dirname, '../public/assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const imagesToDownload = [
  {
    name: 'hero-sunglasses.jpg',
    // Stylish man wearing dark streetwear shades
    url: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1920&q=80'
  },
  {
    name: 'hero-bracelets.jpg',
    // Men's streetwear wrist with steel Cuban link bracelet & accessories
    url: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1920&q=80'
  },
  {
    name: 'hero-rings.jpg',
    // Men's signet rings & rings on male hands
    url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1920&q=80'
  },
  {
    name: 'hero-chains.jpg',
    // Men's Cuban link chain on dark streetwear
    url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1920&q=80'
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    
    function get(currentUrl) {
      https.get(currentUrl, (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          return get(response.headers.location);
        }
        if (response.statusCode !== 200) {
          return reject(new Error(`Failed to download ${currentUrl}: Status ${response.statusCode}`));
        }
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    }

    get(url);
  });
}

async function run() {
  for (const item of imagesToDownload) {
    const dest = path.join(assetsDir, item.name);
    console.log(`Downloading ${item.name}...`);
    try {
      await download(item.url, dest);
      const stats = fs.statSync(dest);
      console.log(`SUCCESS: ${item.name} (${Math.round(stats.size / 1024)} KB)`);
    } catch (e) {
      console.error(`ERROR downloading ${item.name}:`, e.message);
    }
  }
}

run();
