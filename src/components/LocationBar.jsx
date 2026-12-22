// src/components/LocationBar.jsx
//
// Cinta negra superior: mensajes que se desplazan (estilo editorial) y el
// selector de zona de entrega.

import { useState } from 'react';
import { ZONAS } from '../config/marca';

const MENSAJES = [
    'Entrega el mismo día',
    'Solo marcas nacionales y ropa original',
    'Lechería · Barcelona · Puerto La Cruz',
    'Cambio de talla fácil',
    'Reseñas solo de compras verificadas',
];

export default function LocationBar({ currentZone, onChangeZone }) {
    const [isOpen, setIsOpen] = useState(false);
    // La cinta se repite dos veces para que el desplazamiento sea continuo
    const cinta = [...MENSAJES, ...MENSAJES];

    return (
        <div className="bg-tinta text-hueso border-b border-white/10">
            <div className="flex items-stretch h-8 text-[11px]">
                <div className="relative flex-1 overflow-hidden">
                    <div className="cinta absolute inset-y-0 left-0 flex items-center whitespace-nowrap">
                        {cinta.map((m, i) => (
                            <span key={i} className="etiqueta px-6 flex items-center gap-6">
                                <span aria-hidden className="text-[10px]">✦</span>{m}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative shrink-0 border-l border-white/15">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="h-full px-3 sm:px-4 etiqueta flex items-center gap-2 hover:bg-white/10 transition"
                        aria-expanded={isOpen}
                    >
                        <span className="hidden sm:inline text-white/60">Entregar en</span>
                        <span>{currentZone.nombre}</span>
                        <span aria-hidden className="text-[9px]">▼</span>
                    </button>

                    {isOpen && (
                        <div className="absolute right-0 top-full mt-1 w-72 max-w-[90vw] bg-hueso text-tinta border border-tinta shadow-2xl p-1 z-50">
                            <span className="etiqueta text-gray-500 px-3 py-2 block">Zona de entrega</span>
                            {ZONAS.map((zone) => (
                                <button
                                    key={zone.id}
                                    onClick={() => { onChangeZone(zone); setIsOpen(false); }}
                                    className={`w-full text-left px-3 py-2.5 text-xs flex items-center justify-between transition ${currentZone.id === zone.id ? 'bg-tinta text-hueso' : 'hover:bg-white'}`}
                                >
                                    <div>
                                        <p className="font-semibold">{zone.nombre}</p>
                                        <p className={`text-[10px] ${currentZone.id === zone.id ? 'text-white/60' : 'text-gray-500'}`}>
                                            {zone.tiempo} · delivery ${zone.tarifa.toFixed(2)}
                                        </p>
                                    </div>
                                    {currentZone.id === zone.id && <span aria-hidden>✦</span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
