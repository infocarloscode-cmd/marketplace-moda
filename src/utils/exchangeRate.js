// src/utils/exchangeRate.js
// Tasa oficial del BCV (USD -> Bs). Los precios viven en dólares y se muestran en Bs.

const ENDPOINTS = {
    oficial: 'https://ve.dolarapi.com/v1/dolares/oficial',
    paralelo: 'https://ve.dolarapi.com/v1/dolares/paralelo',
};

export async function fetchExchangeRate(source = 'oficial') {
    const url = ENDPOINTS[source] || ENDPOINTS.oficial;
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
