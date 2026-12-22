// src/pages/Home.jsx

import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import StoreCard from '../components/StoreCard';
import Sidebar from '../components/Sidebar';
import { useCart } from '../context/CartContext';
import { useCatalogo } from '../context/CatalogoContext';
import { stockTotal } from '../lib/datos';

const PAGE_SIZE = 30;

export default function Home() {
    const { searchTerm = '' } = useCart();
    const { tiendas: stores, productos: allProducts, estado } = useCatalogo();

    const [selectedStyle, setSelectedStyle] = useState(null);
    const [selectedOccasion, setSelectedOccasion] = useState(null);
    // La paginación se reinicia sola cuando cambian los filtros o la búsqueda:
    // se guarda junto con la "firma" de los filtros con la que se calculó.
    const firmaFiltros = `${searchTerm}|${selectedStyle}|${selectedOccasion}`;
    const [paginacion, setPaginacion] = useState({ firma: firmaFiltros, visibles: PAGE_SIZE });
    const visibleGeneral = paginacion.firma === firmaFiltros ? paginacion.visibles : PAGE_SIZE;
    const setVisibleGeneral = (n) => setPaginacion({ firma: firmaFiltros, visibles: n });

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const isSearching = normalizedSearch !== '';
    const isFilteringByPanel = !!selectedStyle || !!selectedOccasion;
    const isFiltering = isFilteringByPanel || isSearching;

    const trendingProducts = [...allProducts].sort((a, b) => {
        // Las prendas agotadas van al final
        const agotadoA = stockTotal(a) === 0;
        const agotadoB = stockTotal(b) === 0;
        if (agotadoA !== agotadoB) return agotadoA ? 1 : -1;
        if (a.isNewStore && !b.isNewStore) return -1;
        if (!a.isNewStore && b.isNewStore) return 1;
        return (b.id % 5) - (a.id % 5);
    });

    const applyPanelFilters = (product) => {
        const occasionMatch = !selectedOccasion ? true : (Array.isArray(product.occasions) && product.occasions.includes(selectedOccasion));
        const styleMatch = !selectedStyle ? true : product.style === selectedStyle;
        return occasionMatch && styleMatch;
    };

    // Solo mostramos en el filtro los estilos/ocasiones que tienen al menos una prenda publicada
    const activeStyleIds = new Set(allProducts.map((p) => p.style).filter(Boolean));
    const activeOccasionIds = new Set(allProducts.flatMap((p) => Array.isArray(p.occasions) ? p.occasions : []));

    const matchedStores = !isSearching
        ? []
        : stores.filter((store) => {
            const nameMatch = store.name?.toLowerCase().includes(normalizedSearch);
            const vibeMatch = store.vibe?.toLowerCase().includes(normalizedSearch);
            const tagsMatch = Array.isArray(store.tags) && store.tags.some((tag) => tag.toLowerCase().includes(normalizedSearch));
            return nameMatch || vibeMatch || tagsMatch;
        });

    const matchedStoreIds = new Set(matchedStores.map((s) => s.id));

    // Para cada tienda que coincide: total de prendas + selección de "destacados"
    // (usa product.featured si la tienda ya marcó alguno; si no, cae de vuelta a sus primeras prendas)
    const storesWithProducts = matchedStores.map((store) => {
        const allStoreProducts = trendingProducts.filter((p) => p.storeId === store.id);
        const curated = allStoreProducts.filter((p) => p.featured);
        return {
            store,
            totalProductCount: allStoreProducts.length,
            featuredProducts: (curated.length > 0 ? curated : allStoreProducts).slice(0, 5),
        };
    });

    // PRENDAS QUE COINCIDEN POR NOMBRE (excluye las que ya pertenecen a una tienda coincidente)
    const generalMatchedProducts = trendingProducts.filter((product) => {
        if (!product) return false;
        if (!applyPanelFilters(product)) return false;

        if (!isSearching) return true;

        const nameMatch = product.name ? product.name.toLowerCase().includes(normalizedSearch) : false;
        const belongsToMatchedStore = matchedStoreIds.has(product.storeId);
        return nameMatch && !belongsToMatchedStore;
    });

    const showStoresSection = !isFilteringByPanel;
    const visibleProducts = generalMatchedProducts.slice(0, visibleGeneral);
    const hasMoreToShow = visibleGeneral < generalMatchedProducts.length;
    const isFullyExpanded = generalMatchedProducts.length > PAGE_SIZE && !hasMoreToShow;

    const resetAllFilters = () => {
        setSelectedStyle(null);
        setSelectedOccasion(null);
    };

    const mensajeVacio = estado === 'cargando'
        ? 'Cargando catálogo…'
        : estado === 'error'
            ? 'No pudimos cargar el catálogo. Revisa tu conexión e intenta de nuevo.'
            : allProducts.length === 0
                ? 'Todavía no hay tiendas ni prendas publicadas. ¡Vuelve pronto!'
                : isSearching
                    ? `No encontramos prendas relacionadas con «${searchTerm}».`
                    : 'No encontramos prendas con esos filtros.';

    const portada = !isFiltering;

    return (
        <div className="w-full">
            {/* 1. PORTADA EDITORIAL (solo sin búsqueda ni filtros) */}
            {portada && (
                <>
                    <section className="relative h-[72vh] min-h-[440px] max-h-[760px] overflow-hidden bg-tinta">
                        <img
                            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1800&auto=format&fit=crop&q=80"
                            alt="Ropa de tiendas de la zona"
                            className="absolute inset-0 w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 max-w-[1400px] mx-auto px-4 sm:px-6 pb-8 sm:pb-12 text-hueso">
                            <p className="etiqueta mb-3">✦ Lechería · Barcelona · Puerto La Cruz</p>
                            <h1 className="titular text-[56px] sm:text-[96px] lg:text-[128px] max-w-4xl">
                                La moda de tu zona, en tu puerta hoy
                            </h1>
                            <a href="#catalogo" className="inline-block mt-6 etiqueta bg-hueso text-tinta px-5 py-3 hover:bg-cobalto hover:text-white transition">
                                Ver el catálogo
                            </a>
                        </div>
                    </section>

                    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-start">
                        <div className="flex items-start gap-3">
                            <span aria-hidden className="titular text-[64px] leading-none text-cobalto">✦</span>
                            <p className="etiqueta text-gray-500 pt-3">Nuestra promesa</p>
                        </div>
                        <p className="text-[22px] sm:text-[30px] leading-[1.15] font-medium tracking-tight text-tinta">
                            Nacimos de las mejores tiendas y marcas de nuestra zona. Ropa original, nada de reventa de
                            internet, entregada el mismo día por gente de aquí. Cada tienda con su historia, su estilo y
                            reseñas de clientes que de verdad compraron.
                        </p>
                    </section>
                </>
            )}

            {/* 2. TIENDAS */}
            {showStoresSection && !isSearching && stores.length > 0 && (
                <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-14 sm:pb-20 space-y-5">
                    <div className="flex items-end justify-between gap-4 border-b border-tinta/15 pb-3">
                        <h2 className="titular text-[40px] sm:text-[56px]">Nuestras tiendas</h2>
                        <p className="etiqueta text-gray-500">{stores.length} tiendas · desliza →</p>
                    </div>
                    {/* Tira horizontal que se desliza con el dedo o la rueda */}
                    <div className="-mx-4 sm:-mx-6 px-4 sm:px-6 flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:thin]">
                        {stores.map((store) => (
                            <div key={store.id} className="snap-start shrink-0 w-[78%] sm:w-[340px]">
                                <StoreCard store={store} />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Banda editorial */}
            {portada && (
                <section className="border-y border-tinta/15 mb-14 sm:mb-20">
                    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 sm:py-14 grid md:grid-cols-[auto_1fr] gap-6 md:gap-14 items-center">
                        <h2 className="titular text-[56px] sm:text-[88px]">
                            <span aria-hidden className="text-cobalto">✦ </span>Más que ropa
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-6 text-sm text-gray-700">
                            {[
                                ['01', 'Tiendas reales', 'Cada tienda tiene su perfil, su historia y su catálogo con stock real por talla.'],
                                ['02', 'Llega hoy', 'Pides, la tienda confirma y un motorizado te lo lleva el mismo día.'],
                                ['03', 'Reseñas de verdad', 'Solo opina quien compró: cada reseña está ligada a un pedido entregado.'],
                            ].map(([n, t, d]) => (
                                <div key={n} className="space-y-1.5 border-t border-tinta/15 pt-3">
                                    <p className="etiqueta text-cobalto">{n}</p>
                                    <p className="font-semibold text-tinta">{t}</p>
                                    <p className="leading-snug">{d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. CATÁLOGO CON FILTROS */}
            <section id="catalogo" className="max-w-[1400px] mx-auto px-4 sm:px-6 pb-20 scroll-mt-28">
                <div className="flex items-end justify-between gap-4 border-b border-tinta/15 pb-3 mb-6">
                    <h2 className="titular text-[40px] sm:text-[56px]">
                        {isSearching ? 'Resultados' : 'El catálogo'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <p className="etiqueta text-gray-500">{generalMatchedProducts.length} prendas</p>
                        {isFiltering && (
                            <button onClick={resetAllFilters} className="etiqueta text-cobalto hover:underline">Limpiar ↺</button>
                        )}
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
                    <Sidebar
                        selectedStyle={selectedStyle}
                        onSelectStyle={setSelectedStyle}
                        selectedOccasion={selectedOccasion}
                        onSelectOccasion={setSelectedOccasion}
                        onResetAll={resetAllFilters}
                        activeStyleIds={activeStyleIds}
                        activeOccasionIds={activeOccasionIds}
                    />

                    <div className="flex-1 min-w-0 space-y-10">
                        {generalMatchedProducts.length === 0 ? (
                            <p className="py-20 text-center text-sm text-gray-500 border border-tinta/15">{mensajeVacio}</p>
                        ) : (
                            <>
                                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-4">
                                    {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
                                </div>
                                {generalMatchedProducts.length > PAGE_SIZE && (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => setVisibleGeneral(isFullyExpanded ? PAGE_SIZE : visibleGeneral + PAGE_SIZE)}
                                            className="etiqueta border border-tinta px-6 py-3 hover:bg-tinta hover:text-hueso transition"
                                        >
                                            {isFullyExpanded ? 'Mostrar menos' : `Ver más (${generalMatchedProducts.length - visibleGeneral})`}
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {/* Tiendas que coinciden con la búsqueda */}
                        {showStoresSection && isSearching && (
                            <div className="space-y-4 pt-6 border-t border-tinta/15">
                                <h3 className="titular text-[32px]">Tiendas que coinciden</h3>
                                {storesWithProducts.length === 0 ? (
                                    <p className="text-sm text-gray-500">Ninguna tienda coincide con «{searchTerm}».</p>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {storesWithProducts.map(({ store, totalProductCount, featuredProducts }) => (
                                            <StoreCard key={store.id} store={store} wide
                                                productCount={totalProductCount} previewProducts={featuredProducts} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
