// src/pages/Home.jsx
//
// Inicio al estilo DoorDash: lo primero son las prendas y las tiendas
// afiliadas, no la marca (la historia vive en /bienvenida).
//
//   1. «¿Qué buscas hoy?»: fila de ocasiones.
//   2. Tiendas en tu zona (carrusel con flechas).
//   3. Banda para tiendas (vende con nosotros).
//   4. Recién llegado (carrusel).
//   5. Todo el catálogo.
//
// Los filtros (categoría, estilo, ocasión) vienen de la dirección, que es lo
// que cambia el menú lateral.

import { calcularEnvio } from '../lib/tiempoEntrega';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import StoreCard from '../components/StoreCard';
import Carrusel from '../components/Carrusel';
import { useCart } from '../context/CartContext';
import { useCatalogo } from '../context/CatalogoContext';
import { stockTotal } from '../lib/datos';
import { garmentTypes, styleTypes, occasionsList } from '../data/mockData';
import { COMISION } from '../config/marca';

const PAGE_SIZE = 24;

function Titulo({ children, extra }) {
    return (
        <div className="flex items-center justify-between gap-4 mb-3">
            <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-tinta">{children}</h2>
            {extra}
        </div>
    );
}

export default function Home({ currentZone, entrega }) {
    // Envío Express de cada tienda hasta la dirección del cliente (por distancia)
    const destino = entrega || { zonaId: currentZone?.id };
    const envioDe = (s) => { const e = calcularEnvio([s], destino, 'express'); return e.nacional ? undefined : e.usd; };
    const { searchTerm = '' } = useCart();
    const { tiendas: stores, productos: allProducts, estado } = useCatalogo();
    const [params, setParams] = useSearchParams();

    const categoria = params.get('categoria');
    const estilo = params.get('estilo');
    const ocasion = params.get('ocasion');

    const firmaFiltros = `${searchTerm}|${categoria}|${estilo}|${ocasion}`;
    const [paginacion, setPaginacion] = useState({ firma: firmaFiltros, visibles: PAGE_SIZE });
    const visibles = paginacion.firma === firmaFiltros ? paginacion.visibles : PAGE_SIZE;
    const setVisibles = (n) => setPaginacion({ firma: firmaFiltros, visibles: n });

    const busqueda = searchTerm.trim().toLowerCase();
    const buscando = busqueda !== '';
    const filtrando = !!categoria || !!estilo || !!ocasion;
    const portada = !buscando && !filtrando;

    const cambiarFiltro = (clave, valor) => {
        const nuevos = new URLSearchParams(params);
        if (!valor || nuevos.get(clave) === valor) nuevos.delete(clave); else nuevos.set(clave, valor);
        setParams(nuevos);
    };
    const limpiar = () => setParams({});

    const ordenados = [...allProducts].sort((a, b) => {
        const agotadoA = stockTotal(a) === 0;
        const agotadoB = stockTotal(b) === 0;
        if (agotadoA !== agotadoB) return agotadoA ? 1 : -1;
        if (a.isNewStore !== b.isNewStore) return a.isNewStore ? -1 : 1;
        return (b.id % 5) - (a.id % 5);
    });

    const ocasiones = occasionsList.filter((o) => allProducts.some((p) => Array.isArray(p.occasions) && p.occasions.includes(o.id)));

    const tiendasQueCoinciden = buscando
        ? stores.filter((s) =>
            s.name?.toLowerCase().includes(busqueda) ||
            s.vibe?.toLowerCase().includes(busqueda) ||
            (Array.isArray(s.tags) && s.tags.some((t) => t.toLowerCase().includes(busqueda))))
        : [];

    const prendas = ordenados.filter((p) => {
        if (categoria && p.category !== categoria) return false;
        if (estilo && p.style !== estilo) return false;
        if (ocasion && !(Array.isArray(p.occasions) && p.occasions.includes(ocasion))) return false;
        if (buscando) {
            const tienda = stores.find((s) => s.id === p.storeId);
            return p.name?.toLowerCase().includes(busqueda) || tienda?.name?.toLowerCase().includes(busqueda);
        }
        return true;
    });

    const recientes = ordenados.filter((p) => stockTotal(p) > 0).slice(0, 12);
    const prendasDe = (id) => ordenados.filter((p) => p.storeId === id);

    // Nombres de los filtros activos, para el resumen de arriba del catálogo.
    const nombre = (lista, id) => lista.find((x) => x.id === id)?.name || id;
    const activos = [
        categoria && ['categoria', nombre(garmentTypes, categoria)],
        estilo && ['estilo', nombre(styleTypes, estilo)],
        ocasion && ['ocasion', nombre(occasionsList, ocasion)],
    ].filter(Boolean);

    const mensajeVacio = estado === 'cargando'
        ? 'Cargando catálogo…'
        : estado === 'error'
            ? 'No pudimos cargar el catálogo. Revisa tu conexión e intenta de nuevo.'
            : allProducts.length === 0
                ? 'Todavía no hay tiendas ni prendas publicadas. ¡Vuelve pronto!'
                : buscando
                    ? `No encontramos prendas relacionadas con «${searchTerm}».`
                    : 'No encontramos prendas con esos filtros.';

    const verTodo = (destino) => (
        <a href={destino} className="text-[14px] font-bold text-tinta hover:text-cobalto px-1">Ver todo</a>
    );

    return (
        <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-10">

            {/* 1. ¿QUÉ BUSCAS HOY? */}
            {ocasiones.length > 0 && (
                <section>
                    <Titulo>¿Qué buscas hoy?</Titulo>
                    <div className="tira -mx-4 sm:mx-0 px-4 sm:px-0 flex gap-2 overflow-x-auto">
                        {ocasiones.map((o) => {
                            const activa = ocasion === o.id;
                            return (
                                <button
                                    key={o.id}
                                    onClick={() => cambiarFiltro('ocasion', o.id)}
                                    aria-pressed={activa}
                                    className={`shrink-0 h-11 flex items-center gap-2 rounded-full pl-2 pr-4 text-[15px] transition ${activa ? 'bg-cobalto text-white' : 'bg-gray-100 text-tinta hover:bg-gray-200'}`}
                                >
                                    <span aria-hidden className={`w-7 h-7 rounded-full flex items-center justify-center text-base ${activa ? 'bg-white/20' : 'bg-white'}`}>{o.icon}</span>
                                    {o.name}
                                </button>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Resumen de filtros activos */}
            {activos.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                    {activos.map(([clave, texto]) => (
                        <button key={clave} onClick={() => cambiarFiltro(clave, null)}
                            className="h-9 rounded-full bg-indigo-50 text-cobalto px-3.5 text-[14px] font-semibold hover:bg-indigo-100 transition">
                            {texto} ✕
                        </button>
                    ))}
                    <button onClick={limpiar} className="text-[14px] font-semibold text-gray-600 hover:text-tinta underline">Quitar filtros</button>
                </div>
            )}

            {/* 2. TIENDAS */}
            {portada && stores.length > 0 && (
                <Carrusel id="tiendas" titulo={`Tiendas en ${currentZone?.nombre || 'tu zona'}`}>
                    {stores.map((s) => (
                        <div key={s.id} className="snap-start shrink-0 w-[78%] sm:w-[300px]">
                            <StoreCard store={s} tarifa={envioDe(s)} />
                        </div>
                    ))}
                </Carrusel>
            )}

            {/* 3. BANDA PARA TIENDAS (paleta Le Flair) */}
            {portada && (
                <section className="rounded-2xl bg-lavanda overflow-hidden grid sm:grid-cols-[minmax(0,2fr)_3fr] lg:grid-cols-[420px_1fr] items-stretch">
                    <img
                        src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1000&auto=format&fit=crop&q=80"
                        alt="Tienda de ropa"
                        loading="lazy"
                        className="w-full h-44 sm:h-full sm:min-h-[210px] object-cover"
                    />
                    <div className="p-6 sm:px-10 sm:py-8 flex flex-col justify-center gap-2.5">
                        <p className="text-[30px] sm:text-[38px] titular text-tinta">
                            <span className="text-gray-400">¿Tienes una tienda?</span> <span className="text-cobalto">◆</span> Vende aquí
                        </p>
                        <p className="text-[15px] text-gray-600 max-w-md">
                            Publica tu catálogo y recibe pedidos con delivery el mismo día.
                            {COMISION.gratisParaFundadoras && ` Los primeros ${COMISION.mesesGratis} meses sin comisión.`}
                        </p>
                        <Link to="/vender" className="self-start mt-1 bg-cobalto hover:bg-indigo-700 text-white rounded-full px-5 py-2.5 text-[14px] font-bold transition">
                            Quiero vender
                        </Link>
                    </div>
                </section>
            )}

            {/* 4. RECIÉN LLEGADO */}
            {portada && recientes.length > 0 && (
                <Carrusel titulo="Recién llegado" verTodo={verTodo('#catalogo')}>
                    {recientes.map((p) => (
                        <div key={p.id} className="snap-start shrink-0 w-[46%] sm:w-[220px]">
                            <ProductCard product={p} />
                        </div>
                    ))}
                </Carrusel>
            )}

            {/* Tiendas que coinciden con la búsqueda */}
            {buscando && tiendasQueCoinciden.length > 0 && (
                <section>
                    <Titulo>Tiendas</Titulo>
                    <div className="escalonado grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {tiendasQueCoinciden.map((s) => {
                            const suyas = prendasDe(s.id);
                            const destacadas = suyas.filter((p) => p.featured);
                            return (
                                <StoreCard key={s.id} store={s} tarifa={envioDe(s)}
                                    productCount={suyas.length} previewProducts={destacadas.length ? destacadas : suyas} />
                            );
                        })}
                    </div>
                </section>
            )}

            {/* 5. CATÁLOGO */}
            <section id="catalogo" className="scroll-mt-24">
                <Titulo extra={<span className="text-[14px] text-gray-500">{prendas.length} prendas</span>}>
                    {buscando ? 'Resultados' : filtrando ? activos.map((a) => a[1]).join(' · ') : 'Todo el catálogo'}
                </Titulo>
                {prendas.length === 0 && estado === 'cargando' ? (
                    // Mientras carga: tarjetas grises con brillo, del mismo tamaño que las reales
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-7" aria-label={mensajeVacio} role="status">
                        {Array.from({ length: 8 }, (_, i) => (
                            <div key={i} className="space-y-2">
                                <div className="esqueleto aspect-[4/5] rounded-xl" />
                                <div className="esqueleto h-3.5 w-3/4 rounded" />
                                <div className="esqueleto h-3.5 w-1/3 rounded" />
                            </div>
                        ))}
                    </div>
                ) : prendas.length === 0 ? (
                    <p className="animate-fade-in py-20 text-center text-[15px] text-gray-500 bg-white rounded-2xl">{mensajeVacio}</p>
                ) : (
                    <div className="space-y-8">
                        <div className="escalonado grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-7">
                            {prendas.slice(0, visibles).map((p) => <ProductCard key={p.id} product={p} />)}
                        </div>
                        {prendas.length > visibles && (
                            <div className="flex justify-center">
                                <button onClick={() => setVisibles(visibles + PAGE_SIZE)}
                                    className="rounded-full bg-gray-100 hover:bg-gray-200 px-6 py-3 text-[14px] font-bold transition">
                                    Ver más ({prendas.length - visibles})
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}
