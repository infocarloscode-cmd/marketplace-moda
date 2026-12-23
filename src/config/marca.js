// src/config/marca.js
//
// Toda la identidad de la plataforma vive aquí. El nombre todavía no está
// decidido: cuando se elija, se cambia SOLO en este archivo (y en
// public/manifest.webmanifest + index.html, que no pueden leer JS).

export const MARCA = {
    nombre: 'Percha',                  // decidido el 23 dic 2026
    eslogan: 'La moda de tu zona, en tu puerta hoy',
    descripcion:
        'Ropa de calidad de tiendas y marcas de Lechería, Barcelona y Puerto La Cruz, con delivery el mismo día. Solo marcas nacionales y mercancía original.',
    emoji: '🛍️',
    // Número que recibe los pedidos por WhatsApp (solo dígitos, con código de país).
    // Se lee de .env.local para no publicarlo en el repo.
    whatsappPedidos: import.meta.env.VITE_WHATSAPP_PEDIDOS || '',
};

// Zonas de entrega con su tarifa de delivery (USD) y tiempo estimado.
// Ajustar cuando se definan los costos reales de los motorizados.
export const ZONAS = [
    { id: 'lecheria', nombre: 'Lechería', tarifa: 2, tiempo: '30-60 min' },
    { id: 'barcelona', nombre: 'Barcelona', tarifa: 3, tiempo: '45-90 min' },
    { id: 'plc', nombre: 'Puerto La Cruz', tarifa: 3, tiempo: '45-90 min' },
    // Cualquier otro lugar de Venezuela: el envío (encomienda o delivery) se coordina con la tienda
    { id: 'nacional', nombre: 'Otra ciudad', tarifa: 0, tiempo: 'Envío nacional', aCoordinar: true },
];

// Ganancia del marketplace (decidido el 22 dic 2026):
//  - La app vende al precio de la tienda; la tienda recibe un poco menos
//    (precio × (1 − porcentaje)). Se firma en el acuerdo con cada tienda,
//    con paridad de precios: no vender más barato en el local que en la app.
//  - Durante los primeros meses no se cobra nada (campaña de lanzamiento).
//  - El cliente paga solo el delivery de su zona.
// El valor real de cada tienda vive en la base (stores.commission y free_until).
export const COMISION = {
    porcentaje: 0.12,          // margen por defecto al terminar el período gratis
    mesesGratis: 3,
    gratisParaFundadoras: true,
};

/** Texto del costo de envío de una zona en listas: el precio real depende de la distancia. */
export function textoEnvio(zona) {
    return zona.aCoordinar ? 'envío a coordinar' : 'envío según distancia';
}

// Envío por distancia (decidido el 22 dic 2026: el precio es por distancia sí o sí).
// Tarifas PROVISIONALES tomadas de referencias públicas de Yummy Motorizado;
// ajustarlas con las cotizaciones reales (Yummy negocios, Ridery, motorizados).
// La misma tabla está en supabase/esquema.sql (tarifa_express / envio_pedido).
export const ENVIO = {
    express: {
        // [hasta km por calle, precio en USD]
        tramos: [[5, 3.5], [10, 4.5], [15, 5.5], [20, 6.5]],
        porKmExtra: 0.35,      // después del último tramo
        nombre: 'Express',
        detalle: 'Motorizado directo, llega hoy',
    },
    programada: {
        precio: 3,             // ruta fija del día que junta varios pedidos
        nombre: 'Programada',
        detalle: 'Ruta del día, más barata',
        entrega: 'Llega hoy en la tarde o mañana en la mañana (ruta del día)',
    },
    // Envío gratis desde este subtotal (USD). Apagado (null) durante los meses
    // sin comisión: se activa cuando la comisión pueda pagarlo.
    envioGratisDesde: null,
};
