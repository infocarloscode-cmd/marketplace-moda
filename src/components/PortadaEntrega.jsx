// src/components/PortadaEntrega.jsx
//
// Portada de entrada (estilo DoorDash): foto de fondo, buscador de dirección
// que sugiere mientras escribes, "Usar mi ubicación" e "Iniciar sesión".
// Se puede pedir desde cualquier lugar de Venezuela y sin cuenta.

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MARCA } from '../config/marca';
import { useSesion } from '../context/SesionContext';
import { entrarComoCliente, entrarConProveedor, guardarEntregaEnCuenta } from '../lib/datos';
import { buscarDirecciones, direccionDeCoordenadas } from '../lib/direcciones';
import Logo from './Logo';

const FONDO = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000&auto=format&fit=crop&q=80';

function IconoGoogle() {
    return (
        <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden>
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
    );
}

function IconoFacebook() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden>
            <circle cx="12" cy="12" r="12" fill="#1877F2" />
            <path fill="#fff" d="M15.1 12.6l.4-2.6H13V8.3c0-.7.4-1.4 1.5-1.4h1.1V4.7s-1-.2-2-.2c-2.1 0-3.4 1.2-3.4 3.5v2H8v2.6h2.2V19h2.8v-6.4h2.1z" />
        </svg>
    );
}

