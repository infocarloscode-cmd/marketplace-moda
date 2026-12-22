# Marketplace de moda con delivery (Anzoátegui)

Marketplace de ropa de calidad: tiendas y marcas de **Lechería, Barcelona y Puerto La Cruz**, con entrega a domicilio el mismo día. Solo marcas nacionales y mercancía original.

> El nombre comercial está por definir. Para cambiarlo hay que editar `src/config/marca.js`, `index.html` y `public/manifest.webmanifest`.

## Qué incluye

| Para el cliente | Para la tienda | Para la operación |
|---|---|---|
| Catálogo con filtros por estilo y ocasión | **Pedidos en vivo**: suena al entrar uno; Aceptar → Listo para recoger | `/admin`: pedidos en vivo, prendas por aprobar y tiendas nuevas |
| Seguimiento que se actualiza solo | Perfil de marca: portada, logo, historia e Instagram | Cuánto se le paga a cada tienda por pedido |
| Tallas con stock real; las agotadas salen tachadas | Inventario por talla desde el teléfono en `/dashboard` | Estados: pendiente → confirmado → en camino → entregado |
| Checkout con tarifa por zona y tasa Bs/$ | Publicar prendas con foto desde el teléfono y unidades por talla | Cancelar un pedido devuelve el stock |
| Código de pedido para seguirlo en `/pedido` | Reseñas verificadas de sus clientes | Mensajes de WhatsApp listos para enviar |
| Reseñas solo de compras verificadas | Página de captación en `/vender` | Textos legales en borrador en `/legal/*` |

La web es **instalable (PWA)**: desde el teléfono se agrega con «Agregar a pantalla de inicio».

## Correr en local

```bash
npm install
npm run dev
```

Sin configuración, la app arranca en **modo demostración**: usa tiendas y prendas de ejemplo guardadas en el navegador. Mientras está en ese modo se ve un aviso amarillo con el botón «Reiniciar demo».

## Conectar la base de datos (Supabase)

1. Crea un proyecto en [supabase.com](https://supabase.com) (plan gratuito).
2. Abre el **SQL Editor**, pega [`supabase/esquema.sql`](supabase/esquema.sql) y ejecútalo.
3. Copia `.env.example` como `.env.local` y completa estos valores:
   - `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`: están en Project Settings → API.
   - `VITE_WHATSAPP_PEDIDOS`: el número que recibe los pedidos, solo dígitos (ej. `584120000000`).
4. Reinicia `npm run dev`. El aviso de demostración desaparece.

### Cuentas de tiendas y administradores
Se entra a `/dashboard` y `/admin` con un **enlace al correo**, sin contraseñas. Nadie puede registrarse solo:
1. En Supabase, **Authentication → Users → Add user → Send invitation** con el correo de la persona.
2. En **Authentication → URL Configuration**, pon el dominio en *Site URL* y agrega `https://TU-DOMINIO/*` en *Redirect URLs*.
3. Dale permisos desde el SQL Editor. Los ejemplos están al final de [`supabase/esquema.sql`](supabase/esquema.sql):
   - fila en `admins` para un administrador;
   - fila en `store_members` para el dueño de una tienda.

Cada tienda solo ve su panel. Las prendas que publica quedan **esperando aprobación** hasta que un administrador las revise en `/admin`.

### Seguridad del esquema
- El público solo **lee** tiendas activas, prendas aprobadas y reseñas.
- Los pedidos se crean con la función `crear_pedido()`. El **precio y el stock se calculan en el servidor**, y la fila de la talla se bloquea para no vender dos veces la última unidad.
- Las reseñas se crean con `crear_resena()`. Exige código de pedido y teléfono, que el pedido esté entregado y que no exista ya una reseña de ese pedido para esa tienda.
- El cliente consulta su pedido con `buscar_pedido()`. Solo ve el estado y las prendas, nunca la dirección.
- Cada tienda edita solo su catálogo. No puede aprobar sus prendas ni marcarse como verificada.
- El contacto privado de las tiendas está en una tabla aparte, `store_private`.
- Fotos: bucket público `fotos` (máx. 2 MB). Cada tienda solo puede subir a su carpeta `fotos/<id>/`. El panel comprime las fotos del teléfono a unos 150 KB antes de subirlas.

## Pedidos en vivo (estilo DoorDash)
1. El cliente compra. A la tienda le **suena el panel**, vibra el teléfono y llega una notificación; al admin también.
2. La tienda toca **Aceptar** (o «No la tengo»). Cuando todas las tiendas del pedido aceptan, pasa solo a *confirmado*.
3. La tienda empaqueta y toca **Listo para recoger**. El admin pide el motorizado (Ridery, Yummy…).
4. El admin marca *en camino* → *entregado*. La página del cliente se actualiza sola.

**Ganancia:** la app vende al precio de la tienda y la tienda recibe `precio × (1 − commission)`. Durante el período gratis (`stores.free_until`) recibe el 100 %. Lo que se le paga queda guardado en cada línea (`order_items.store_payout`).

**Próxima fase (necesita cuentas):**
- Notificaciones push con la app cerrada (Edge Function de Supabase + Web Push). El service worker ya está preparado.
- WhatsApp automático a tienda y cliente con la API de WhatsApp Business (requiere cuenta de Meta Business verificada).

## Publicar

El proyecto está pensado para **Cloudflare Pages** (gratis):
- Comando de build: `npm run build`.
- Carpeta de salida: `dist`.
- `public/_redirects` hace que las rutas de React funcionen al recargar la página.
- Las variables `VITE_*` se configuran en el panel de Cloudflare.

## Estructura

```
src/
  config/marca.js        Nombre, zonas, tarifas de delivery y comisión
  lib/datos.js           Única capa de datos (Supabase o modo demo)
  lib/supabase.js        Cliente de Supabase
  context/               Catálogo, carrito y sesión
  pages/                 Inicio, perfil de tienda, carrito, checkout, seguimiento, panel, admin y legales
  components/            Tarjetas, modal de prenda, reseñas, navegación y acceso a paneles
supabase/esquema.sql     Tablas, seguridad (RLS) y funciones
public/                  Manifest, service worker e íconos de la PWA
```

## Pendiente
- Revisión legal de los textos de `/legal/*`.

Stack: React 19, Vite, Tailwind CSS 4, React Router 7 y Supabase.
