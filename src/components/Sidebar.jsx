// src/components/Sidebar.jsx
//
// Filtros del catálogo como un índice editorial: listas de texto, la opción
// activa en negro con un destello ✦.

import { useState } from 'react';
import { styleTypes, occasionsList } from '../data/mockData';

function Bloque({ titulo, opciones, activa, onElegir }) {
    return (
        <div className="space-y-2">
            <p className="etiqueta text-gray-500">{titulo}</p>
            <ul className="space-y-0.5">
                {opciones.map((op) => {
                    const esActiva = activa === op.id;
                    return (
                        <li key={op.id}>
                            <button
                                onClick={() => onElegir(esActiva ? null : op.id)}
                                aria-pressed={esActiva}
                                className={`w-full text-left py-1.5 text-sm flex items-center gap-2 transition ${esActiva ? 'text-tinta font-semibold' : 'text-gray-600 hover:text-tinta'}`}
                            >
                                <span aria-hidden className={`text-[10px] w-3 ${esActiva ? 'text-cobalto' : 'text-transparent'}`}>✦</span>
                                <span className="truncate">{op.name}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function Sidebar({
    selectedStyle,
    onSelectStyle,
    selectedOccasion,
    onSelectOccasion,
    onResetAll,
    activeStyleIds = new Set(),
    activeOccasionIds = new Set(),
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const activos = [!!selectedStyle, !!selectedOccasion].filter(Boolean).length;

    const estilos = styleTypes.filter((st) => activeStyleIds.has(st.id));
    const ocasiones = occasionsList.filter((occ) => activeOccasionIds.has(occ.id));

    // Sin ninguna prenda publicada todavía no hay nada que filtrar
    if (estilos.length === 0 && ocasiones.length === 0) return null;

    return (
        <aside className="w-full lg:w-60 shrink-0 self-start lg:sticky lg:top-24 border-b lg:border-b-0 border-tinta/15">
            {/* Botón de filtros (solo teléfono) */}
            <button
                onClick={() => setMobileOpen((abierto) => !abierto)}
                className="lg:hidden w-full flex items-center justify-between py-3 etiqueta text-tinta"
                aria-expanded={mobileOpen}
            >
                <span>Filtrar{activos > 0 && <span className="text-cobalto"> ({activos})</span>}</span>
                <span aria-hidden className={`transition-transform ${mobileOpen ? 'rotate-45' : ''}`}>+</span>
            </button>

            <div className={`${mobileOpen ? 'block' : 'hidden'} lg:block pb-6 lg:pb-0 space-y-7`}>
                <div className="hidden lg:flex items-center justify-between">
                    <p className="etiqueta text-tinta">Filtrar</p>
                    {activos > 0 && (
                        <button onClick={onResetAll} className="etiqueta text-cobalto hover:underline">Limpiar</button>
                    )}
                </div>
                {activos > 0 && (
                    <button onClick={onResetAll} className="lg:hidden etiqueta text-cobalto">Limpiar filtros</button>
                )}

                {estilos.length > 0 && (
                    <Bloque titulo="Estilo" opciones={estilos} activa={selectedStyle} onElegir={onSelectStyle} />
                )}
                {ocasiones.length > 0 && (
                    <Bloque titulo="Ocasión" opciones={ocasiones} activa={selectedOccasion} onElegir={onSelectOccasion} />
                )}
            </div>
        </aside>
    );
}
