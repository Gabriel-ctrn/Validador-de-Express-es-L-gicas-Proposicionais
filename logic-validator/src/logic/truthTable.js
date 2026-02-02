import { evaluate } from "./evaluator.js";

export function generateTruthTable(ast) {
  const vars = [...new Set(getVars(ast))];
  const rows = [];

  for (let i = 0; i < 2 ** vars.length; i++) {
    const values = {};
    vars.forEach((v, j) => {
      values[v] = Boolean((i >> (vars.length - j - 1)) & 1);
    });

    rows.push({ ...values, result: evaluate(ast, values) });
  }

  return rows;
}

function getVars(ast, vars = []) {
  if (ast.type === "var") vars.push(ast.name);
  if (ast.left) getVars(ast.left, vars);
  if (ast.right) getVars(ast.right, vars);
  if (ast.value) getVars(ast.value, vars);
  return vars;
}
