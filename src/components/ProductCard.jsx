// src/components/ProductCard.jsx
//
// Tarjeta de prenda: foto redondeada sobre gris lavanda (paleta Le Flair),
// nombre, tipo de prenda y precio.

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import ProductModal from './ProductModal';
import { IconoCorazon } from './Iconos';
import Precio from './Precio';
import { stockTotal } from '../lib/datos';
import { fotoSuave } from '../lib/suave';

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
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-lavanda">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    {...fotoSuave}
                    className={`foto-suave w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${agotado ? 'opacity-50 grayscale' : ''}`}
                />

                {/* SELLO: solo «Agotado», para no ensuciar el catálogo */}
                {agotado && (
                    <span className="absolute top-2 left-2 rounded-full text-[11px] font-semibold bg-tinta text-white px-2 py-0.5">Agotado</span>
                )}

                {/* FAVORITO */}
                <button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                    aria-label={isWishlisted ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-base transition ${isWishlisted ? 'text-cobalto' : 'text-tinta/70 hover:text-tinta'}`}
                >
                    <IconoCorazon className="w-[18px] h-[18px]" lleno={isWishlisted} />
                </button>

                {/* AGREGAR (aparece al pasar el cursor; en teléfono se toca la foto) */}
                {!agotado && (
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowModal(true); }}
                        className="hidden sm:block absolute inset-x-2 bottom-2 rounded-full bg-white text-tinta text-[13px] font-bold py-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition hover:bg-cobalto hover:text-white"
                    >
                        Agregar a la bolsa
                    </button>
                )}
            </div>

            {/* TEXTO */}
            <div className="pt-2.5 pb-1 flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-[14px] leading-snug font-semibold text-tinta line-clamp-2">{product.name}</h3>
                    <p className="text-[13px] text-gray-500 capitalize truncate mt-0.5">{product.category}</p>
                </div>
                <Precio usd={product.price} className="text-[14px] font-bold text-tinta shrink-0" />
            </div>

            {showModal && (
                <ProductModal product={product} onClose={() => setShowModal(false)} />
            )}
        </article>
    );
}
