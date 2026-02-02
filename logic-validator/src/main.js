import { tokenize } from "./logic/tokenizer.js";
import { parse } from "./logic/parser.js";
import { generateTruthTable } from "./logic/truthTable.js";
import { classify } from "./logic/classify.js";

const input = document.getElementById("expression");
const button = document.getElementById("run");
const table = document.getElementById("truth-table");
const classification = document.getElementById("classification");
const error = document.getElementById("error");

button.addEventListener("click", () => {
  error.textContent = "";
  table.innerHTML = "";
  classification.textContent = "";

  try {
    const tokens = tokenize(input.value);
    const ast = parse(tokens);
    const truthTable = generateTruthTable(ast);
    const result = classify(truthTable);

    classification.textContent = `Classificação: ${result}`;
    renderTable(truthTable);
  } catch (e) {
    error.textContent = e.message;
  }
});

function renderTable(rows) {
  if (rows.length === 0) return;

  const headers = Object.keys(rows[0]);

  table.innerHTML = `
    <tr>
      ${headers.map(h => `<th>${h}</th>`).join("")}
    </tr>
    ${rows.map(row => `
      <tr>
        ${headers.map(h => `<td>${row[h] ? "V" : "F"}</td>`).join("")}
      </tr>
    `).join("")}
  `;
}
