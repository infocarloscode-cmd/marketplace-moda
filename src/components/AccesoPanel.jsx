// src/components/AccesoPanel.jsx
//
// Protege el panel de tienda y el de administración.
// Sin sesión muestra el formulario "te enviamos un enlace a tu correo".
// Con sesión pero sin permiso, lo dice claramente.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSesion } from '../context/SesionContext';
import { entrarConCorreo } from '../lib/datos';
import { MARCA } from '../config/marca';

const caja = 'max-w-md mx-4 sm:mx-auto my-12 p-6 sm:p-8 bg-white rounded-3xl border border-gray-200 space-y-4';

function FormularioEntrar({ titulo }) {
    const [correo, setCorreo] = useState('');
    const [estado, setEstado] = useState('inicio'); // inicio | enviando | enviado
    const [error, setError] = useState('');

    const enviar = async (e) => {
        e.preventDefault();
        setError('');
        setEstado('enviando');
        try {
            await entrarConCorreo(correo, window.location.href);
            setEstado('enviado');
        } catch (err) {
            setError(err.message);
            setEstado('inicio');
        }
    };

    if (estado === 'enviado') {
        return (
            <div className={`${caja} text-center`}>
                <p className="text-4xl">📬</p>
                <h1 className="text-lg font-black text-gray-900">Revisa tu correo</h1>
                <p className="text-xs text-gray-500">
                    Te enviamos un enlace a <b>{correo}</b>. Ábrelo desde este mismo teléfono para entrar.
                    Si no llega en un par de minutos, mira en la carpeta de spam.
                </p>
                <button onClick={() => setEstado('inicio')} className="text-xs font-bold text-indigo-600 underline">
                    Usar otro correo
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={enviar} className={caja}>
            <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">{MARCA.nombre}</p>
                <h1 className="text-xl font-black text-gray-900">{titulo}</h1>
                <p className="text-xs text-gray-500 mt-1">Sin contraseñas: te enviamos un enlace para entrar.</p>
            </div>
            <input
                type="email" required autoComplete="email" placeholder="tu@correo.com"
                value={correo} onChange={(e) => setCorreo(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-3 text-sm outline-indigo-600 bg-gray-50 focus:bg-white"
            />
            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
            <button disabled={estado === 'enviando'}
                className="w-full bg-gray-900 text-white rounded-xl py-3 text-sm font-black disabled:opacity-50">
                {estado === 'enviando' ? 'Enviando…' : 'Enviarme el enlace'}
            </button>
            <p className="text-[11px] text-gray-400 text-center">
                ¿Tu tienda aún no está con nosotros? <Link to="/vender" className="underline font-bold">Únete aquí</Link>.
            </p>
        </form>
    );
}

/** rol: 'admin' | 'tienda' */
export default function AccesoPanel({ rol, children }) {
    const { usuario, acceso, cargando, error, cerrarSesion, modoDemo } = useSesion();

    if (modoDemo) return children;

    if (cargando) {
        return <p className="p-16 text-center text-xs font-bold text-gray-400">Cargando…</p>;
    }
    if (error) {
        return <p className="p-16 text-center text-xs font-bold text-rose-600">{error}</p>;
    }
    if (!usuario) {
        return <FormularioEntrar titulo={rol === 'admin' ? 'Administración' : 'Panel de tu tienda'} />;
    }

    const permitido = rol === 'admin' ? acceso.admin : acceso.admin || acceso.tiendas.length > 0;
    if (!permitido) {
        return (
            <div className={`${caja} text-center`}>
                <p className="text-4xl">🔒</p>
                <h1 className="text-lg font-black text-gray-900">Esta cuenta no tiene acceso</h1>
                <p className="text-xs text-gray-500">
                    Entraste como <b>{usuario.email}</b>, pero no está asociada a
                    {rol === 'admin' ? ' la administración.' : ' ninguna tienda.'} Si crees que es un error, escríbenos.
                </p>
                <button onClick={cerrarSesion} className="text-xs font-bold text-indigo-600 underline">Entrar con otro correo</button>
            </div>
        );
    }

    return children;
}
