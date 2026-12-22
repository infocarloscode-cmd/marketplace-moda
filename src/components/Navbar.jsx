// src/components/Navbar.jsx
//
// Cabecera editorial: marca en serif condensada, buscador con línea fina y
// accesos en mayúsculas pequeñas.

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { MARCA } from '../config/marca';

export default function Navbar() {
    const { totalItems = 0, wishlist = [], searchTerm = '', setSearchTerm } = useCart() || {};

    return (
        <header className="bg-hueso/95 backdrop-blur border-b border-tinta/15 sticky top-0 z-40">
            {/* En teléfono el buscador baja a una segunda fila a todo el ancho */}
            <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-2 sm:py-0 sm:h-16 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2 sm:gap-6">

                {/* MARCA */}
                <Link to="/" className="flex items-baseline gap-1.5 shrink-0" aria-label={`${MARCA.nombre}: inicio`}>
                    <span aria-hidden className="text-sm leading-none">✦</span>
                    <span className="titular text-[28px] sm:text-[32px] text-tinta">{MARCA.nombre}</span>
                </Link>

                {/* BUSCADOR */}
                <div className="order-last sm:order-none w-full sm:w-auto sm:flex-1 min-w-0 sm:max-w-md relative">
                    <input
                        type="search"
                        placeholder="Buscar prendas o tiendas"
                        aria-label="Buscar prendas o tiendas"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm?.(e.target.value)}
                        className="w-full min-w-0 bg-transparent text-tinta placeholder:text-gray-500 text-sm py-2 pr-7 outline-none border-b border-tinta/30 focus:border-tinta transition"
                    />
                    <span aria-hidden className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">⌕</span>
                </div>

                {/* ACCIONES */}
                <nav className="flex items-center gap-1 sm:gap-5 shrink-0 etiqueta text-tinta">
                    <Link to="/vender" className="hidden lg:inline hover:text-cobalto transition">Vende con nosotros</Link>
                    <Link to="/dashboard" className="hidden md:inline hover:text-cobalto transition">Panel tienda</Link>
                    <Link to="/favoritos" className="relative px-2 py-2 hover:text-cobalto transition" title="Favoritos">
                        <span className="hidden sm:inline">Favoritos</span>
                        <span className="sm:hidden text-base" aria-hidden>♡</span>
                        {wishlist.length > 0 && (
                            <span className="ml-1 text-cobalto">({wishlist.length})</span>
                        )}
                    </Link>
                    <Link
                        to="/cart"
                        className="bg-tinta text-hueso hover:bg-cobalto px-3 sm:px-4 py-2.5 transition active:scale-95"
                    >
                        Bolsa{totalItems > 0 && <span> ({totalItems})</span>}
                    </Link>
                </nav>

            </div>
        </header>
    );
}
