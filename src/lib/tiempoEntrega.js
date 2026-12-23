// src/lib/tiempoEntrega.js
//
// Tiempo estimado de entrega según la distancia entre la tienda y el cliente.
//   tiempo = preparación en tienda + recorrido del motorizado
// La distancia en línea recta se multiplica por un factor de calles, y se usa
// una velocidad media urbana conservadora. Se ajusta con datos reales cuando
// haya entregas medidas.

const PREPARACION_MIN = 15;   // la tienda confirma y empaca
const FACTOR_CALLES = 1.35;   // las calles no van en línea recta
const VELOCIDAD_KMH = 22;     // motorizado en ciudad, con tráfico
const MARGEN = 1.5;           // el máximo del rango

const redondear5 = (m) => Math.max(5, Math.round(m / 5) * 5);

export function distanciaKm(a, b) {
    const rad = (g) => (g * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLon = rad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/**
 * Estimado para una tienda y una dirección.
 * Devuelve { min, max, km, texto } en minutos, o { texto } para envíos nacionales.
 */
export function estimarEntrega(tienda, entrega) {
    if (!entrega || entrega.zonaId === 'nacional') {
        return { nacional: true, texto: 'Envío nacional: la tienda te confirma el despacho (normalmente 1 a 3 días)' };
    }
    const tieneCoords = (x) => x && typeof x.lat === 'number' && typeof x.lon === 'number';
    let km;
    if (tieneCoords(tienda) && tieneCoords(entrega)) {
        km = distanciaKm(tienda, entrega) * FACTOR_CALLES;
    } else {
        // Sin coordenadas: misma ciudad ≈ 4 km, ciudad vecina ≈ 10 km
        const mismaZona = (tienda?.zone || '').toLowerCase().startsWith(
            { lecheria: 'lech', barcelona: 'barc', plc: 'puerto' }[entrega.zonaId] || '~');
        km = mismaZona ? 4 : 10;
    }
    const min = redondear5(PREPARACION_MIN + (km / VELOCIDAD_KMH) * 60);
    const max = redondear5(min * MARGEN);
    return { min, max, km, texto: `${min}–${max} min` };
}

/** Para un pedido con prendas de varias tiendas, manda la tienda que más tarda. */
export function estimarPedido(tiendas, entrega) {
    const estimados = tiendas.map((t) => estimarEntrega(t, entrega));
    if (estimados.length === 0) return null;
    if (estimados.some((e) => e.nacional)) return estimados.find((e) => e.nacional);
    return estimados.reduce((peor, e) => (e.max > peor.max ? e : peor));
}
