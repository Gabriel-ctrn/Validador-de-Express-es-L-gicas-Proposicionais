export function parse(tokens) {
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume(expected) {
    if (tokens[pos] === expected) pos++;
    else throw new Error(`Esperado '${expected}'`);
  }

  function expression() {
    let node = term();
    while (peek() === "→" || peek() === "↔") {
      const op = peek();
      consume(op);
      node = { type: "binary", op, left: node, right: term() };
    }
    return node;
  }

  function term() {
    let node = factor();
    while (peek() === "∧" || peek() === "∨") {
      const op = peek();
      consume(op);
      node = { type: "binary", op, left: node, right: factor() };
    }
    return node;
  }

  function factor() {
    if (peek() === "¬") {
      consume("¬");
      return { type: "not", value: factor() };
    }

    if (peek() === "(") {
      consume("(");
      const node = expression();
      consume(")");
      return node;
    }

    const v = peek();
    if (/^[A-Za-z]$/.test(v)) {
      consume(v);
      return { type: "var", name: v };
    }

    throw new Error("Token inválido");
  }

  const ast = expression();
  if (pos < tokens.length) throw new Error("Expressão mal formada");
  return ast;
}
