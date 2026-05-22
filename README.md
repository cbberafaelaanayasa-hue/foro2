# La Bolivianita Luxury Jewelry MVP

MVP funcional para gestion y ventas de joyeria de lujo inspirado en la bolivianita, piedra preciosa nacional de Bolivia. La interfaz usa una estetica premium con amatista, dorado champagne, blanco calido y negro elegante.

## Funcionalidades

- Dashboard ejecutivo con KPIs, ventas recientes y stock limitado.
- Gestion CRUD de joyas con SKU unico, certificados, colecciones y stock.
- Gestion de colecciones con restriccion de eliminacion si estan en uso.
- Punto de venta premium con carrito, validacion de stock, IVA configurable y registro de venta.
- Historial de ventas con detalle.
- Inventario con ajustes manuales e historial de movimientos.
- Configuracion de marca, IVA, moneda y tema.
- Modo claro, oscuro y sistema con persistencia local.
- Datos iniciales realistas y persistencia en `localStorage`.

## Tecnologias

- React + Vite
- JavaScript moderno con JSX
- Material UI + Emotion
- MUI Icons
- React Router DOM
- Context + `useReducer`
- ESLint + Prettier

## Requisitos previos

- Node.js 20.19+ o 22.12+ compatible con Vite actual. En este entorno se uso Node.js 24.16.0.
- npm
- Git

## Instalacion

```bash
npm install
```

## Scripts disponibles

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
```

## Desarrollo

```bash
npm run dev
```

## Compilacion de produccion

```bash
npm run build
```

## Estructura del proyecto

```txt
src/
  app/              App, router y providers
  components/       Componentes reutilizables por dominio
  data/             Datos mock iniciales
  hooks/            Hooks de acceso a estado y localStorage
  pages/            Pantallas principales del MVP
  theme/            Tema premium MUI
  types/            Modelos JSDoc y constantes
  utils/            Moneda, fechas, stock, ventas e IDs
```

## Datos iniciales

Incluye colecciones como Amatista Imperial, Coleccion Andina, Oro y Luz, Esencia Boliviana, Alta Joyeria y Edicion Exclusiva. Los productos iniciales usan moneda BOB, certificados simulados, precios premium y stock limitado.

## localStorage

La aplicacion persiste joyas, colecciones, ventas, movimientos, carrito, configuracion y tema en `localStorage` bajo la clave `la-bolivianita-state`. Si no hay datos guardados, se cargan los datos de `seedData.js`.

## Limitaciones del MVP

- Sin backend.
- Sin autenticacion.
- Sin facturacion real.
- Sin pasarela de pago.
- Sin reportes avanzados.
- Sin exportacion PDF/Excel.
- Sin lector QR o codigo de barras.

## Proximos pasos sugeridos

- Backend y base de datos.
- Autenticacion, roles y auditoria.
- Reportes comerciales.
- Exportacion PDF/Excel.
- Integracion e-commerce.
- Pasarela de pagos y facturacion.
- Lectura QR/codigo de barras.
- Tests unitarios y E2E.
- Deploy de produccion.
