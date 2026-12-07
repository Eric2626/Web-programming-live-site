const fs = require('node:fs/promises');
const path = require('node:path');
const calculate = require('./calculator');

async function main() {
  const students = JSON.parse(await fs.readFile(path.join(__dirname, 'students.json'), 'utf8'));
  const results = calculate(students);
  await fs.writeFile(path.join(__dirname, 'grades.json'), JSON.stringify(results, null, 2) + '\n');
  console.table(results.map(({name, average, grade}) => ({name, average, grade})));
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
