// src/context/CatalogoContext.jsx
//
// Carga tiendas y prendas una sola vez (Supabase o modo demo) y las comparte
// con toda la app.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { cargarCatalogo } from '../lib/datos';
import { MODO_DEMO } from '../lib/supabase';

const CatalogoContext = createContext(null);

export function CatalogoProvider({ children }) {
    const [tiendas, setTiendas] = useState([]);
    const [productos, setProductos] = useState([]);
    const [estado, setEstado] = useState('cargando'); // 'cargando' | 'ok' | 'error'

    const recargar = useCallback(async () => {
        try {
            const datos = await cargarCatalogo();
            setTiendas(datos.tiendas);
            setProductos(datos.productos);
            setEstado('ok');
        } catch (err) {
            console.error('Error cargando el catálogo', err);
            setEstado('error');
        }
    }, []);

    // Carga inicial: el estado solo cambia cuando llega la respuesta
    useEffect(() => {
        let activo = true;
        cargarCatalogo()
            .then((datos) => {
                if (!activo) return;
                setTiendas(datos.tiendas);
                setProductos(datos.productos);
                setEstado('ok');
            })
            .catch((err) => {
                console.error('Error cargando el catálogo', err);
                if (activo) setEstado('error');
            });
        return () => { activo = false; };
    }, []);

    const tiendaPorId = useCallback((id) => tiendas.find((t) => t.id === id), [tiendas]);

    return (
        <CatalogoContext.Provider value={{
            tiendas, productos, setProductos, estado, recargar, tiendaPorId, modoDemo: MODO_DEMO,
        }}>
            {children}
        </CatalogoContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components -- hook junto a su provider
export function useCatalogo() {
    const ctx = useContext(CatalogoContext);
    if (!ctx) throw new Error('useCatalogo debe usarse dentro de <CatalogoProvider>');
    return ctx;
}
