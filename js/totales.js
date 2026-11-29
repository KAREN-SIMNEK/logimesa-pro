/*
 * HU-01 Calcular el total del pedido
 * Calcula subtotal, impuesto al consumo (8 %) y total de cada pedido.
 */
LM.IMPOCONSUMO = 0.08;

LM.calcularTotales = function (pedido) {
  const subtotal = pedido.items.reduce((suma, it) => suma + LM.producto(it.id).precio * it.cant, 0);
  const impuesto = Math.round(subtotal * LM.IMPOCONSUMO);
  return { subtotal, impuesto, total: subtotal + impuesto };
};

LM.hooks.tarjeta.push((pedido, el) => {
  const t = LM.calcularTotales(pedido);
  el.querySelector(".pedido-extra").insertAdjacentHTML(
    "beforeend",
    `<dl class="totales">
       <dt>Subtotal</dt><dd>${LM.formatoCOP(t.subtotal)}</dd>
       <dt>Impoconsumo (8 %)</dt><dd>${LM.formatoCOP(t.impuesto)}</dd>
       <dt class="total">Total</dt><dd class="total">${LM.formatoCOP(t.total)}</dd>
     </dl>`
  );
});