// Ventana de acceso: correo para empezar, Google o Facebook (como DoorDash)
function VentanaAcceso({ onCerrar }) {
    const [correo, setCorreo] = useState('');
    const [estado, setEstado] = useState('');
    const [error, setError] = useState('');
    const volverA = window.location.href;

    const conCorreo = async (e) => {
        e.preventDefault();
        setError('');
        setEstado('enviando');
        try {
            await entrarComoCliente(correo, volverA);
            setEstado('enviado');
        } catch (err) {
            setError(err.message);
            setEstado('');
        }
    };
    const conProveedor = async (proveedor) => {
        setError('');
        try { await entrarConProveedor(proveedor, volverA); } catch (err) { setError(err.message); }
    };

    const botonGris = 'w-full flex items-center justify-center gap-2.5 rounded-full bg-hueso hover:bg-lavanda py-3 text-[15px] font-semibold transition';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button className="animate-fade-in absolute inset-0 bg-black/55 active:scale-100" onClick={onCerrar} aria-label="Cerrar" />
            <div className="animate-scale-up relative w-full max-w-md bg-white text-tinta rounded-3xl p-6 sm:p-7 shadow-2xl">
                <button onClick={onCerrar} className="absolute top-3 right-3 w-9 h-9 rounded-full hover:bg-hueso" aria-label="Cerrar">✕</button>
                <div className="flex justify-center"><Logo color="cobalto" className="h-10" /></div>

                {estado === 'enviado' ? (
                    <div className="text-center py-4">
                        <h2 className="text-xl font-bold">Revisa tu correo</h2>
                        <p className="text-sm text-gray-600 mt-2">
                            Te enviamos un enlace a <b>{correo}</b>. Ábrelo desde este mismo teléfono para entrar.
                            Si es tu primera vez, tu cuenta se crea sola.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={conCorreo} className="mt-5 space-y-4">
                        <input
                            type="email" required autoComplete="email" placeholder="Escribe tu correo para empezar" value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            className="w-full rounded-full bg-hueso px-5 py-3.5 text-[15px] outline-none focus:ring-2 focus:ring-cobalto shadow-inner"
                        />
                        <p className="text-center text-[12px] text-gray-600 leading-snug">
                            Al tocar «Continuar» aceptas los{' '}
                            <Link to="/legal/terminos" className="underline font-semibold text-tinta">Términos y condiciones</Link> y la{' '}
                            <Link to="/legal/privacidad" className="underline font-semibold text-tinta">Política de privacidad</Link> de {MARCA.nombre}.
                        </p>
                        <button disabled={estado === 'enviando'} className="w-full rounded-full bg-cobalto hover:bg-indigo-700 text-white text-[16px] font-bold py-3.5 disabled:opacity-60 transition">
                            {estado === 'enviando' ? 'Enviando…' : 'Continuar'}
                        </button>
                        {error && <p className="text-center text-sm text-red-600">{error}</p>}

                        <div className="flex items-center gap-3 text-[13px] text-gray-400">
                            <span className="flex-1 h-px bg-gray-200" /> o <span className="flex-1 h-px bg-gray-200" />
                        </div>
                        <button type="button" onClick={() => conProveedor('google')} className={botonGris}>
                            <IconoGoogle /> Continuar con Google
                        </button>
                        <button type="button" onClick={() => conProveedor('facebook')} className={botonGris}>
                            <IconoFacebook /> Continuar con Facebook
                        </button>
                        <button type="button" onClick={onCerrar} className="block mx-auto text-[14px] font-semibold underline">
                            Seguir como invitado
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

// Buscador de dirección con sugerencias mientras se escribe
function BuscadorDireccion({ inicial, onElegir }) {
    const [texto, setTexto] = useState(inicial?.direccion || '');
    const [sugerencias, setSugerencias] = useState([]);
    const [abierto, setAbierto] = useState(false);
    const [marcada, setMarcada] = useState(-1);
    const [aviso, setAviso] = useState('');
    // La dirección ya guardada cuenta como elegida: no se busca ni se abre la lista al entrar
    const elegida = useRef(inicial?.direccion ? inicial : null);

    // Busca 300 ms después de la última tecla, cancelando la búsqueda anterior
    useEffect(() => {
        if (elegida.current?.direccion === texto || texto.trim().length < 3) return;
        const control = new AbortController();
        const espera = setTimeout(() => {
            buscarDirecciones(texto, control.signal)
                .then((s) => { setSugerencias(s); setMarcada(-1); setAbierto(true); })
                .catch(() => {});
        }, 300);
        return () => { clearTimeout(espera); control.abort(); };
    }, [texto]);

    const elegir = (s) => {
        elegida.current = s;
        setTexto(s.direccion);
        setAbierto(false);
        onElegir({ zonaId: s.zonaId, direccion: s.direccion, lat: s.lat, lon: s.lon });
    };

    const enviar = (e) => {
        e.preventDefault();
        if (abierto && sugerencias[marcada]) return elegir(sugerencias[marcada]);
        if (elegida.current?.direccion === texto) return elegir(elegida.current);
        if (sugerencias[0]) return elegir(sugerencias[0]);
        if (texto.trim()) return onElegir({ zonaId: 'nacional', direccion: texto.trim() });
        setAviso('Escribe tu dirección o usa tu ubicación.');
    };

    const teclas = (e) => {
        if (!abierto || sugerencias.length === 0) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); setMarcada((m) => Math.min(m + 1, sugerencias.length - 1)); }
        if (e.key === 'ArrowUp') { e.preventDefault(); setMarcada((m) => Math.max(m - 1, 0)); }
        if (e.key === 'Escape') setAbierto(false);
    };

    const usarUbicacion = () => {
        setAviso('');
        if (!navigator.geolocation) { setAviso('Tu navegador no permite usar la ubicación.'); return; }
        setAviso('Buscando tu ubicación…');
        navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
                try {
                    const s = await direccionDeCoordenadas(coords.latitude, coords.longitude);
                    if (!s) throw new Error();
                    setAviso('');
                    elegida.current = s;
                    setTexto(s.direccion);
                    setAviso('Revisa la dirección y toca la flecha para continuar.');
                } catch {
                    setAviso('No pudimos leer tu dirección. Escríbela a mano.');
                }
            },
            () => setAviso('No pudimos leer tu ubicación. Escribe tu dirección.'),
            { timeout: 10000 },
        );
    };

    return (
        <div className="relative">
            <form onSubmit={enviar} className="flex items-center gap-2 bg-white rounded-full p-1.5 pl-5 shadow-xl text-tinta">
                <span aria-hidden className="text-lg">📍</span>
                <input
                    value={texto}
                    onChange={(e) => { setTexto(e.target.value); setAviso(''); if (e.target.value.trim().length < 3) setAbierto(false); }}
                    onKeyDown={teclas}
                    onFocus={() => sugerencias.length && setAbierto(true)}
                    onBlur={() => setTimeout(() => setAbierto(false), 150)}
                    placeholder="Escribe tu dirección de entrega"
                    aria-label="Dirección de entrega" role="combobox" aria-expanded={abierto} aria-autocomplete="list"
                    autoComplete="off"
                    className="flex-1 min-w-0 bg-transparent py-2.5 text-[16px] outline-none"
                />
                <button className="w-11 h-11 shrink-0 rounded-full bg-cobalto text-white text-xl flex items-center justify-center hover:bg-indigo-700" aria-label="Continuar">
                    →
                </button>
            </form>

            {abierto && sugerencias.length > 0 && (
                <ul role="listbox" className="absolute left-0 right-0 top-full mt-2 bg-white text-tinta rounded-2xl shadow-2xl overflow-hidden text-left z-20">
                    {sugerencias.map((s, i) => (
                        <li key={s.id} role="option" aria-selected={i === marcada}>
                            <button
                                type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => elegir(s)}
                                className={`w-full flex items-start gap-3 px-4 py-3 text-left ${i === marcada ? 'bg-hueso' : 'hover:bg-hueso'}`}
                            >
                                <span aria-hidden className="mt-0.5 text-gray-400">📍</span>
                                <span className="min-w-0">
                                    <span className="block text-[15px] font-semibold truncate">{s.principal}</span>
                                    <span className="block text-[13px] text-gray-500 truncate">{s.secundario}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                    <li className="px-4 py-1.5 text-[10px] text-gray-400 text-right">Mapas © OpenStreetMap</li>
                </ul>
            )}

            <div className="mt-4 flex justify-center">
                <button type="button" onClick={usarUbicacion} className="rounded-full bg-white text-tinta px-4 py-2 text-[13px] font-semibold hover:bg-hueso shadow">
                    ➤ Usar mi ubicación
                </button>
            </div>
            {aviso && <p className="mt-3 text-[13px] text-white">{aviso}</p>}
        </div>
    );
}

export default function PortadaEntrega({ entrega, onListo }) {
    const { usuario, cerrarSesion } = useSesion();
    const guardadaEnCuenta = usuario?.user_metadata?.entrega || null;
    const [ventana, setVentana] = useState(false);

    const elegir = (nueva) => {
        if (usuario) guardarEntregaEnCuenta(nueva).catch(() => {}); // si falla, igual queda en el navegador
        onListo(nueva);
    };

    return (
        <section className="relative min-h-[620px] h-[88vh] max-h-[860px] flex flex-col text-white bg-tinta">
            <img src={FONDO} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-tinta/70 via-tinta/45 to-tinta/75" />

            {/* Barra superior: solo iniciar sesión */}
            <div className="relative z-10 flex items-center justify-end gap-2 px-4 sm:px-6 pt-4">
                {usuario ? (
                    <>
                        <span className="hidden sm:inline text-[13px] text-white/85 mr-1 truncate max-w-[220px]">{usuario.email}</span>
                        <button onClick={cerrarSesion} className="rounded-full bg-white/15 hover:bg-white/25 backdrop-blur px-4 py-2 text-[14px] font-semibold">Salir</button>
                    </>
                ) : (
                    <button onClick={() => setVentana(true)} className="rounded-full bg-cobalto hover:bg-indigo-700 px-5 py-2.5 text-[14px] font-bold shadow-lg">
                        Iniciar sesión
                    </button>
                )}
            </div>

            {/* Centro */}
            <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-xl mx-auto px-4 pb-16 text-center">
                <div className="flex justify-center"><Logo color="blanco" className="h-14 sm:h-16 drop-shadow" /></div>
                <h1 className="titular text-[40px] sm:text-[60px] mt-3 drop-shadow max-w-[13ch] mx-auto text-balance">{MARCA.eslogan}</h1>
                <p className="text-[15px] text-white/85 mt-2 mb-8">Arma un solo pedido con prendas de varias tiendas y recíbelo sin salir de casa. Sin crear cuenta.</p>

                <BuscadorDireccion inicial={entrega} onElegir={elegir} />

                {guardadaEnCuenta && (
                    <button type="button" onClick={() => onListo(guardadaEnCuenta)} className="mt-3 mx-auto text-[13px] font-semibold underline">
                        Usar mi dirección guardada: {guardadaEnCuenta.direccion}
                    </button>
                )}
            </div>

            {ventana && <VentanaAcceso onCerrar={() => setVentana(false)} />}
        </section>
    );
}
