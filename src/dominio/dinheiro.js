function meticais(value) {
  var negative = value < 0;
  var fixed = (Math.round(Math.abs(value) * 100) / 100).toFixed(2);
  var parts = fixed.split(".");
  var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (negative ? "-" : "") + whole + "," + parts[1] + " MT";
}

globalThis.meticais = meticais;
if (typeof module !== "undefined") module.exports = { meticais: meticais };
