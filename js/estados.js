/*
 * HU-02 Cambiar el estado del pedido
 * Flujo: Pendiente -> En preparación -> Entregado -> Pagado
 */
LM.ESTADOS = ["Pendiente", "En preparación", "Entregado", "Pagado"];

LM.hooks.nuevoPedido.push((pedido) => {
  pedido.estado = LM.ESTADOS[0];
});

LM.avanzarEstado = function (id) {
  const pedido = LM.pedidos.find((p) => p.id === id);
  const pos = LM.ESTADOS.indexOf(pedido.estado);
  if (pos < LM.ESTADOS.length - 1) {
    pedido.estado = LM.ESTADOS[pos + 1];
    LM.notificarCambio();
  }
};

LM.hooks.tarjeta.push((pedido, el) => {
  const clase = "estado-" + LM.ESTADOS.indexOf(pedido.estado);
  el.querySelector(".pedido-cab").insertAdjacentHTML(
    "afterend",
    `<span class="estado ${clase}">${pedido.estado}</span>`
  );
  const pos = LM.ESTADOS.indexOf(pedido.estado);
  if (pos < LM.ESTADOS.length - 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-pri btn-estado";
    btn.textContent = "Pasar a: " + LM.ESTADOS[pos + 1];
    btn.addEventListener("click", () => LM.avanzarEstado(pedido.id));
    el.querySelector(".pedido-acciones").prepend(btn);
  }
});
