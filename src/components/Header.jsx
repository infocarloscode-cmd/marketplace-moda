// src/components/Header.jsx

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
    const { totalItems } = useCart();

    return (
        <header className="max-w-6xl mx-auto mb-10 border-b border-gray-200 pb-6 flex items-center justify-between">
            <div>
                <Link to="/" className="text-3xl font-black text-gray-900 tracking-tight hover:opacity-80 transition">
                    Ropero <span className="text-indigo-600 text-sm font-semibold tracking-normal bg-indigo-50 px-2 py-1 rounded-md ml-1">Local Hub</span>
                </Link>
                <p className="text-gray-500 mt-1 text-sm">
                    Descubre y apoya las mejores marcas y tiendas locales.
                </p>
            </div>

            <div className="flex items-center gap-3">
                <Link
                    to="/vender"
                    className="text-xs font-bold text-gray-600 hover:text-indigo-600 bg-gray-100 px-3 py-2 rounded-xl transition"
                >
                    Portal Tiendas
                </Link>

                <Link
                    to="/carrito"
                    className="relative bg-black text-white px-5 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-gray-800 transition active:scale-95 shadow-sm"
                >
                    <span>🛒 Carrito</span>
                    {totalItems > 0 && (
                        <span className="bg-emerald-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                            {totalItems}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
}