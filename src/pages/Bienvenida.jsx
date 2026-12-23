// src/pages/Bienvenida.jsx
//
// Página de entrada: arriba la portada para poner la dirección o entrar con
// cuenta (estilo DoorDash); al bajar, quiénes somos, con la composición de la
// referencia de Le Flair Studios:
//   1. Portada de entrada (PortadaEntrega).
//   2. Frase en dos tonos con el rombo ◆.
//   3. Dos fotos grandes lado a lado con rótulo y botón blanco.
//   4. «Destacado»: 4 prendas.
//   5. «Tiendas fundadoras»: 4 tiendas.
//   6. Comunidad: texto a la izquierda, tira de fotos y foto grande.
//   7. Marca en dos tonos + texto corto y botón, y una foto panorámica.
//   8. Nuestros objetivos: 1. 2. 3. con foto y título.
//
// Las fotos salen del catálogo real cuando hay; si no, de unas genéricas.

import { Link } from 'react-router-dom';
import Precio from '../components/Precio';
import PortadaEntrega from '../components/PortadaEntrega';
import { useCatalogo } from '../context/CatalogoContext';
import { stockTotal } from '../lib/datos';
import { MARCA, COMISION } from '../config/marca';
import Logo from '../components/Logo';

const U = (id) => `https://images.unsplash.com/${id}?w=1600&auto=format&fit=crop&q=80`;
const FOTOS = {
    tiendaA: U('photo-1441986300917-64674bd600d8'),
    tiendaB: U('photo-1567401893414-76b7b1e5a7a5'),
    comunidad: U('photo-1483985988355-763728e1935b'),
    panoramica: U('photo-1490481651871-ab68de25d43d'),
    objetivo1: U('photo-1523381210434-271e8be1f52b'),
    objetivo2: U('photo-1489987707025-afc232f7ea0f'),
    objetivo3: U('photo-1558769132-cb1aea458c5e'),
};

// Botón rectangular violeta, como en la referencia.
function BotonVioleta({ to, children }) {
    return (
        <Link to={to} className="inline-block bg-cobalto hover:bg-indigo-700 text-white text-[13px] font-semibold px-5 py-2.5 rounded-[3px] transition">
            {children}
        </Link>
    );
}

// Encabezado de sección: título grande a la izquierda, botón a la derecha.
function Cabecera({ titulo, boton }) {
    return (
        <div className="flex items-end justify-between gap-4 px-4 sm:px-8 pt-14 sm:pt-20 pb-6">
            <h2 className="titular text-[40px] sm:text-[56px] text-tinta">{titulo}</h2>
            {boton}
        </div>
    );
}

