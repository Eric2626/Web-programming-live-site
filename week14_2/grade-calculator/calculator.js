(function(root) {
  function calculate(students) {
    if (!Array.isArray(students)) throw Error('Invalid student data.');
    return students.map(({name, scores}) => {
      if (typeof name !== 'string' || !name.trim() || !Array.isArray(scores) || scores.length !== 3 || scores.some(n => typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 100)) {
        throw Error('Enter a name and three scores from 0 to 100.');
      }
      const average = scores.reduce((sum, n) => sum + n, 0) / scores.length;
      const grade = average >= 90 ? 'A' : average >= 80 ? 'B' : average >= 70 ? 'C' : average >= 60 ? 'D' : 'F';
      return { name: name.trim(), scores, average: Number(average.toFixed(2)), grade };
    });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = calculate;
  else root.calculateGrades = calculate;
})(typeof globalThis !== 'undefined' ? globalThis : this);
