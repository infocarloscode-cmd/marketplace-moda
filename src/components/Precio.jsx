// Muestra un precio en bolívares (tasa BCV del día) con el dólar como referencia.
// Si la tasa todavía no carga o falla, muestra solo el monto en dólares.
import { useCart } from '../context/CartContext';
import { formatBs } from '../utils/exchangeRate';

// eslint-disable-next-line react-refresh/only-export-components -- utilidad pequeña junto al componente
export function formatUsd(monto) {
    return `$${Number(monto).toFixed(2)}`;
}

export default function Precio({ usd, className = '', claseRef = 'text-gray-500', enLinea = false }) {
    const { toBs } = useCart();
    const bs = toBs(usd);
    if (bs == null) return <span className={className}>{formatUsd(usd)}</span>;
    if (enLinea) {
        return (
            <span className={className}>
                Bs {formatBs(bs)} <span className={`font-normal ${claseRef}`}>· {formatUsd(usd)}</span>
            </span>
        );
    }
    return (
        <span className={`inline-flex flex-col items-end leading-tight ${className}`}>
            <span>Bs {formatBs(bs)}</span>
            <span className={`text-[0.8em] font-normal ${claseRef}`}>{formatUsd(usd)}</span>
        </span>
    );
}
