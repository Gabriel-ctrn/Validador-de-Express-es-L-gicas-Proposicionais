export function evaluate(ast, values) {
  if (ast.type === "var") return values[ast.name];
  if (ast.type === "not") return !evaluate(ast.value, values);

  const l = evaluate(ast.left, values);
  const r = evaluate(ast.right, values);

  switch (ast.op) {
    case "∧": return l && r;
    case "∨": return l || r;
    case "→": return !l || r;
    case "↔": return l === r;
  }
}
