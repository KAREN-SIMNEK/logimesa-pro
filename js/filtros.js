/*
 * HU-03 Buscar y filtrar pedidos
 * Permite filtrar la lista por número de mesa y por estado.
 */
LM.filtro = { mesa: "", estado: "" };

LM.hooks.inicio.push(() => {
  const opcionesEstado = (LM.ESTADOS || [])
    .map((e) => `<option value="${e}">${e}</option>`)
    .join("");
  document.getElementById("herramientas").insertAdjacentHTML(
    "beforeend",
    `<div class="filtros card">
       <label>Mesa
         <input type="number" id="filtro-mesa" min="1" max="${LM.MESAS}" placeholder="Todas">
       </label>
       <label>Estado
         <select id="filtro-estado"><option value="">Todos</option>${opcionesEstado}</select>
       </label>
       <button type="button" class="btn-sec" id="limpiar-filtros">Limpiar filtros</button>
     </div>`
  );
  const mesa = document.getElementById("filtro-mesa");
  const estado = document.getElementById("filtro-estado");
  mesa.addEventListener("input", () => { LM.filtro.mesa = mesa.value; LM.render(); });
  estado.addEventListener("change", () => { LM.filtro.estado = estado.value; LM.render(); });
  document.getElementById("limpiar-filtros").addEventListener("click", () => {
    mesa.value = ""; estado.value = "";
    LM.filtro = { mesa: "", estado: "" };
    LM.render();
  });
});

LM.hooks.filtrar.push((p) => {
  if (LM.filtro.mesa && p.mesa !== parseInt(LM.filtro.mesa, 10)) return false;
  if (LM.filtro.estado && p.estado !== LM.filtro.estado) return false;
  return true;
});
