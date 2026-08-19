const fs = require('fs');
const path = require('path');
const https = require('https');

const assetsDir = path.resolve(__dirname, '../public/assets');

const candidateUrls = [
  {
    name: 'hero-bracelets.jpg',
    // High-resolution men's leather and steel bracelet on wrist
    url: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1920&q=80'
  },
  {
    name: 'hero-bracelets-alt.jpg',
    // Men's Cuban chain bracelet
    url: 'https://images.unsplash.com/photo-1611591475155-4284fa2c2e7f?auto=format&fit=crop&w=1920&q=80'
  },
  {
    name: 'hero-bracelets-mens.jpg',
    // Men's beads & leather wristwear
    url: 'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&w=1920&q=80'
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
  for (const item of candidateUrls) {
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
