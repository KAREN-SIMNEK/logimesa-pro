# Historias de usuario - LogiMesa Pro

Cada historia se implementa en su propia rama (`feature/hu-0X-...`) y se integra a `main`
cuando cumple sus criterios de aceptación.

## HU-01 Calcular el total del pedido

**Como** mesero, **quiero** ver el subtotal, el impuesto al consumo y el total de cada pedido,
**para** cobrarle al cliente sin hacer cuentas a mano.

Criterios de aceptación:
- Cada pedido muestra subtotal, impoconsumo del 8 % y total.
- Los valores se muestran en pesos colombianos con separador de miles.

Rama: `feature/hu-01-totales` · Archivo: `js/totales.js`

## HU-02 Cambiar el estado del pedido

**Como** mesero, **quiero** cambiar el estado de un pedido (Pendiente, En preparación,
Entregado, Pagado), **para** que cocina y caja sepan en qué va cada mesa.

Criterios de aceptación:
- Todo pedido nuevo inicia en estado Pendiente.
- Un botón permite pasar al siguiente estado; en Pagado ya no aparece el botón.
- Cada estado tiene un color distinto.

Rama: `feature/hu-02-estados` · Archivo: `js/estados.js`

## HU-03 Buscar y filtrar pedidos

**Como** administrador, **quiero** filtrar los pedidos por número de mesa y por estado,
**para** encontrar rápido un pedido cuando hay muchos en la lista.

Criterios de aceptación:
- Se puede filtrar por mesa, por estado o por ambos a la vez.
- El contador indica cuántos pedidos se muestran del total.
- Un botón limpia los filtros.

Rama: `feature/hu-03-filtros` · Archivo: `js/filtros.js`

## HU-04 Guardar los pedidos en el navegador

**Como** administrador, **quiero** que los pedidos queden guardados aunque se recargue
o se cierre la página, **para** no perder la información del turno.

Criterios de aceptación:
- Los pedidos y sus estados se conservan al recargar la página.
- Si los datos guardados están dañados, la aplicación inicia vacía sin fallar.

Rama: `feature/hu-04-almacenamiento` · Archivo: `js/almacenamiento.js`

## HU-05 Resumen de ventas del día

**Como** cajero, **quiero** ver un resumen con lo vendido, la cantidad de pedidos y el
producto más vendido del día, **para** hacer el cierre de caja.

Criterios de aceptación:
- Lo vendido suma únicamente los pedidos en estado Pagado.
- El resumen se actualiza cada vez que cambia un pedido.

Rama: `feature/hu-05-resumen` · Archivo: `js/resumen.js`
