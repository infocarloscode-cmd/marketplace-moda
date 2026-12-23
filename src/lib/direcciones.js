// src/lib/direcciones.js
//
// Autocompletado de direcciones mientras el cliente escribe.
// Usa Photon (https://photon.komoot.io), un buscador gratuito basado en
// OpenStreetMap pensado para "buscar mientras escribes", sin clave ni tarjeta.
// Si más adelante se quiere Google Places, solo cambia este archivo.

import { ZONAS } from '../config/marca';

const BASE = 'https://photon.komoot.io';
// Se da prioridad a resultados cerca de Anzoátegui, pero se aceptan de toda Venezuela
const CENTRO = { lat: 10.17, lon: -64.68 };

function textoDe(p) {
    const calle = [p.name, p.street && p.street !== p.name ? p.street : null, p.housenumber].filter(Boolean).join(', ');
    const lugar = [p.locality || p.district, p.city, p.state].filter(Boolean).join(', ');
    return { principal: calle || lugar, secundario: calle ? lugar : (p.country || '') };
}

// Zona de entrega según la ciudad de la dirección; si no es una de las nuestras, envío nacional
export function zonaDeCiudad(ciudad = '', municipio = '', estado = '') {
    if (!/anzo/i.test(estado)) return 'nacional';
    const t = `${ciudad} ${municipio}`.toLowerCase();
    if (t.includes('lecher') || t.includes('urbaneja')) return 'lecheria';
    if (t.includes('puerto la cruz') || t.includes('sotillo')) return 'plc';
    if (t.includes('barcelona') || t.includes('bolívar') || t.includes('bolivar')) return 'barcelona';
    return 'nacional';
}

function aSugerencia(f) {
    const p = f.properties;
    const { principal, secundario } = textoDe(p);
    const [lon, lat] = f.geometry.coordinates;
    const zonaId = zonaDeCiudad(p.city, p.county, p.state);
    return {
        id: `${p.osm_type}${p.osm_id}`,
        principal,
        secundario,
        direccion: [principal, secundario].filter(Boolean).join(', '),
        zonaId: ZONAS.some((z) => z.id === zonaId) ? zonaId : 'nacional',
        lat,
        lon,
    };
}

/** Sugerencias para lo que va escribiendo (máx. 5, solo Venezuela). */
export async function buscarDirecciones(texto, signal) {
    const q = texto.trim();
    if (q.length < 3) return [];
    const url = `${BASE}/api/?q=${encodeURIComponent(q)}&lat=${CENTRO.lat}&lon=${CENTRO.lon}&limit=10`;
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error('No se pudo buscar la dirección');
    const data = await res.json();
    const vistas = new Set();
    return data.features
        .filter((f) => f.properties.countrycode === 'VE')
        .map(aSugerencia)
        .filter((s) => !vistas.has(s.direccion) && vistas.add(s.direccion))
        .slice(0, 5);
}

/** Dirección aproximada a partir de coordenadas (para "Usar mi ubicación"). */
export async function direccionDeCoordenadas(lat, lon) {
    const res = await fetch(`${BASE}/reverse?lat=${lat}&lon=${lon}`);
    if (!res.ok) throw new Error('No se pudo leer la dirección');
    const data = await res.json();
    const f = data.features?.[0];
    return f ? aSugerencia(f) : null;
}
