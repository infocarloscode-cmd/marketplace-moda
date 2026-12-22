// src/context/CartContext.jsx

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchExchangeRate } from '../utils/exchangeRate';

const CartContext = createContext();
const CLAVE_CARRITO = 'carrito_v2';

export function CartProvider({ children }) {
    // El carrito se guarda en el navegador para no perderlo al recargar
    const [cart, setCart] = useState(() => {
        try { return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || []; } catch { return []; }
    });
    useEffect(() => { localStorage.setItem(CLAVE_CARRITO, JSON.stringify(cart)); }, [cart]);
    const [wishlist, setWishlist] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    // --- TASA DE CAMBIO USD -> Bs (para Pago Móvil) ---
    const [exchangeRateSource, setExchangeRateSource] = useState('paralelo'); // 'oficial' | 'paralelo'
    const [exchangeRate, setExchangeRate] = useState(null);
    const [exchangeRateUpdatedAt, setExchangeRateUpdatedAt] = useState(null);
    const [exchangeRateStatus, setExchangeRateStatus] = useState('loading'); // 'loading' | 'ok' | 'error'
    const [manualExchangeRate, setManualExchangeRate] = useState(null); // override manual de la tienda

    const refreshExchangeRate = useCallback(async (source) => {
        const targetSource = source || exchangeRateSource;
        setExchangeRateStatus('loading');
        try {
            const result = await fetchExchangeRate(targetSource);
            setExchangeRate(result.rate);
            setExchangeRateUpdatedAt(result.updatedAt);
            setExchangeRateStatus('ok');
        } catch {
            setExchangeRateStatus('error');
        }
    }, [exchangeRateSource]);

    // Carga automática al cambiar de fuente (solo actualiza estado al llegar la respuesta)
    useEffect(() => {
        let activo = true;
        fetchExchangeRate(exchangeRateSource)
            .then((result) => {
                if (!activo) return;
                setExchangeRate(result.rate);
                setExchangeRateUpdatedAt(result.updatedAt);
                setExchangeRateStatus('ok');
            })
            .catch(() => { if (activo) setExchangeRateStatus('error'); });
        return () => { activo = false; };
    }, [exchangeRateSource]);

    const effectiveExchangeRate = manualExchangeRate ?? exchangeRate;
    const toBs = (usdAmount) => (effectiveExchangeRate ? usdAmount * effectiveExchangeRate : null);

    // Cada línea del carrito es una variante (prenda + talla). maxStock limita la cantidad.
    const addToCart = (item, store) => {
        const quantity = item.quantity || 1;
        setCart((prev) => {
            const existingIndex = prev.findIndex((p) => p.variantId === item.variantId);
            if (existingIndex !== -1) {
                const updated = [...prev];
                const actual = updated[existingIndex];
                updated[existingIndex] = {
                    ...actual,
                    quantity: Math.min(actual.quantity + quantity, item.maxStock ?? Infinity),
                };
                return updated;
            }
            const linea = { ...item, quantity, storeName: store?.name || item.storeName };
            delete linea.variants; // no hace falta guardar todas las tallas en el carrito
            return [...prev, linea];
        });
    };

    const removeFromCart = (variantId) => {
        setCart((prev) => prev.filter((item) => item.variantId !== variantId));
    };

    const clearCart = () => setCart([]);

    const toggleWishlist = (product) => {
        setWishlist((prev) => {
            const exists = prev.some((item) => item.id === product.id);
            if (exists) return prev.filter((item) => item.id !== product.id);
            return [...prev, product];
        });
    };

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            clearCart,
            totalItems,
            totalPrice,
            wishlist,
            toggleWishlist,
            searchTerm,
            setSearchTerm,
            exchangeRate: effectiveExchangeRate,
            exchangeRateStatus,
            exchangeRateSource,
            setExchangeRateSource,
            exchangeRateUpdatedAt,
            manualExchangeRate,
            setManualExchangeRate,
            refreshExchangeRate,
            toBs,
        }}>
            {children}
        </CartContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components -- hook junto a su provider
export function useCart() {
    return useContext(CartContext) || {};
}