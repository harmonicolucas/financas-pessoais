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
  var checked = globalThis.validarMovimento(mov);
  if (!checked.ok) return checked;
  book.movs.push(checked.movimento);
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

function resumoMes(book, ym) {
  var linhas = doMes(book, ym);
  var receita = 0;
  var despesa = 0;
  for (var i = 0; i < linhas.length; i++) {
    if (linhas[i].tipo === "receita") receita += linhas[i].valor;
    else despesa += linhas[i].valor;
  }
  return {
    mes: ym,
    receita: Math.round(receita * 100) / 100,
    despesa: Math.round(despesa * 100) / 100,
    saldo: Math.round((receita - despesa) * 100) / 100,
    movimentos: linhas.length
  };
}

globalThis.createBook = createBook;
globalThis.addMov = addMov;
globalThis.saldo = saldo;
globalThis.doMes = doMes;
globalThis.porCategoria = porCategoria;
globalThis.resumoMes = resumoMes;

if (typeof module !== "undefined") {
  module.exports = {
    createBook: createBook,
    addMov: addMov,
    saldo: saldo,
    doMes: doMes,
    porCategoria: porCategoria,
    resumoMes: resumoMes
  };
}
