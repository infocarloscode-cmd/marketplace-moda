// src/config/marca.js
//
// Toda la identidad de la plataforma vive aquí. El nombre todavía no está
// decidido: cuando se elija, se cambia SOLO en este archivo (y en
// public/manifest.webmanifest + index.html, que no pueden leer JS).

export const MARCA = {
    nombre: 'Marketplace',              // ← nombre provisional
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

/** Texto del costo de envío de una zona: "$2.00" o "A coordinar". */
export function textoEnvio(zona) {
    return zona.aCoordinar ? 'A coordinar' : `$${zona.tarifa.toFixed(2)}`;
}
