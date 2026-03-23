const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');

// Create dist directory if it doesn't exist
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// Read all files in the current folder
const files = fs.readdirSync(__dirname);

// Copy necessary files to the dist folder
for (const file of files) {
    if (file.endsWith('.html') || file.endsWith('.mp4') || file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png')) {
        fs.copyFileSync(path.join(__dirname, file), path.join(distDir, file));
        console.log(`Copied ${file} to dist/`);
    }
}

// We copy netlify.toml to dist/ manually to ensure it applies post-build
if (fs.existsSync(path.join(__dirname, 'netlify.toml'))) {
    fs.copyFileSync(path.join(__dirname, 'netlify.toml'), path.join(distDir, 'netlify.toml'));
    console.log('Copied netlify.toml to dist/');
}

console.log('Build fully completed! The `dist` folder is ready for Netlify.');
