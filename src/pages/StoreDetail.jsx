// src/pages/StoreDetail.jsx
//
// Perfil de marca: cada tienda tiene su propia "mini web" dentro del
// marketplace, con su identidad, historia, catálogo y reseñas verificadas.

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCatalogo } from '../context/CatalogoContext';
import ProductCard from '../components/ProductCard';
import Resenas from '../components/Resenas';
import { stockTotal } from '../lib/datos';
import { fotoSuave } from '../lib/suave';

export default function StoreDetail() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { tiendas, productos, estado } = useCatalogo();
    const [pestana, setPestana] = useState('prendas');
    const [categoria, setCategoria] = useState('todas');

    const store = tiendas.find((s) => String(s.slug) === String(slug) || String(s.id) === String(slug));

    if (!store) {
        return (
            <div className="p-16 text-center space-y-4">
                <p className="text-gray-500 font-bold text-lg">
                    {estado === 'cargando' ? 'Cargando tienda…' : 'Tienda no encontrada.'}
                </p>
                {estado !== 'cargando' && (
                    <button
                        onClick={() => navigate('/')}
                        className="etiqueta bg-tinta text-hueso px-5 py-3 hover:bg-cobalto transition"
                    >
                        ← Volver al catálogo
                    </button>
                )}
            </div>
        );
    }

    const storeProducts = productos
        .filter((p) => p.storeId === store.id)
        .sort((a, b) => (stockTotal(a) === 0) - (stockTotal(b) === 0));
    const categorias = ['todas', ...new Set(storeProducts.map((p) => p.category).filter(Boolean))];
    const visibles = categoria === 'todas' ? storeProducts : storeProducts.filter((p) => p.category === categoria);
    const instagram = store.instagram?.replace(/^@/, '');

    return (
        <div className="pb-16">
            {/* PORTADA A SANGRE */}
            <section className="relative h-[62vh] min-h-[420px] max-h-[680px] overflow-hidden bg-tinta text-hueso">
                {store.banner && (
                    <img src={store.banner} alt={store.name} {...fotoSuave} className="foto-suave absolute inset-0 w-full h-full object-cover opacity-80" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30" />
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 sm:left-6 etiqueta bg-hueso text-tinta px-3 py-2 hover:bg-cobalto hover:text-white transition"
                >
                    ← Volver
                </button>

                <div className="absolute inset-x-0 bottom-0 max-w-[1400px] mx-auto px-4 sm:px-6 pb-8 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                        {store.founder && <span className="etiqueta bg-hueso text-tinta px-1.5 py-0.5">✦ Tienda fundadora</span>}
                        {store.verified && <span className="etiqueta bg-cobalto text-white px-1.5 py-0.5">Original verificada</span>}
                    </div>
                    <div className="flex items-end gap-4">
                        {store.logo && (
                            <img src={store.logo} alt="" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-white/40 shrink-0" />
                        )}
                        <h1 className="titular text-[56px] sm:text-[96px] lg:text-[120px] break-words">{store.name}</h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 etiqueta text-white/85 border-t border-white/25 pt-3">
                        <span>{store.rating != null ? `★ ${store.rating.toFixed(1)} · ${store.reviewsCount} reseñas` : 'Sin reseñas aún'}</span>
                        {store.zone && <span>{store.zone}</span>}
                        <span>Entrega {store.deliveryTime || 'hoy'}</span>
                        <span>{storeProducts.length} prendas</span>
                        {instagram && (
                            <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer" className="underline hover:text-white">
                                @{instagram}
                            </a>
                        )}
                    </div>
                </div>
            </section>

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6">
                {/* HISTORIA DE LA MARCA */}
                {(store.historia || store.description || store.vibe) && (
                    <section className="py-12 sm:py-16 grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-16 border-b border-tinta/15">
                        <div className="space-y-2">
                            <p className="etiqueta text-gray-500">La marca</p>
                            {store.vibe && <p className="titular text-[32px] sm:text-[40px] text-cobalto">{store.vibe}</p>}
                        </div>
                        <div className="space-y-4">
                            {store.description && (
                                <p className="text-[20px] sm:text-[26px] leading-[1.2] font-medium tracking-tight">{store.description}</p>
                            )}
                            {store.historia && <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line max-w-2xl">{store.historia}</p>}
                            {store.tags?.length > 0 && (
                                <div className="flex flex-wrap gap-x-4 gap-y-1 etiqueta text-gray-500 pt-1">
                                    {store.tags.map((tag) => <span key={tag}>#{tag}</span>)}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* PESTAÑAS */}
                <div className="flex gap-6 border-b border-tinta/15 mt-8">
                    {[
                        { id: 'prendas', label: `Prendas (${storeProducts.length})` },
                        { id: 'resenas', label: `Reseñas (${store.reviewsCount || 0})` },
                    ].map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setPestana(t.id)}
                            className={`py-3 etiqueta border-b-2 -mb-px transition ${pestana === t.id ? 'border-tinta text-tinta' : 'border-transparent text-gray-500 hover:text-tinta'}`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="pt-6 space-y-6">
                    {pestana === 'prendas' ? (
                        <>
                            {categorias.length > 2 && (
                                <div className="flex gap-5 overflow-x-auto pb-1">
                                    {categorias.map((c) => (
                                        <button
                                            key={c}
                                            onClick={() => setCategoria(c)}
                                            className={`shrink-0 text-sm transition flex items-center gap-1.5 ${categoria === c ? 'text-tinta font-semibold' : 'text-gray-500 hover:text-tinta'}`}
                                        >
                                            {categoria === c && <span aria-hidden className="text-cobalto text-[10px]">✦</span>}
                                            {c === 'todas' ? 'Todo' : c}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {visibles.length === 0 ? (
                                <p className="py-16 text-center text-sm text-gray-500 border border-tinta/15">
                                    Esta marca aún no ha publicado prendas en su catálogo.
                                </p>
                            ) : (
                                <div className="escalonado grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-4">
                                    {visibles.map((product) => <ProductCard key={product.id} product={product} />)}
                                </div>
                            )}
                        </>
                    ) : (
                        <Resenas store={store} />
                    )}
                </div>
            </main>
        </div>
    );
}
