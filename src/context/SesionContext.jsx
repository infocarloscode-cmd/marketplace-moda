// src/context/SesionContext.jsx
//
// Sesión de tiendas y administradores.
//  - Modo demo: no hay sesión; todo el mundo ve los paneles (para enseñarlos).
//  - Con Supabase: se entra con un enlace al correo y los permisos salen de
//    las tablas `admins` y `store_members`.

import { createContext, useContext, useEffect, useState } from 'react';
import { cargarAcceso, escucharSesion, salir } from '../lib/datos';
import { MODO_DEMO } from '../lib/supabase';

const SesionContext = createContext(null);

export function SesionProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [acceso, setAcceso] = useState({ admin: false, tiendas: [] });
    // En modo demo no hay nada que esperar; con Supabase se espera el primer aviso de sesión
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let activo = true;
        const actualizar = (u) => {
            cargarAcceso(u)
                .then((a) => { if (activo) { setUsuario(u); setAcceso(a); setError(''); } })
                .catch(() => { if (activo) setError('No se pudieron cargar tus permisos. Revisa tu conexión.'); })
                .finally(() => { if (activo) setCargando(false); });
        };
        if (MODO_DEMO) actualizar(null);
        const dejar = escucharSesion(actualizar);
        return () => { activo = false; dejar(); };
    }, []);

    const cerrarSesion = async () => {
        await salir();
        setUsuario(null);
        setAcceso({ admin: false, tiendas: [] });
    };

    return (
        <SesionContext.Provider value={{ usuario, acceso, cargando, error, cerrarSesion, modoDemo: MODO_DEMO }}>
            {children}
        </SesionContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSesion() {
    const ctx = useContext(SesionContext);
    if (!ctx) throw new Error('useSesion debe usarse dentro de <SesionProvider>');
    return ctx;
}
