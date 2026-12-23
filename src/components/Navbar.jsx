// src/components/Navbar.jsx
//
// Barra superior al estilo DoorDash: marca a la izquierda, buscador ancho,
// zona de entrega, favoritos y bolsa. En teléfono, el botón ☰ abre el menú.

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { MARCA, ZONAS, textoEnvio } from '../config/marca';
import { IconoBolsa, IconoCorazon } from './Iconos';

function SelectorZona({ currentZone, onChangeZone }) {
    const [abierto, setAbierto] = useState(false);
    return (
        <div className="relative shrink-0">
            <button
                onClick={() => setAbierto(!abierto)}
                aria-expanded={abierto}
                title={`Entregar en ${currentZone.nombre}`}
                className="h-10 flex items-center gap-1.5 rounded-full bg-gray-100 hover:bg-gray-200 px-3 sm:px-4 text-[14px] font-semibold transition"
            >
                <span aria-hidden>📍</span>
                <span className="hidden sm:inline truncate">{currentZone.nombre}</span>
                <span aria-hidden className="text-[10px]">▼</span>
            </button>
            {abierto && (
                <div className="absolute right-0 top-full mt-2 w-72 max-w-[90vw] bg-white rounded-2xl shadow-xl border border-gray-200 p-1.5 z-50">
                    <p className="px-3 py-2 text-[12px] text-gray-500">Zona de entrega</p>
                    {ZONAS.map((zona) => {
                        const activa = currentZone.id === zona.id;
                        return (
                            <button
                                key={zona.id}
                                onClick={() => { onChangeZone(zona); setAbierto(false); }}
                                className={`w-full text-left px-3 py-2.5 rounded-xl text-[14px] flex items-center justify-between transition ${activa ? 'bg-indigo-50 text-cobalto' : 'hover:bg-gray-100'}`}
                            >
                                <span>
                                    <span className="block font-semibold">{zona.nombre}</span>
                                    <span className="block text-[12px] text-gray-500">{zona.tiempo} · envío {textoEnvio(zona)}</span>
                                </span>
                                {activa && <span aria-hidden>✓</span>}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default function Navbar({ currentZone, onChangeZone, onAbrirMenu }) {
    const { totalItems = 0, wishlist = [], searchTerm = '', setSearchTerm } = useCart() || {};
    const { pathname } = useLocation();
    const navigate = useNavigate();

    // Buscar desde otra página lleva al inicio, que es donde están los resultados.
    const buscar = (texto) => {
        setSearchTerm?.(texto);
        if (pathname !== '/') navigate('/');
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="px-3 sm:px-6 h-auto sm:h-16 py-2 sm:py-0 flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2 sm:gap-5">
                <button onClick={onAbrirMenu} className="lg:hidden w-10 h-10 -ml-1 rounded-full hover:bg-gray-100 text-xl" aria-label="Abrir menú">☰</button>

                <Link to="/" className="flex items-center gap-1.5 shrink-0 mr-auto sm:mr-0" aria-label={`${MARCA.nombre}: inicio`}>
                    <span aria-hidden className="text-cobalto text-lg leading-none">◆</span>
                    <span className="text-[18px] sm:text-[22px] font-extrabold tracking-tight uppercase text-tinta">{MARCA.nombre}</span>
                </Link>

                <div className="order-last sm:order-none w-full sm:flex-1 relative">
                    <span aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">⌕</span>
                    <input
                        type="search"
                        placeholder={`Buscar en ${MARCA.nombre}`}
                        aria-label="Buscar prendas o tiendas"
                        value={searchTerm}
                        onChange={(e) => buscar(e.target.value)}
                        className="w-full h-11 rounded-full bg-gray-100 pl-10 pr-4 text-[15px] placeholder:text-gray-500 outline-none border border-transparent focus:border-cobalto focus:bg-white transition"
                    />
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <SelectorZona currentZone={currentZone} onChangeZone={onChangeZone} />
                    <Link to="/favoritos" className="relative hidden sm:flex w-10 h-10 rounded-full hover:bg-gray-100 items-center justify-center text-lg" title="Favoritos">
                        <IconoCorazon className="w-[22px] h-[22px]" />
                        <span className="sr-only">Favoritos</span>
                        {wishlist.length > 0 && (
                            <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-cobalto text-white text-[10px] font-bold flex items-center justify-center">{wishlist.length}</span>
                        )}
                    </Link>
                    <Link to="/cart" className="h-10 rounded-full bg-cobalto hover:bg-indigo-700 text-white px-4 flex items-center gap-1.5 text-[14px] font-bold transition" aria-label="Bolsa">
                        <IconoBolsa className="w-[19px] h-[19px]" />{totalItems}
                    </Link>
                </div>
            </div>
        </header>
    );
}
