/*
 * HU-04 Guardar los pedidos en el navegador
 * Usa localStorage para que los pedidos no se pierdan al recargar la página.
 */
LM.CLAVE_ALMACEN = "logimesa-pedidos";

LM.hooks.inicio.push(() => {
  try {
    const datos = JSON.parse(localStorage.getItem(LM.CLAVE_ALMACEN));
    if (datos && Array.isArray(datos.pedidos)) {
      LM.pedidos = datos.pedidos;
      LM.siguienteId = datos.siguienteId || LM.pedidos.length + 1;
    }
  } catch (e) {
    console.warn("No fue posible leer los pedidos guardados", e);
  }
});

LM.hooks.cambio.push(() => {
  try {
    localStorage.setItem(
      LM.CLAVE_ALMACEN,
      JSON.stringify({ pedidos: LM.pedidos, siguienteId: LM.siguienteId })
    );
  } catch (e) {
    console.warn("No fue posible guardar los pedidos", e);
  }
});
