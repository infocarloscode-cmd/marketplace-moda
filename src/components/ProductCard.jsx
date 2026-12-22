// src/components/ProductCard.jsx
//
// Tarjeta de prenda estilo catálogo editorial: foto alta sobre gris claro,
// sellos pequeños en azul y texto sobrio.

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import ProductModal from './ProductModal';
import { stockTotal } from '../lib/datos';

export default function ProductCard({ product }) {
    const { wishlist, toggleWishlist } = useCart();
    const [showModal, setShowModal] = useState(false);
    const isWishlisted = wishlist?.some((item) => item.id === product.id);
    const agotado = stockTotal(product) === 0;

    return (
        <article
            onClick={() => setShowModal(true)}
            className="group relative flex flex-col cursor-pointer"
        >
            {/* FOTO */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e7e5de]">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${agotado ? 'opacity-50 grayscale' : ''}`}
                />

                {/* SELLO: solo «Agotado», para no ensuciar el catálogo */}
                {agotado && (
                    <span className="absolute top-2 left-2 etiqueta bg-cobalto text-white px-1.5 py-0.5">Agotado</span>
                )}

                {/* FAVORITO */}
                <button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                    aria-label={isWishlisted ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    className={`absolute top-1.5 right-1.5 w-8 h-8 flex items-center justify-center text-lg transition ${isWishlisted ? 'text-cobalto' : 'text-tinta/70 hover:text-tinta'}`}
                >
                    {isWishlisted ? '♥' : '♡'}
                </button>

                {/* AGREGAR (aparece al pasar el cursor; en teléfono se toca la foto) */}
                {!agotado && (
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowModal(true); }}
                        className="hidden sm:block absolute inset-x-2 bottom-2 etiqueta bg-hueso/95 text-tinta py-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition hover:bg-tinta hover:text-hueso"
                    >
                        Agregar a la bolsa
                    </button>
                )}
            </div>

            {/* TEXTO */}
            <div className="pt-2.5 pb-1 flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-[13px] leading-snug font-medium text-tinta line-clamp-2">{product.name}</h3>
                    <p className="text-[11px] text-gray-500 capitalize truncate mt-0.5">{product.category}</p>
                </div>
                <span className="text-[13px] font-semibold text-tinta shrink-0">${product.price.toFixed(2)}</span>
            </div>

            {showModal && (
                <ProductModal product={product} onClose={() => setShowModal(false)} />
            )}
        </article>
    );
}
