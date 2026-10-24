const fs = require('fs');
const path = require('path');
const https = require('https');

const targetDir = path.resolve(__dirname, '../public/fonts');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const fontFiles = [
  // Fraunces
  {
    family: 'Fraunces',
    style: 'normal',
    weight: '300 900',
    subset: 'latin',
    filename: 'fraunces-normal-latin.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxC9TeP2Xz5c.woff2',
    unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
  },
  {
    family: 'Fraunces',
    style: 'normal',
    weight: '300 900',
    subset: 'latin-ext',
    filename: 'fraunces-normal-latin-ext.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxCFTeP2Xz5fU8w.woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
  },
  {
    family: 'Fraunces',
    style: 'normal',
    weight: '300 900',
    subset: 'vietnamese',
    filename: 'fraunces-normal-vietnamese.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU78FyLNQOQZAnv9bYEvDiIdE9Ea92uemAk_WBq8U_9v0c2Wa0KxCBTeP2Xz5fU8w.woff2',
    unicodeRange: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB'
  },
  {
    family: 'Fraunces',
    style: 'italic',
    weight: '300 900',
    subset: 'latin',
    filename: 'fraunces-italic-latin.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjeveQ7ZXk8g.woff2',
    unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
  },
  {
    family: 'Fraunces',
    style: 'italic',
    weight: '300 900',
    subset: 'latin-ext',
    filename: 'fraunces-italic-latin-ext.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjdPeQ7ZXk8kD6.woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
  },
  {
    family: 'Fraunces',
    style: 'italic',
    weight: '300 900',
    subset: 'vietnamese',
    filename: 'fraunces-italic-vietnamese.woff2',
    url: 'https://fonts.gstatic.com/s/fraunces/v38/6NU58FyLNQOQZAnv9ZwNjucMHVn85Ni7emAe9lKqZTnbB-gzTK0K1ChjdfeQ7ZXk8kD6.woff2',
    unicodeRange: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB'
  },

  // Noto Serif Khmer
  {
    family: 'Noto Serif Khmer',
    style: 'normal',
    weight: '300 900',
    subset: 'khmer',
    filename: 'noto-serif-khmer-normal-khmer.woff2',
    url: 'https://fonts.gstatic.com/s/notoserifkhmer/v29/-F6nfidqLzI2JPCkXAO2hmogq0146FxtbwKEr951z5s6lKQzmMW9Y7ZmfaY.woff2',
    unicodeRange: 'U+1780-17FF, U+19E0-19FF, U+200C-200D, U+25CC'
  },
  {
    family: 'Noto Serif Khmer',
    style: 'normal',
    weight: '300 900',
    subset: 'latin-ext',
    filename: 'noto-serif-khmer-normal-latin-ext.woff2',
    url: 'https://fonts.gstatic.com/s/notoserifkhmer/v29/-F6nfidqLzI2JPCkXAO2hmogq0146FxtbwKEr951z5s6lKQ2mMW9Y7ZmfaY.woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
  },
  {
    family: 'Noto Serif Khmer',
    style: 'normal',
    weight: '300 900',
    subset: 'latin',
    filename: 'noto-serif-khmer-normal-latin.woff2',
    url: 'https://fonts.gstatic.com/s/notoserifkhmer/v29/-F6nfidqLzI2JPCkXAO2hmogq0146FxtbwKEr951z5s6lKQ4mMW9Y7Zm.woff2',
    unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
  },

  // Kantumruy Pro
  {
    family: 'Kantumruy Pro',
    style: 'normal',
    weight: '300 700',
    subset: 'khmer',
    filename: 'kantumruy-pro-normal-khmer.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2AY5aECkp34vEBSPFOmJxwlEjBe6-ji2Ryyw.woff2',
    unicodeRange: 'U+1780-17FF, U+19E0-19FF, U+200C-200D, U+25CC'
  },
  {
    family: 'Kantumruy Pro',
    style: 'normal',
    weight: '300 700',
    subset: 'latin-ext',
    filename: 'kantumruy-pro-normal-latin-ext.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2AY5aECkp34vEBSPFOmJxwlE3Be6-ji2Ryyw.woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
  },
  {
    family: 'Kantumruy Pro',
    style: 'normal',
    weight: '300 700',
    subset: 'latin',
    filename: 'kantumruy-pro-normal-latin.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2AY5aECkp34vEBSPFOmJxwlEPBe6-ji2Q.woff2',
    unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
  },
  {
    family: 'Kantumruy Pro',
    style: 'italic',
    weight: '300 700',
    subset: 'khmer',
    filename: 'kantumruy-pro-italic-khmer.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2eY5aECkp34vEBSPFOmJxwlEbxcqWkqWZCyjWn.woff2',
    unicodeRange: 'U+1780-17FF, U+19E0-19FF, U+200C-200D, U+25CC'
  },
  {
    family: 'Kantumruy Pro',
    style: 'italic',
    weight: '300 700',
    subset: 'latin-ext',
    filename: 'kantumruy-pro-italic-latin-ext.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2eY5aECkp34vEBSPFOmJxwlEbxd6WkqWZCyjWn.woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
  },
  {
    family: 'Kantumruy Pro',
    style: 'italic',
    weight: '300 700',
    subset: 'latin',
    filename: 'kantumruy-pro-italic-latin.woff2',
    url: 'https://fonts.gstatic.com/s/kantumruypro/v12/1q2eY5aECkp34vEBSPFOmJxwlEbxeaWkqWZCyg.woff2',
    unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
  }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed with status ${res.statusCode} for ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve());
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function start() {
  console.log(`Downloading ${fontFiles.length} fonts into ${targetDir}...`);
  for (const font of fontFiles) {
    const dest = path.join(targetDir, font.filename);
    try {
      await downloadFile(font.url, dest);
      const stat = fs.statSync(dest);
      console.log(`✓ ${font.filename} (${Math.round(stat.size / 1024)} KB)`);
    } catch (err) {
      console.error(`✗ Error downloading ${font.filename}:`, err.message);
    }
  }

  // Also download raw full TTF files for extra convenience/completeness
  const extraTtfs = [
    {
      name: 'Fraunces-Variable.ttf',
      url: 'https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf'
    },
    {
      name: 'KantumruyPro-Variable.ttf',
      url: 'https://raw.githubusercontent.com/google/fonts/main/ofl/kantumruypro/KantumruyPro%5Bwght%5D.ttf'
    },
    {
      name: 'KantumruyPro-Italic-Variable.ttf',
      url: 'https://raw.githubusercontent.com/google/fonts/main/ofl/kantumruypro/KantumruyPro-Italic%5Bwght%5D.ttf'
    }
  ];

  for (const ttf of extraTtfs) {
    const dest = path.join(targetDir, ttf.name);
    try {
      await downloadFile(ttf.url, dest);
      const stat = fs.statSync(dest);
      console.log(`✓ [TTF] ${ttf.name} (${Math.round(stat.size / 1024)} KB)`);
    } catch (err) {
      console.warn(`! Optional TTF ${ttf.name} skipped:`, err.message);
    }
  }

  console.log('All font downloads completed successfully!');
}

start();