export default function Bienvenida({ entrega, onEntrega }) {
    const { tiendas, productos } = useCatalogo();

    const disponibles = productos.filter((p) => stockTotal(p) > 0);
    // Una prenda por tienda (la primera destacada de cada una), para mostrar variedad
    const destacadas = [];
    for (const t of tiendas) {
        const delaTienda = disponibles.filter((p) => p.storeId === t.id);
        const p = delaTienda.find((x) => x.featured) || delaTienda[0];
        if (p) destacadas.push(p);
        if (destacadas.length === 4) break;
    }
    const fundadoras = (tiendas.filter((t) => t.founder).length >= 4 ? tiendas.filter((t) => t.founder) : tiendas).slice(0, 4);
    const fotosTiendas = tiendas.map((t) => t.banner || t.image).filter(Boolean);
    const foto = (i, respaldo) => fotosTiendas[i] || respaldo;

    const objetivos = [
        ['Tiendas reales y ropa original', 'Solo marcas nacionales y tiendas de la zona. Nada de reventa de internet.', FOTOS.objetivo1],
        ['En tu puerta el mismo día', 'La tienda confirma tu pedido y un motorizado de aquí te lo lleva hoy.', FOTOS.objetivo2],
        ['Reseñas de verdad', 'Solo opina quien compró: cada reseña está ligada a un pedido entregado.', FOTOS.objetivo3],
    ];

    return (
        <div className="bg-hueso text-tinta">

            {/* 1. PORTADA DE ENTRADA */}
            <PortadaEntrega entrega={entrega} onListo={onEntrega} />

            {/* 2. FRASE EN DOS TONOS */}
            <section className="bg-lavanda px-4 sm:px-8 py-10 sm:py-14">
                <p className="titular text-[34px] sm:text-[52px] max-w-4xl">
                    <span className="text-gray-400">Apoya lo de aquí</span> <span className="text-cobalto">◆</span> Viste
                    original, sin salir de casa
                </p>
            </section>

            {/* 3. DOS FOTOS GRANDES */}
            <section className="grid sm:grid-cols-2">
                {[
                    ['Tiendas con historia, estilo y stock real por talla', foto(0, FOTOS.tiendaA), '/', 'Ver tiendas'],
                    ['Marcas nacionales, nada de reventa', foto(1, FOTOS.tiendaB), '/', 'Comprar ahora'],
                ].map(([rotulo, img, to, boton]) => (
                    <div key={rotulo} className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden bg-tinta">
                        <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
                        <p className="absolute top-4 left-4 right-4 max-w-[260px] text-white text-[11px] font-semibold uppercase leading-snug tracking-[0.04em]">{rotulo}</p>
                        <Link to={to} className="absolute inset-x-4 bottom-4 bg-white/95 hover:bg-white text-tinta text-center text-[13px] font-semibold py-3 rounded-[3px] transition">
                            {boton}
                        </Link>
                    </div>
                ))}
            </section>

            {/* 4. DESTACADO */}
            {destacadas.length > 0 && (
                <section className="bg-lavanda">
                    <Cabecera titulo="Destacado" boton={<BotonVioleta to="/">Todo el catálogo</BotonVioleta>} />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-300/60">
                        {destacadas.map((p) => {
                            const tienda = tiendas.find((t) => t.id === p.storeId);
                            return (
                                <Link key={p.id} to={tienda ? `/tienda/${tienda.slug || tienda.id}` : '/'} className="bg-gray-100 group">
                                    <div className="aspect-[4/5] overflow-hidden bg-gray-200">
                                        <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" />
                                    </div>
                                    <div className="px-3 py-2.5">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.04em] text-gray-500 truncate">{tienda?.name || ''}</p>
                                        <div className="flex items-baseline justify-between gap-2">
                                            <p className="text-[13px] font-semibold truncate">{p.name}</p>
                                            <Precio usd={p.price} className="text-[12px] text-gray-600 shrink-0" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* 5. TIENDAS FUNDADORAS */}
            {fundadoras.length > 0 && (
                <section className="bg-lavanda pb-px">
                    <Cabecera titulo="Tiendas fundadoras" boton={<BotonVioleta to="/#tiendas">Ver tiendas</BotonVioleta>} />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-300/60">
                        {fundadoras.map((t) => (
                            <Link key={t.id} to={`/tienda/${t.slug || t.id}`} className="bg-gray-100 group">
                                <div className="aspect-[4/5] overflow-hidden bg-gray-200">
                                    <img src={t.banner || t.image || FOTOS.tiendaA} alt={t.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" />
                                </div>
                                <div className="px-3 py-2.5">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.04em] text-gray-500 truncate">{t.zone || 'Tienda'}</p>
                                    <div className="flex items-baseline justify-between gap-2">
                                        <p className="text-[13px] font-semibold truncate">{t.name}</p>
                                        <p className="text-[12px] text-gray-600 shrink-0">{t.rating != null ? `★ ${t.rating.toFixed(1)}` : 'Nueva'}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* 6. COMUNIDAD (para tiendas) */}
            <section className="px-4 sm:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-start">
                <div className="space-y-4 max-w-md">
                    <h2 className="titular text-[40px] sm:text-[56px]">Únete como tienda</h2>
                    <p className="text-[14px] text-gray-600 leading-relaxed">
                        Creemos que las tiendas de nuestra zona merecen la misma vitrina que las grandes marcas.
                        Tu catálogo, tu historia y tus reseñas en un solo lugar, y nosotros llevamos los pedidos
                        el mismo día.
                        {COMISION.gratisParaFundadoras && ` Las tiendas fundadoras no pagan comisión los primeros ${COMISION.mesesGratis} meses.`}
                    </p>
                    <BotonVioleta to="/vender">Vende con nosotros</BotonVioleta>
                </div>
                <div className="grid grid-cols-[72px_1fr] sm:grid-cols-[96px_1fr] gap-3">
                    <div className="space-y-3">
                        {[foto(5, FOTOS.tiendaA), foto(6, FOTOS.tiendaB), foto(7, FOTOS.objetivo1), foto(8, FOTOS.objetivo2)].map((src, i) => (
                            <img key={i} src={src} alt="" loading="lazy" className="w-full aspect-[3/4] object-cover" />
                        ))}
                    </div>
                    <img src={FOTOS.comunidad} alt="Compras en tiendas de la zona" loading="lazy" className="w-full h-full min-h-[320px] object-cover" />
                </div>
            </section>

            {/* 7. MARCA + PANORÁMICA */}
            <section className="bg-gray-100">
                <div className="px-4 sm:px-8 pt-14 sm:pt-20 pb-6 grid lg:grid-cols-2 gap-6 items-end">
                    <h2 className="titular text-[40px] sm:text-[56px]">
                        <Logo color="cobalto" className="h-14 sm:h-20 mb-2" />
                        Elige <span className="text-cobalto">◆</span> lo de aquí
                    </h2>
                    <div className="space-y-4 lg:max-w-sm lg:justify-self-end">
                        <p className="text-[13px] font-medium leading-snug">
                            Comprar en {MARCA.nombre} es más que comprar ropa: es mover la economía de tu zona y
                            recibir prendas originales sin esperar semanas.
                        </p>
                        <BotonVioleta to="/">Comprar todo</BotonVioleta>
                    </div>
                </div>
                <img src={FOTOS.panoramica} alt="" loading="lazy" className="w-full h-[52vh] min-h-[300px] object-cover" />
            </section>

            {/* 8. NUESTROS OBJETIVOS */}
            <section className="bg-gray-100 px-4 sm:px-8 pt-14 sm:pt-20 pb-16">
                <h2 className="titular text-[40px] sm:text-[56px] mb-8">Nuestros objetivos</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                    {objetivos.map(([titulo, texto, img], i) => (
                        <div key={titulo}>
                            <p className="titular text-[32px] border-y border-gray-300 py-2 mb-3">{i + 1}.</p>
                            <img src={img} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover" />
                            <p className="text-[18px] font-medium mt-3">{titulo}</p>
                            <p className="text-[14px] text-gray-600 mt-1">{texto}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
