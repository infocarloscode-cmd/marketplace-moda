// src/lib/tiempoEntrega.js
//
// Envío por distancia: precio y tiempo estimado según el recorrido real del
// motorizado (recoge en cada tienda del pedido y entrega al cliente).
//
// IMPORTANTE: la misma fórmula vive en supabase/esquema.sql (funciones
// km_ruta_pedido / tarifa_express / envio_pedido). Si cambias tarifas o
// reglas aquí, cámbialas también allá.

import { ENVIO } from '../config/marca';

const PREPARACION_MIN = 15;   // la tienda confirma y empaca
const POR_PARADA_MIN = 7;     // cada tienda adicional en la ruta
const FACTOR_CALLES = 1.35;   // las calles no van en línea recta
const VELOCIDAD_KMH = 22;     // motorizado en ciudad, con tráfico
const MARGEN = 1.5;           // el máximo del rango de tiempo

const redondear5 = (m) => Math.max(5, Math.round(m / 5) * 5);
const tieneCoords = (x) => x && typeof x.lat === 'number' && typeof x.lon === 'number';
const PREFIJO_ZONA = { lecheria: 'lech', barcelona: 'barc', plc: 'puerto' };

export function distanciaKm(a, b) {
    const rad = (g) => (g * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLon = rad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/**
 * Km por calle del recorrido: sale de la tienda más lejana al cliente, pasa por
 * la más cercana que falte, y así hasta terminar en el cliente.
 * Sin coordenadas: misma ciudad ≈ 4 km, otra ciudad ≈ 12 km, +3 km por tienda extra.
 */
export function kmRuta(tiendas, entrega) {
    if (tiendas.length === 0) return 0;
    if (tieneCoords(entrega) && tiendas.every(tieneCoords)) {
        const pendientes = [...tiendas].sort((a, b) => distanciaKm(b, entrega) - distanciaKm(a, entrega));
        let actual = pendientes.shift();
        let km = 0;
        while (pendientes.length) {
            pendientes.sort((a, b) => distanciaKm(actual, a) - distanciaKm(actual, b));
            const siguiente = pendientes.shift();
            km += distanciaKm(actual, siguiente);
            actual = siguiente;
        }
        km += distanciaKm(actual, entrega);
        return km * FACTOR_CALLES;
    }
    const prefijo = PREFIJO_ZONA[entrega?.zonaId] || '~';
    const kmTienda = (t) => ((t.zone || '').toLowerCase().startsWith(prefijo) ? 4 : 12);
    return Math.max(...tiendas.map(kmTienda)) + 3 * (tiendas.length - 1);
}

/** Precio Express según los km del recorrido (tabla en src/config/marca.js). */
export function tarifaExpress(km) {
    const tramo = ENVIO.express.tramos.find(([hasta]) => km <= hasta);
    if (tramo) return tramo[1];
    const [ultimoKm, ultimoPrecio] = ENVIO.express.tramos[ENVIO.express.tramos.length - 1];
    return ultimoPrecio + Math.ceil(km - ultimoKm) * ENVIO.express.porKmExtra;
}

/**
 * Envío de un pedido.
 * tipo: 'express' (motorizado directo, hoy) | 'programada' (ruta del día, más barata)
 * Devuelve { nacional, tipo, km, usd, gratis, min, max, texto }.
 */
export function calcularEnvio(tiendas, entrega, tipo = 'express', subtotal = 0) {
    if (!entrega || entrega.zonaId === 'nacional') {
        return { nacional: true, tipo, km: null, usd: 0, gratis: false, texto: 'Envío nacional: la tienda te confirma el despacho (normalmente 1 a 3 días)' };
    }
    const km = kmRuta(tiendas, entrega);
    const gratis = ENVIO.envioGratisDesde != null && subtotal >= ENVIO.envioGratisDesde;
    const precio = tipo === 'programada' ? ENVIO.programada.precio : tarifaExpress(km);
    if (tipo === 'programada') {
        return { nacional: false, tipo, km, usd: gratis ? 0 : precio, gratis, texto: ENVIO.programada.entrega };
    }
    const paradas = Math.max(0, tiendas.length - 1);
    const min = redondear5(PREPARACION_MIN + paradas * POR_PARADA_MIN + (km / VELOCIDAD_KMH) * 60);
    const max = redondear5(min * MARGEN);
    return { nacional: false, tipo, km, usd: gratis ? 0 : precio, gratis, min, max, texto: `${min}–${max} min` };
}

/** Compatibilidad: estimado de tiempo del pedido (Express). */
export function estimarPedido(tiendas, entrega) {
    return tiendas.length ? calcularEnvio(tiendas, entrega, 'express') : null;
}
