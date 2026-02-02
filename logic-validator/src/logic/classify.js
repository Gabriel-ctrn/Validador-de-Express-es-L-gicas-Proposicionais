export function classify(table) {
  const results = table.map(r => r.result);

  if (results.every(Boolean)) return "Tautologia";
  if (results.every(r => !r)) return "Contradição";
  return "Contingência";
}
