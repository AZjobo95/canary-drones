const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'public', 'joe-bohannon.png');
const outputPath = path.join(__dirname, 'public', 'joe-bohannon.webp');

sharp(inputPath)
  .webp({ quality: 80 })
  .toFile(outputPath)
  .then(info => {
    console.log('Image converted successfully:', info);
    // Optional: remove the original png if you want, but keeping it is safer for now
    // fs.unlinkSync(inputPath); 
  })
  .catch(err => {
    console.error('Error converting image:', err);
  });
