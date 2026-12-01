var KEY = "financas-pessoais";
var stored = [];
try {
  stored = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch (error) {
  stored = [];
}
var book = createBook(stored);
var message = document.getElementById("message");

function persist() {
  localStorage.setItem(KEY, JSON.stringify(book.movs));
}

function render() {
  var ym = document.getElementById("mes").value;
  document.getElementById("saldo").textContent = "Saldo: " + meticais(saldo(book));
  var resumo = ym ? resumoMes(book, ym) : null;
  document.getElementById("mes-resumo").textContent = resumo
    ? "No mes: " + meticais(resumo.receita) + " de receita e " + meticais(resumo.despesa) + " de despesa."
    : "";
  var lista = document.getElementById("lista");
  lista.textContent = "";
  var linhas = ym ? doMes(book, ym) : book.movs.slice();
  if (linhas.length === 0) {
    var vazio = document.createElement("li");
    vazio.textContent = "Sem movimentos neste periodo.";
    lista.appendChild(vazio);
    return;
  }
  linhas.slice().reverse().forEach(function (mov) {
    var item = document.createElement("li");
    var sinal = mov.tipo === "receita" ? "+" : "-";
    item.textContent = mov.data + " · " + mov.categoria + " · " + sinal + meticais(mov.valor);
    if (mov.nota) item.textContent += " · " + mov.nota;
    lista.appendChild(item);
  });
}

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  var data = new FormData(event.target);
  var result = addMov(book, {
    tipo: data.get("tipo"),
    valor: data.get("valor"),
    categoria: data.get("categoria"),
    data: data.get("data"),
    nota: data.get("nota")
  });
  message.textContent = result.ok ? "Movimento registado." : result.error;
  if (result.ok) {
    persist();
    event.target.reset();
  }
  render();
});

var now = new Date();
document.getElementById("mes").value = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
document.getElementById("mes").addEventListener("input", render);
render();
