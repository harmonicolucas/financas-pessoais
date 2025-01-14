function createBook(movimentos) {
  return {
    movs: (movimentos || []).map(function (mov) {
      return {
        tipo: mov.tipo,
        valor: mov.valor,
        categoria: mov.categoria,
        data: mov.data,
        nota: mov.nota || ""
      };
    })
  };
}

function addMov(book, mov) {
  if (mov.tipo !== "receita" && mov.tipo !== "despesa") {
    return { ok: false, error: "Tipo invalido." };
  }
  if (!(Number(mov.valor) > 0)) return { ok: false, error: "O valor tem de ser positivo." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(mov.data || "")) return { ok: false, error: "Data invalida." };
  if (!String(mov.categoria || "").trim()) return { ok: false, error: "Falta a categoria." };
  book.movs.push({
    tipo: mov.tipo,
    valor: Math.round(Number(mov.valor) * 100) / 100,
    categoria: String(mov.categoria).trim(),
    data: mov.data,
    nota: String(mov.nota || "").trim()
  });
  return { ok: true };
}

function saldo(book) {
  var total = 0;
  for (var i = 0; i < book.movs.length; i++) {
    var mov = book.movs[i];
    total += mov.tipo === "receita" ? mov.valor : -mov.valor;
  }
  return Math.round(total * 100) / 100;
}

function doMes(book, ym) {
  var found = [];
  for (var i = 0; i < book.movs.length; i++) {
    if (book.movs[i].data.slice(0, 7) === ym) found.push(book.movs[i]);
  }
  return found;
}

function porCategoria(book) {
  var mapa = {};
  for (var i = 0; i < book.movs.length; i++) {
    var mov = book.movs[i];
    if (!mapa[mov.categoria]) mapa[mov.categoria] = { receita: 0, despesa: 0 };
    mapa[mov.categoria][mov.tipo] += mov.valor;
  }
  return mapa;
}

function meticais(value) {
  var negative = value < 0;
  var fixed = (Math.round(Math.abs(value) * 100) / 100).toFixed(2);
  var parts = fixed.split(".");
  var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (negative ? "-" : "") + whole + "," + parts[1] + " MT";
}

if (typeof module !== "undefined") {
  module.exports = {
    createBook: createBook,
    addMov: addMov,
    saldo: saldo,
    doMes: doMes,
    porCategoria: porCategoria,
    meticais: meticais
  };
}
