// src/components/Logo.jsx
//
// Logo de Percha: «Percha» en cursiva con la raya que termina en el gancho
// de una percha. Son SVG con las letras convertidas en trazos, así que se ve
// nítido a cualquier tamaño. La altura se controla con className (h-8, h-10…).

import logoCobalto from '../assets/marca/logo-cobalto.svg';
import logoBlanco from '../assets/marca/logo-blanco.svg';
import logoTinta from '../assets/marca/logo-tinta.svg';
import { MARCA } from '../config/marca';

const COLORES = { cobalto: logoCobalto, blanco: logoBlanco, tinta: logoTinta };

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
