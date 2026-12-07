const fs = require('node:fs/promises');
const path = require('node:path');

async function listFiles() {
  const entries = await fs.readdir('.', { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const stat = await fs.stat(path.join('.', entry.name));
    console.log(entry.name + ': ' + stat.size + ' bytes');
  }
}

listFiles().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
