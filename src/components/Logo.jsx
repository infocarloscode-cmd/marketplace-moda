// src/components/Logo.jsx
//
// Logo de Percha: «Percha» en cursiva con la raya que termina en el gancho
// de una percha. Son SVG con las letras convertidas en trazos, así que se ve
// nítido a cualquier tamaño. La altura se controla con className (h-8, h-10…).
//
// Isotipo: la «P» colgando de un gancho de percha. Se usa donde el logo
// completo queda muy pequeño (barra superior en el teléfono, avisos, íconos).

import logoCobalto from '../assets/marca/logo-cobalto.svg';
import logoBlanco from '../assets/marca/logo-blanco.svg';
import logoTinta from '../assets/marca/logo-tinta.svg';
import isoCobalto from '../assets/marca/isotipo-cobalto.svg';
import isoBlanco from '../assets/marca/isotipo-blanco.svg';
import isoTinta from '../assets/marca/isotipo-tinta.svg';
import { MARCA } from '../config/marca';

const COLORES = { cobalto: logoCobalto, blanco: logoBlanco, tinta: logoTinta };
const ISOTIPOS = { cobalto: isoCobalto, blanco: isoBlanco, tinta: isoTinta };

export default function Logo({ color = 'cobalto', className = 'h-9' }) {
    return (
        <img
            src={COLORES[color] || logoCobalto}
            alt={MARCA.nombre}
            className={`w-auto select-none ${className}`}
            draggable={false}
        />
    );
}

// Isotipo suelto (sin fondo), por ejemplo sobre una foto o un fondo claro.
export function Isotipo({ color = 'cobalto', className = 'h-9', alt = MARCA.nombre }) {
    return (
        <img
            src={ISOTIPOS[color] || isoCobalto}
            alt={alt}
            className={`w-auto select-none ${className}`}
            draggable={false}
        />
    );
}

// Isotipo blanco dentro de un cuadro cobalto redondeado, igual que el ícono de la app.
// El tamaño se controla con className (w-9 h-9, w-12 h-12…).
export function InsigniaIsotipo({ className = 'w-9 h-9', alt = MARCA.nombre }) {
    return (
        <span
            className={`inline-flex items-center justify-center rounded-[28%] bg-gradient-to-br from-[#5230f5] via-cobalto to-[#2a0bb0] shrink-0 ${className}`}
            role="img"
            aria-label={alt}
        >
            <img src={isoBlanco} alt="" className="w-[62%] h-[62%] object-contain select-none" draggable={false} />
        </span>
    );
}
