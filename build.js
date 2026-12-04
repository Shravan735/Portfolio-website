const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const publicDir = path.join(__dirname, 'public');
const contentPath = path.join(__dirname, 'content.json');

function build() {
  const script = fs.readFileSync(path.join(publicDir, 'script.js'), 'utf8');
  new vm.Script(script, { filename: 'public/script.js' });
  JSON.parse(fs.readFileSync(contentPath, 'utf8'));
  fs.copyFileSync(contentPath, path.join(publicDir, 'content.json'));
}

try {
  build();
} catch (error) {
  console.error(JSON.stringify({ level: 'error', event: 'build_failed', message: error.message }));
  process.exit(1);
}
