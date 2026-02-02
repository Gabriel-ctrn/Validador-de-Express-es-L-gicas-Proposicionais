export function tokenize(input) {
  const regex = /\s*([A-Za-z]|¬|∧|∨|→|↔|\(|\))\s*/g;
  const tokens = [];
  let match;

  while ((match = regex.exec(input)) !== null) {
    tokens.push(match[1]);
  }

  return tokens;
}
