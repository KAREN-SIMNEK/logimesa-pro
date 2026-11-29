/*
 * HU-05 Resumen de ventas del día
 * Muestra lo vendido (pedidos pagados), el número de pedidos y el producto más vendido.
 */
LM.resumenDelDia = function () {
  const hoy = new Date().toDateString();
  const delDia = LM.pedidos.filter((p) => new Date(p.creado).toDateString() === hoy);
  const pagados = delDia.filter((p) => !LM.ESTADOS || p.estado === "Pagado");
  const totalDe = (p) =>
    LM.calcularTotales ? LM.calcularTotales(p).total
      : p.items.reduce((s, it) => s + LM.producto(it.id).precio * it.cant, 0);
  const vendido = pagados.reduce((s, p) => s + totalDe(p), 0);
  const conteo = {};
  delDia.forEach((p) => p.items.forEach((it) => (conteo[it.id] = (conteo[it.id] || 0) + it.cant)));
  const top = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0];
  return {
    pedidos: delDia.length,
    pagados: pagados.length,
    vendido,
    masVendido: top ? `${LM.producto(top[0]).nombre} (${top[1]})` : "—",
  };
};

LM.pintarResumen = function () {
  const r = LM.resumenDelDia();
  document.getElementById("resumen").innerHTML = `
    <h2>Resumen del día</h2>
    <div class="indicadores">
      <div><span>Vendido (pagados)</span><strong>${LM.formatoCOP(r.vendido)}</strong></div>
      <div><span>Pedidos del día</span><strong>${r.pedidos}</strong></div>
      <div><span>Pedidos pagados</span><strong>${r.pagados}</strong></div>
      <div><span>Más vendido</span><strong>${r.masVendido}</strong></div>
    </div>`;
};

LM.hooks.inicio.push(() => {
  document.getElementById("herramientas").insertAdjacentHTML(
    "afterbegin",
    `<section id="resumen" class="card"></section>`
  );
});
LM.hooks.inicio.push(() => LM.pintarResumen());
LM.hooks.cambio.push(() => LM.pintarResumen());
