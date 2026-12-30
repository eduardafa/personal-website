function typosBetween(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i && j ? 0 : i + j)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const replaced = rows[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1);
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? rows[i - 2]![j - 2]! + 1 : Infinity;
      rows[i]![j] = Math.min(rows[i - 1]![j]! + 1, rows[i]![j - 1]! + 1, replaced, swapped);
    }
  }
  return rows[a.length]![b.length]!;
}

export function closest(word: string, known: string[]) {
  const allowedTypos = Math.floor(word.length / 3);
  const ranked = known.map((name) => ({ name, typos: typosBetween(word, name) })).sort((a, b) => a.typos - b.typos);
  return ranked[0] && ranked[0].typos <= allowedTypos ? ranked[0].name : undefined;
}
