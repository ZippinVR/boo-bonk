const fs = require('node:fs');
const path = require('node:path');

const parts = [
  'base', 'art', 'cat', 'frog', 'bird', 'scene', 'library', 'hellrift',
  'options', 'leap', 'hunter', 'maze', 'wares', 'shop', 'hero', 'links',
  'tavern', 'lute', 'music', 'game'
];
const html = parts.map(name =>
  fs.readFileSync(path.join(__dirname, 'src', name + '.txt'), 'utf8')
).join('\n');
const script = html.match(/<script>([\s\S]+)<\/script>/);
if (!script) throw new Error('Missing game script');
new Function(script[1]);
const output = path.join(__dirname, 'Boo Bonk.html');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(output, 'utf8') !== html) {
    throw new Error('Run node build.cjs to update Boo Bonk.html');
  }
} else {
  fs.writeFileSync(output, html);
}
