// src/components/StoreCard.jsx
//
// Tarjeta de tienda editorial: foto a sangre con el nombre en serif condensada.
// Al pasar el cursor muestra sus prendas destacadas (si se le pasan).

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StoreCard({ store, wide = false, productCount, previewProducts = [] }) {
    const navigate = useNavigate();
    const [isHovering, setIsHovering] = useState(false);
    const [previewIndex, setPreviewIndex] = useState(0);

    const hasPreview = previewProducts.length > 0;
    const activeProduct = hasPreview ? previewProducts[previewIndex] : null;

    const abrir = () => navigate(`/tienda/${store.slug || store.id}`);
    const mover = (paso) => (e) => {
        e.stopPropagation();
        setPreviewIndex((i) => (i + paso + previewProducts.length) % previewProducts.length);
    };

    const imagen = hasPreview && isHovering
        ? activeProduct.image
        : store.banner || store.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop&q=80';

    return (
        <article
            onClick={abrir}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => { setIsHovering(false); setPreviewIndex(0); }}
            className={`group relative cursor-pointer overflow-hidden bg-tinta text-hueso ${wide ? 'aspect-[16/9]' : 'aspect-[4/5]'}`}
        >
            <img
                key={imagen}
                src={imagen}
                alt={hasPreview && isHovering ? activeProduct.name : store.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.03] transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

            {/* ARRIBA: sellos */}
            <div className="relative z-10 p-3 flex items-start justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                    {store.founder && <span className="etiqueta bg-hueso text-tinta px-1.5 py-0.5">✦ Fundadora</span>}
                    {store.verified && <span className="etiqueta bg-cobalto text-white px-1.5 py-0.5">Original verificada</span>}
                </div>
                <span className="etiqueta text-white/80">{store.zone}</span>
            </div>

            {/* FLECHAS DE LA VISTA PREVIA */}
            {hasPreview && isHovering && previewProducts.length > 1 && (
                <>
                    <button onClick={mover(-1)} aria-label="Prenda anterior"
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-12 bg-hueso/90 text-tinta text-lg">‹</button>
                    <button onClick={mover(1)} aria-label="Prenda siguiente"
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-12 bg-hueso/90 text-tinta text-lg">›</button>
                </>
            )}

            {/* ABAJO: nombre y datos */}
            <div className="absolute inset-x-0 bottom-0 z-10 p-4 space-y-2">
                {hasPreview && isHovering ? (
                    <div className="flex items-end justify-between gap-3">
                        <p className="text-sm font-medium truncate">{activeProduct.name}</p>
                        <p className="text-sm font-semibold shrink-0">${activeProduct.price.toFixed(2)}</p>
                    </div>
                ) : (
                    (store.vibe || store.description) && (
                        <p className="text-xs text-white/75 line-clamp-1">{store.vibe || store.description}</p>
                    )
                )}
                <div className="flex items-end justify-between gap-3">
                    <h3 className="titular text-[34px] sm:text-[40px] leading-[0.9] break-words">{store.name}</h3>
                    {store.logo && (
                        <img src={store.logo} alt="" className="w-10 h-10 rounded-full object-cover border border-white/30 shrink-0" />
                    )}
                </div>
                <div className="flex items-center gap-3 etiqueta text-white/80 pt-1 border-t border-white/20">
                    <span>{store.rating != null ? `★ ${store.rating.toFixed(1)}` : 'Nueva'}</span>
                    <span aria-hidden>·</span>
                    <span>{store.deliveryTime || '30–60 min'}</span>
                    {typeof productCount === 'number' && (<><span aria-hidden>·</span><span>{productCount} prendas</span></>)}
                </div>
            </div>
        </article>
    );
}
