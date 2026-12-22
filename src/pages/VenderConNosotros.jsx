// src/pages/VenderConNosotros.jsx
// Página para captar tiendas: explica la propuesta y recibe solicitudes.

import { useState } from 'react';
import { MARCA, ZONAS, COMISION } from '../config/marca';
import { enviarSolicitudTienda } from '../lib/datos';

const BENEFICIOS = [
    { icono: '🛵', titulo: 'Nosotros entregamos', texto: 'Buscamos el pedido en tu tienda y se lo llevamos al cliente el mismo día.' },
    { icono: '🏷️', titulo: 'Tu marca, tu perfil', texto: 'Portada, logo, historia y catálogo propio: una mini web de tu marca dentro de la app.' },
    { icono: '⭐', titulo: 'Reseñas verificadas', texto: 'Solo opinan clientes que compraron de verdad. Tu buena atención se convierte en reputación.' },
    { icono: '📦', titulo: 'Te cargamos el catálogo', texto: 'Para las tiendas fundadoras subimos tus prendas por ti. Tú solo apruebas.' },
    { icono: '📱', titulo: 'Inventario desde el teléfono', texto: 'Marca una talla como vendida en dos toques para que nadie compre lo que ya no tienes.' },
    { icono: '✅', titulo: 'Solo calidad', texto: 'Marcas nacionales y mercancía original. Nada de reventa de Shein o Temu: tu tienda está en buena compañía.' },
];

export default function VenderConNosotros() {
    const [form, setForm] = useState({
        tienda: '', contacto: '', telefono: '', instagram: '', zona: ZONAS[0].nombre,
        categoria: 'Mujer', origen: 'Marca propia', mensaje: '',
    });
    const [estado, setEstado] = useState('editando'); // editando | enviando | enviado | error

    const enviar = async (e) => {
        e.preventDefault();
        setEstado('enviando');
        try {
            await enviarSolicitudTienda(form);
            setEstado('enviado');
        } catch {
            setEstado('error');
        }
    };

    const input = 'w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 bg-gray-50 text-sm';
    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-10">
            <section className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 space-y-4">
                {COMISION.gratisParaFundadoras && (
                    <span className="inline-block bg-amber-400 text-black text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                        Tiendas Fundadoras · {COMISION.mesesGratis} meses sin costo · el delivery lo paga el cliente
                    </span>
                )}
                <h1 className="titular text-5xl sm:text-7xl">
                    Vende más sin abrir otra tienda.
                </h1>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
                    {MARCA.nombre} es el canal de venta con delivery para las mejores tiendas y marcas de Lechería,
                    Barcelona y Puerto La Cruz. Clientes nuevos, entrega el mismo día y tu marca bien presentada.
                </p>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {BENEFICIOS.map((b) => (
                    <div key={b.titulo} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-1.5">
                        <p className="text-2xl">{b.icono}</p>
                        <p className="text-sm font-black text-gray-900">{b.titulo}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">{b.texto}</p>
                    </div>
                ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                <div className="lg:col-span-2 space-y-3">
                    <h2 className="text-xl font-black text-gray-900">¿Cómo funciona?</h2>
                    <ol className="space-y-3 text-sm text-gray-600">
                        <li><b className="text-gray-900">1.</b> Nos cuentas de tu tienda y revisamos que encaje con la curaduría.</li>
                        <li><b className="text-gray-900">2.</b> Armamos tu perfil y cargamos tus prendas con sus tallas.</li>
                        <li><b className="text-gray-900">3.</b> Cuando entra un pedido, te avisamos para que confirmes la disponibilidad.</li>
                        <li><b className="text-gray-900">4.</b> Pasamos a buscarlo y lo entregamos. Te liquidamos tus ventas cada semana.</li>
                    </ol>
                </div>

                <div className="lg:col-span-3 bg-white border border-gray-200 rounded-3xl p-5 sm:p-6">
                    {estado === 'enviado' ? (
                        <div className="text-center py-8 space-y-2">
                            <p className="text-4xl">🙌</p>
                            <p className="text-lg font-black">¡Recibimos tu solicitud!</p>
                            <p className="text-sm text-gray-500">Te escribimos por WhatsApp en menos de 48 horas.</p>
                        </div>
                    ) : (
                        <form onSubmit={enviar} className="space-y-3">
                            <h2 className="text-lg font-black text-gray-900">Quiero vender aquí</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <input className={input} required placeholder="Nombre de la tienda o marca" value={form.tienda} onChange={set('tienda')} />
                                <input className={input} required placeholder="Tu nombre" value={form.contacto} onChange={set('contacto')} />
                                <input className={input} required type="tel" placeholder="WhatsApp" value={form.telefono} onChange={set('telefono')} />
                                <input className={input} placeholder="@instagram" value={form.instagram} onChange={set('instagram')} />
                                <select className={input} value={form.zona} onChange={set('zona')}>
                                    {ZONAS.map((z) => <option key={z.id}>{z.nombre}</option>)}
                                </select>
                                <select className={input} value={form.categoria} onChange={set('categoria')}>
                                    {['Mujer', 'Hombre', 'Unisex', 'Playa', 'Calzado', 'Niños', 'Accesorios'].map((c) => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <select className={input} value={form.origen} onChange={set('origen')}>
                                <option>Marca propia (diseño y confección)</option>
                                <option>Importación de marcas originales</option>
                                <option>Representante oficial de marca</option>
                                <option>Otro</option>
                            </select>
                            <textarea className={input} rows={3} placeholder="Cuéntanos de tu tienda (opcional)" value={form.mensaje} onChange={set('mensaje')} />
                            {estado === 'error' && <p className="text-xs font-bold text-rose-600">No se pudo enviar. Intenta de nuevo.</p>}
                            <button disabled={estado === 'enviando'}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm py-3.5 rounded-xl disabled:opacity-60">
                                {estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </div>
    );
}
