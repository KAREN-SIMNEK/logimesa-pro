# LogiMesa Pro

Aplicación web para registrar y gestionar los pedidos de un restaurante. Es el producto
del escenario planteado en la Actividad 2 del curso Mantenimiento de Software
(Corporación Universitaria Iberoamericana) y se usa en la Actividad 4 para practicar
el control de versiones con Git y GitHub.

## Cómo ejecutarla

No necesita instalación ni servidor: basta con abrir `index.html` en el navegador.

## Estructura

```
index.html          Página principal
css/styles.css      Estilos
js/app.js           Módulo principal (registro y listado de pedidos)
js/*.js             Un módulo por cada historia de usuario
docs/               Historias de usuario
```

## Historias de usuario

El detalle de cada historia está en [docs/historias-de-usuario.md](docs/historias-de-usuario.md).

- [x] **HU-01** Calcular el total del pedido
- [x] **HU-02** Cambiar el estado del pedido
- [x] **HU-03** Buscar y filtrar pedidos
- [x] **HU-04** Guardar los pedidos en el navegador
- [x] **HU-05** Resumen de ventas del día
