// src/components/Footer.jsx
//
// Pie grande al estilo editorial: marca enorme en serif condensada, columnas
// de enlaces en mayúsculas pequeñas y la promesa de la plataforma.

import { Link } from 'react-router-dom';
import { MARCA } from '../config/marca';

const COLUMNAS = [
    ['Comprar', [['/', 'Catálogo'], ['/favoritos', 'Favoritos'], ['/cart', 'Bolsa'], ['/pedido', 'Sigue tu pedido']]],
    ['Tiendas', [['/vender', 'Vende con nosotros'], ['/dashboard', 'Panel de tienda']]],
    ['Legal', [['/legal/cambios', 'Cambios y devoluciones'], ['/legal/terminos', 'Términos y condiciones'], ['/legal/privacidad', 'Privacidad']]],
];

export default function Footer() {
    return (
        <footer className="bg-hueso text-tinta border-t border-tinta mt-10 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 pb-8 space-y-12">
                <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
                    <div className="space-y-4 max-w-sm">
                        <p className="etiqueta text-gray-500">Nuestra promesa</p>
                        <ul className="space-y-1.5 text-sm">
                            {['Solo marcas nacionales y ropa original', 'Entrega el mismo día en tu zona', 'Reseñas solo de compras verificadas', 'Cambio de talla fácil'].map((t) => (
                                <li key={t} className="flex gap-2"><span aria-hidden className="text-cobalto">✦</span>{t}</li>
                            ))}
                        </ul>
                    </div>
                    {COLUMNAS.map(([titulo, enlaces]) => (
                        <div key={titulo} className="space-y-3">
                            <p className="etiqueta text-gray-500">{titulo}</p>
                            <ul className="space-y-2 text-sm">
                                {enlaces.map(([to, texto]) => (
                                    <li key={to}><Link to={to} className="hover:text-cobalto transition">{texto}</Link></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Marca gigante */}
                <Link to="/" className="block titular text-[15vw] lg:text-[200px] whitespace-nowrap leading-[0.8] tracking-tight select-none" aria-label="Inicio">
                    <span aria-hidden className="text-cobalto text-[0.4em] align-top">✦</span>{MARCA.nombre}
                </Link>

                <div className="flex flex-wrap items-center justify-between gap-3 etiqueta text-gray-500 border-t border-tinta/15 pt-4">
                    <p>© {new Date().getFullYear()} {MARCA.nombre} · Todos los derechos reservados</p>
                    <p>Lechería · Barcelona · Puerto La Cruz</p>
                </div>
            </div>
        </footer>
    );
}
