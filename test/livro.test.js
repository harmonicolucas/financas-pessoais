require("../src/dominio/dinheiro.js");
require("../src/dominio/movimento.js");
var lib = require("../src/dominio/livro.js");

function assert(cond, message) {
  if (!cond) {
    console.error("FAIL", message);
    process.exitCode = 1;
  }
}

var book = lib.createBook();
assert(lib.addMov(book, { tipo: "receita", valor: 15000, categoria: "Salario", data: "2025-03-01" }).ok, "in");
assert(lib.addMov(book, { tipo: "despesa", valor: 2500, categoria: "Renda", data: "2025-03-02" }).ok, "out");
assert(lib.addMov(book, { tipo: "despesa", valor: -5, categoria: "Renda", data: "2025-03-03" }).ok === false, "negative");
assert(lib.saldo(book) === 12500, "balance " + lib.saldo(book));
assert(lib.doMes(book, "2025-03").length === 2, "month");
assert(lib.doMes(book, "2025-04").length === 0, "other month");
assert(globalThis.meticais(-12500) === "-12 500,00 MT", "money");
var resumo = lib.resumoMes(book, "2025-03");
assert(resumo.receita === 15000 && resumo.despesa === 2500 && resumo.saldo === 12500, "resumo");

if (!process.exitCode) console.log("financas ok");
