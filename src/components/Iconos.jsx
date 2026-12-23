// src/components/Iconos.jsx
//
// Íconos de línea (SVG) para usar en lugar de emojis: se ven iguales en todos
// los teléfonos y heredan el color del texto (currentColor).

const base = {
    viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8,
    strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
};

export function IconoBolsa({ className = 'w-5 h-5' }) {
    return (
        <svg {...base} className={className}>
            <path d="M5 8h14l-1 12.2a1 1 0 0 1-1 .8H7a1 1 0 0 1-1-.8L5 8Z" />
            <path d="M9 10V7a3 3 0 0 1 6 0v3" />
        </svg>
    );
}

export function IconoCorazon({ className = 'w-5 h-5', lleno = false }) {
    return (
        <svg {...base} className={className} fill={lleno ? 'currentColor' : 'none'}>
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
        </svg>
    );
}
