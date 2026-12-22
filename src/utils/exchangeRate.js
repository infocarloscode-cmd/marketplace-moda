// src/utils/exchangeRate.js
// Tasa de cambio USD -> Bs para reflejar montos en Pago Móvil (Venezuela).

const ENDPOINTS = {
    oficial: 'https://ve.dolarapi.com/v1/dolares/oficial',
    paralelo: 'https://ve.dolarapi.com/v1/dolares/paralelo',
};

export async function fetchExchangeRate(source = 'paralelo') {
    const url = ENDPOINTS[source] || ENDPOINTS.paralelo;
    const res = await fetch(url);
    if (!res.ok) throw new Error('No se pudo obtener la tasa de cambio');

    const data = await res.json();
    const rate = data.promedio || data.venta || data.compra;
    if (!rate) throw new Error('Respuesta de tasa de cambio inválida');

    return {
        rate,
        source: data.fuente || source,
        updatedAt: data.fechaActualizacion || new Date().toISOString(),
    };
}

export function formatBs(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount)) return '--';
    return new Intl.NumberFormat('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}
