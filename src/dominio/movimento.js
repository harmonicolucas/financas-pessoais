function validarMovimento(mov) {
  if (mov.tipo !== "receita" && mov.tipo !== "despesa") {
    return { ok: false, error: "Tipo invalido." };
  }
  if (!(Number(mov.valor) > 0)) return { ok: false, error: "O valor tem de ser positivo." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(mov.data || "")) return { ok: false, error: "Data invalida." };
  if (!String(mov.categoria || "").trim()) return { ok: false, error: "Falta a categoria." };
  return {
    ok: true,
    movimento: {
      tipo: mov.tipo,
      valor: Math.round(Number(mov.valor) * 100) / 100,
      categoria: String(mov.categoria).trim(),
      data: mov.data,
      nota: String(mov.nota || "").trim()
    }
  };
}

globalThis.validarMovimento = validarMovimento;
if (typeof module !== "undefined") module.exports = { validarMovimento: validarMovimento };
