// src/pages/Wishlist.jsx

import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
    const { wishlist } = useCart();
    const favoriteProducts = wishlist || [];

    return (
        <div className="space-y-6 sm:space-y-8 pb-12 px-4 sm:px-0">
            <div className="border-b border-gray-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Mis Favoritos ❤️</h1>
                    <p className="text-gray-500 text-xs mt-1">Prendas que has guardado para comprar más tarde</p>
                </div>

                <Link to="/" className="text-xs font-bold text-indigo-600 hover:underline">
                    ← Seguir explorando
                </Link>
            </div>

            {favoriteProducts.length === 0 ? (
                <div className="text-center py-16 sm:py-20 bg-white rounded-3xl border border-gray-100 space-y-4 px-4">
                    <p className="text-4xl">🤍</p>
                    <h2 className="text-xl font-bold text-gray-900">Aún no tienes favoritos</h2>
                    <p className="text-gray-500 text-xs">Haz clic en el corazón de cualquier prenda para guardarla aquí.</p>
                    <Link to="/" className="inline-block bg-black text-white px-6 py-3 rounded-2xl font-bold text-sm">
                        Explorar prendas
                    </Link>
                </div>
            ) : (
                <div className="escalonado grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                    {favoriteProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}