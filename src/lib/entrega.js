// src/lib/entrega.js
//
// Dirección de entrega del cliente (zona + calle), elegida en la portada.
// Se guarda en este navegador para pedir como invitado; si el cliente tiene
// cuenta, también se guarda en su cuenta (ver guardarEntregaEnCuenta en datos.js).

import { ZONAS } from '../config/marca';

const CLAVE = 'marketplace_entrega';
const CLAVE_VISTO = 'marketplace_bienvenida_vista';

/** { zonaId, direccion } o null si todavía no la puso. */
export function leerEntrega() {
    try {
        const e = JSON.parse(localStorage.getItem(CLAVE));
        return e && ZONAS.some((z) => z.id === e.zonaId) ? e : null;
    } catch {
        return null;
    }
}

export function guardarEntrega(entrega) {
    localStorage.setItem(CLAVE, JSON.stringify(entrega));
}

// La portada se muestra sola solo la primera vez; después "/" abre el catálogo.
export const bienvenidaVista = () => localStorage.getItem(CLAVE_VISTO) === '1';
export const marcarBienvenidaVista = () => localStorage.setItem(CLAVE_VISTO, '1');

// Centro aproximado de cada zona, para "Usar mi ubicación".
const CENTROS = {
    lecheria: [10.188, -64.692],
    barcelona: [10.134, -64.686],
    plc: [10.214, -64.633],
};

/** Zona más cercana a unas coordenadas, o null si queda lejos de todas (más de ~25 km). */
export function zonaMasCercana(lat, lng) {
    let mejor = null;
    let menor = Infinity;
    for (const z of ZONAS) {
        const c = CENTROS[z.id];
        if (!c) continue;
        const d = Math.hypot(lat - c[0], (lng - c[1]) * Math.cos((lat * Math.PI) / 180));
        if (d < menor) { menor = d; mejor = z; }
    }
    return menor < 0.23 ? mejor : null;
}
