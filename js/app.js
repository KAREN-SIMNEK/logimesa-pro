/*
 * LogiMesa Pro - Gestión de pedidos para restaurantes
 * Módulo principal: registro y listado de pedidos.
 * Las historias de usuario se agregan como módulos en la carpeta js/
 * y se conectan por medio de los "hooks" definidos en LM.hooks.
 */
const LM = {
  MENU: [
    { id: "p01", nombre: "Bandeja paisa", precio: 32000 },
    { id: "p02", nombre: "Ajiaco santafereño", precio: 28000 },
    { id: "p03", nombre: "Sobrebarriga en salsa", precio: 30000 },
    { id: "p04", nombre: "Arepa con queso", precio: 9000 },
    { id: "p05", nombre: "Empanadas (3 und.)", precio: 8000 },
    { id: "p06", nombre: "Limonada de coco", precio: 9500 },
    { id: "p07", nombre: "Jugo natural", precio: 7000 },
    { id: "p08", nombre: "Tinto", precio: 3000 },
  ],
  MESAS: 12,
  pedidos: [],
  siguienteId: 1,
  hooks: {
    inicio: [],        // fn()                    al cargar la página
    nuevoPedido: [],   // fn(pedido)              antes de guardar un pedido nuevo
    tarjeta: [],       // fn(pedido, elemento)    para agregar información a cada tarjeta
    filtrar: [],       // fn(pedido) => boolean   para ocultar pedidos de la lista
    cambio: [],        // fn()                    después de cada cambio en los pedidos
  },

  producto(id) {
    return this.MENU.find((p) => p.id === id);
  },

  formatoCOP(valor) {
    return "$" + Math.round(valor).toLocaleString("es-CO");
  },

  registrarPedido(mesa, items) {
    const pedido = {
      id: this.siguienteId++,
      mesa,
      items,
      creado: new Date().toISOString(),
    };
    this.hooks.nuevoPedido.forEach((fn) => fn(pedido));
    this.pedidos.unshift(pedido);
    this.notificarCambio();
    return pedido;
  },

  eliminarPedido(id) {
    this.pedidos = this.pedidos.filter((p) => p.id !== id);
    this.notificarCambio();
  },

  notificarCambio() {
    this.render();
    this.hooks.cambio.forEach((fn) => fn());
  },

  // ---------- interfaz ----------
  construirFormulario() {
    const selMesa = document.getElementById("mesa");
    for (let i = 1; i <= this.MESAS; i++) {
      selMesa.insertAdjacentHTML("beforeend", `<option value="${i}">Mesa ${i}</option>`);
    }
    const cont = document.getElementById("productos");
    this.MENU.forEach((p) => {
      cont.insertAdjacentHTML(
        "beforeend",
        `<label class="producto">
           <span class="producto-nombre">${p.nombre}<small>${this.formatoCOP(p.precio)}</small></span>
           <input type="number" min="0" max="20" value="0" data-id="${p.id}" aria-label="Cantidad de ${p.nombre}">
         </label>`
      );
    });
    document.getElementById("form-pedido").addEventListener("submit", (e) => {
      e.preventDefault();
      const items = [...cont.querySelectorAll("input")]
        .map((inp) => ({ id: inp.dataset.id, cant: parseInt(inp.value, 10) || 0 }))
        .filter((it) => it.cant > 0);
      const aviso = document.getElementById("aviso");
      if (items.length === 0) {
        aviso.textContent = "Agrega al menos un producto al pedido.";
        aviso.className = "aviso error";
        return;
      }
      const pedido = this.registrarPedido(parseInt(selMesa.value, 10), items);
      aviso.textContent = `Pedido #${pedido.id} registrado para la mesa ${pedido.mesa}.`;
      aviso.className = "aviso ok";
      cont.querySelectorAll("input").forEach((inp) => (inp.value = 0));
    });
  },

  render() {
    const lista = document.getElementById("lista-pedidos");
    const visibles = this.pedidos.filter((p) => this.hooks.filtrar.every((fn) => fn(p)));
    document.getElementById("contador").textContent =
      `${visibles.length} de ${this.pedidos.length} pedido(s)`;
    lista.innerHTML = "";
    if (visibles.length === 0) {
      lista.innerHTML = `<p class="vacio">No hay pedidos para mostrar.</p>`;
      return;
    }
    visibles.forEach((p) => {
      const el = document.createElement("article");
      el.className = "pedido";
      el.dataset.id = p.id;
      const hora = new Date(p.creado).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
      el.innerHTML = `
        <header class="pedido-cab">
          <h3>Pedido #${p.id} · Mesa ${p.mesa}</h3>
          <span class="hora">${hora}</span>
        </header>
        <ul class="pedido-items">
          ${p.items
            .map((it) => {
              const prod = this.producto(it.id);
              return `<li><span>${it.cant} × ${prod.nombre}</span><span>${this.formatoCOP(prod.precio * it.cant)}</span></li>`;
            })
            .join("")}
        </ul>
        <div class="pedido-extra"></div>
        <div class="pedido-acciones">
          <button type="button" class="btn-sec" data-accion="eliminar">Eliminar</button>
        </div>`;
      el.querySelector('[data-accion="eliminar"]').addEventListener("click", () => this.eliminarPedido(p.id));
      this.hooks.tarjeta.forEach((fn) => fn(p, el));
      lista.appendChild(el);
    });
  },

  iniciar() {
    this.construirFormulario();
    this.hooks.inicio.forEach((fn) => fn());
    this.render();
  },
};

document.addEventListener("DOMContentLoaded", () => LM.iniciar());
