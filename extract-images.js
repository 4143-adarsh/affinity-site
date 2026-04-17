if (!Promise.withResolvers) {
  Promise.withResolvers = function () {
    let resolve, reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

const { exportImages } = require('pdf-export-images');
const fs = require('fs');
const path = require('path');

async function extract() {
  const pdfPath = 'C:/Users/krada/OneDrive/Desktop/AaffinitySportsInfraCompanyProfile (1).pdf';
  const outDir = './public/pdf-images';
  
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  
  try {
    const images = await exportImages(pdfPath, outDir);
    console.log(`Extracted ${images.length} images to ${outDir}`);
    
    // Read dir
    const files = fs.readdirSync(outDir);
    files.forEach(f => {
      const p = path.join(outDir, f);
      const size = fs.statSync(p).size;
      console.log(`- ${f} (${Math.round(size/1024)} KB)`);
    });
  } catch (error) {
    console.error('Error extracting images:', error);
  }
}

extract();
