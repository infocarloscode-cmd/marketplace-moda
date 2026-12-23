// src/components/Carrusel.jsx
//
// Fila deslizable con título, «Ver todo» y flechas ‹ ›, como en DoorDash.

import { useRef } from 'react';

export default function Carrusel({ titulo, verTodo, children, id }) {
    const tira = useRef(null);
    const mover = (dir) => {
        const el = tira.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8 });
    };

    return (
        <section id={id} className="scroll-mt-24">
            <div className="flex items-center justify-between gap-4 mb-3">
                <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-tinta">{titulo}</h2>
                <div className="flex items-center gap-2 shrink-0">
                    {verTodo}
                    <button onClick={() => mover(-1)} aria-label="Anterior"
                        className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 items-center justify-center transition">‹</button>
                    <button onClick={() => mover(1)} aria-label="Siguiente"
                        className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 items-center justify-center transition">›</button>
                </div>
            </div>
            <div ref={tira} className="tira -mx-4 sm:mx-0 px-4 sm:px-0 scroll-px-4 sm:scroll-px-0 flex gap-4 overflow-x-auto snap-x">
                {children}
            </div>
        </section>
    );
}
