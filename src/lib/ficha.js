// src/lib/ficha.js
//
// Ficha técnica de cada prenda: tela, calce, cuidados y la tabla de medidas
// por talla. Es lo que le permite al cliente saber, desde su casa, si la
// prenda le va a quedar, sin tener que escribirle a la tienda.
//
// Las medidas son de la PRENDA (no del cuerpo), en centímetros, tomadas con
// la prenda estirada sobre una mesa. Los contornos (pecho, cintura, cadera)
// se dan completos, o sea, el ancho de lado a lado multiplicado por 2.

// ---------------------------------------------------------------------------
// Qué medidas lleva cada tipo de prenda
// ---------------------------------------------------------------------------

// Cada medida: id, nombre corto y cómo se toma (se muestra como ayuda).
const M = {
    hombro: { nombre: 'Hombro', como: 'De la costura de un hombro a la del otro, por la espalda.' },
    pecho: { nombre: 'Pecho', como: 'Contorno: de axila a axila, multiplicado por 2.' },
    largo: { nombre: 'Largo', como: 'Desde el punto más alto del hombro hasta el borde de abajo.' },
    manga: { nombre: 'Manga', como: 'Desde la costura del hombro hasta el puño.' },
    busto: { nombre: 'Busto', como: 'Contorno: de axila a axila, multiplicado por 2.' },
    cintura: { nombre: 'Cintura', como: 'Contorno: de lado a lado de la pretina, multiplicado por 2.' },
    cadera: { nombre: 'Cadera', como: 'Contorno: en la parte más ancha, multiplicado por 2.' },
    tiro: { nombre: 'Tiro', como: 'De la costura de la entrepierna al borde de la pretina, por delante.' },
    entrepierna: { nombre: 'Entrepierna', como: 'Por dentro de la pierna, de la entrepierna al ruedo.' },
    largoPantalon: { nombre: 'Largo', como: 'Por fuera, del borde de la pretina al ruedo.' },
    ruedo: { nombre: 'Ruedo', como: 'Contorno de la bota del pantalón.' },
    largoFalda: { nombre: 'Largo', como: 'Del borde de la pretina al borde de abajo.' },
    plantilla: { nombre: 'Plantilla', como: 'Largo interno del zapato, del talón a la punta.' },
    contorno: { nombre: 'Contorno', como: 'Contorno interno de la cabeza.' },
    ala: { nombre: 'Visera / ala', como: 'Desde el borde de la copa hasta la punta.' },
    alto: { nombre: 'Alto', como: 'De la base a la parte de arriba, sin contar el asa.' },
    ancho: { nombre: 'Ancho', como: 'De lado a lado.' },
    fondo: { nombre: 'Fondo', como: 'Profundidad, de adelante hacia atrás.' },
    asa: { nombre: 'Asa o correa', como: 'Largo máximo del asa o correa.' },
    largoCorrea: { nombre: 'Largo', como: 'De la hebilla a la punta.' },
    anchoCorrea: { nombre: 'Ancho', como: 'Ancho de la cinta.' },
    anchoMontura: { nombre: 'Ancho montura', como: 'De un extremo al otro del frente.' },
    lente: { nombre: 'Lente', como: 'Ancho de cada cristal.' },
    puente: { nombre: 'Puente', como: 'Separación entre los dos cristales.' },
    varilla: { nombre: 'Varilla', como: 'Largo de la patilla.' },
};

// Grupos de medidas. Cada categoría de la tienda cae en uno.
export const GRUPOS = {
    superior: { nombre: 'Parte de arriba', medidas: ['hombro', 'pecho', 'largo', 'manga'] },
    pantalon: { nombre: 'Pantalón', medidas: ['cintura', 'cadera', 'tiro', 'entrepierna', 'largoPantalon', 'ruedo'] },
    falda: { nombre: 'Falda o short', medidas: ['cintura', 'cadera', 'largoFalda'] },
    vestido: { nombre: 'Vestido o enterizo', medidas: ['busto', 'cintura', 'cadera', 'largo'] },
    playa: { nombre: 'Traje de baño', medidas: ['busto', 'cintura', 'cadera'] },
    calzado: { nombre: 'Calzado', medidas: ['plantilla'] },
    gorra: { nombre: 'Gorra o sombrero', medidas: ['contorno', 'ala'] },
    bolso: { nombre: 'Bolso o mochila', medidas: ['alto', 'ancho', 'fondo', 'asa'] },
    correa: { nombre: 'Correa', medidas: ['largoCorrea', 'anchoCorrea'] },
    lentes: { nombre: 'Lentes', medidas: ['anchoMontura', 'lente', 'puente', 'varilla'] },
    billetera: { nombre: 'Billetera', medidas: ['alto', 'ancho'] },
    sinMedidas: { nombre: 'Sin medidas', medidas: [] },
};

export const medida = (id) => M[id];

// Grupo según la categoría y, en accesorios, según el nombre de la prenda.
export function grupoPorCategoria(categoria, nombre = '') {
    const n = nombre.toLowerCase();
    switch (categoria) {
        case 'Camisetas': case 'Camisas': case 'Hoodies': case 'Chaquetas': return 'superior';
        case 'Pantalones': return 'pantalon';
        case 'Faldas': return 'falda';
        case 'Vestidos': return 'vestido';
        case 'Playa': return /short/.test(n) ? 'falda' : 'playa';
        case 'Calzado': return 'calzado';
        case 'Gorras': return 'gorra';
        case 'Medias': return 'sinMedidas';
        case 'Accesorios':
            if (/lente/.test(n)) return 'lentes';
            if (/correa|cintur/.test(n)) return 'correa';
            if (/billetera|cartera de mano/.test(n)) return 'billetera';
            return 'bolso';
        default: return 'superior';
    }
}

// Las prendas de talla única (bolsos, lentes…) tienen una sola fila de medidas.

// ---------------------------------------------------------------------------
// Opciones de la ficha (lo que la tienda elige con un toque)
// ---------------------------------------------------------------------------

export const OPCIONES = {
    calce: ['Ajustado', 'Regular', 'Holgado', 'Oversize'],
    elasticidad: ['No estira', 'Estira poco', 'Estira bastante'],
    grosor: ['Ligera', 'Media', 'Gruesa'],
    transparencia: ['No transparenta', 'Transparenta un poco', 'Transparente'],
    forro: ['Sin forro', 'Con forro'],
    origen: ['Marca venezolana', 'Importada original', 'Hecha a mano'],
};

export const CUIDADOS = [
    'Lavar a mano',
    'Lavadora en frío',
    'No usar secadora',
    'Secar a la sombra',
    'Planchar a temperatura baja',
    'No planchar',
    'No usar cloro',
    'Lavar al revés',
    'Lavado en seco',
    'Limpiar con paño húmedo',
    'No mojar',
];

// Etiquetas de los rasgos que se muestran como fichas en la prenda.
export const RASGOS = [
    ['calce', 'Calce'],
    ['elasticidad', 'Elasticidad'],
    ['grosor', 'Grosor'],
    ['transparencia', 'Transparencia'],
    ['forro', 'Forro'],
    ['origen', 'Origen'],
];

export function fichaVacia() {
    return {
        tela: '', color: '', calce: '', elasticidad: '', grosor: '', transparencia: '', forro: '', origen: '',
        cuidados: [], modelo: { altura: '', talla: '' }, medidas: {},
    };
}

// ¿Tiene la ficha datos suficientes para mostrarse?
export const fichaTieneDatos = (f) => !!f && (
    !!f.tela || RASGOS.some(([k]) => f[k]) || Object.keys(f.medidas || {}).length > 0
);

/**
 * Revisa que la ficha esté completa antes de publicar. Devuelve el texto del
 * primer problema o null si todo está bien.
 */
export function validarFicha(ficha, grupo, tallasConStock) {
    if (!ficha.tela.trim()) return 'Indica la tela o composición (ej. 100 % algodón).';
    const campos = GRUPOS[grupo]?.medidas || [];
    if (['superior', 'pantalon', 'falda', 'vestido', 'playa'].includes(grupo) && !ficha.calce) {
        return 'Indica el calce: ajustado, regular, holgado u oversize.';
    }
    for (const talla of tallasConStock) {
        for (const c of campos) {
            const v = Number(String(ficha.medidas?.[talla]?.[c] ?? '').replace(',', '.'));
            if (!(v > 0)) return `Falta la medida «${M[c].nombre}» de la talla ${talla}.`;
        }
    }
    return null;
}

// Deja solo números válidos en las medidas (redondeados a medio centímetro).
export function limpiarFicha(ficha) {
    const medidas = {};
    for (const [talla, fila] of Object.entries(ficha.medidas || {})) {
        const limpia = {};
        for (const [c, v] of Object.entries(fila || {})) {
            const n = Math.round(Number(String(v).replace(',', '.')) * 2) / 2;
            if (n > 0) limpia[c] = n;
        }
        if (Object.keys(limpia).length) medidas[talla] = limpia;
    }
    const altura = Number(String(ficha.modelo?.altura || '').replace(',', '.'));
    return {
        ...ficha,
        tela: ficha.tela.trim(),
        color: (ficha.color || '').trim(),
        medidas,
        modelo: altura > 0 && ficha.modelo?.talla ? { altura, talla: ficha.modelo.talla } : null,
    };
}

// ---------------------------------------------------------------------------
// Fichas de ejemplo para la demo (siempre iguales para la misma prenda)
// ---------------------------------------------------------------------------

// Valores de la talla más pequeña y cuánto suben por talla.
const BASE = {
    superior: { hombro: [42, 2], pecho: [96, 6], largo: [68, 2], manga: [20, 1] },
    superiorLarga: { hombro: [42, 2], pecho: [98, 6], largo: [70, 2], manga: [60, 1.5] },
    superiorOversize: { hombro: [52, 2], pecho: [112, 6], largo: [70, 2], manga: [56, 1] },
    top: { hombro: [30, 1], pecho: [72, 6], largo: [30, 1], manga: [0, 0] },
    pantalon: { cintura: [72, 5], cadera: [96, 5], tiro: [26, 1], entrepierna: [78, 0], largoPantalon: [102, 1], ruedo: [38, 1] },
    falda: { cintura: [64, 5], cadera: [92, 5], largoFalda: [45, 1] },
    short: { cintura: [74, 5], cadera: [100, 5], largoFalda: [40, 1] },
    vestido: { busto: [84, 5], cintura: [66, 5], cadera: [92, 5], largo: [95, 1.5] },
    playa: { busto: [80, 5], cintura: [62, 5], cadera: [88, 5] },
    calzado: { plantilla: [24, 0.65] },
    gorra: { contorno: [57, 0], ala: [7, 0] },
    sombrero: { contorno: [57, 0], ala: [9, 0] },
    gorro: { contorno: [56, 0], ala: [0, 0] },
    bolso: { alto: [24, 0], ancho: [32, 0], fondo: [12, 0], asa: [120, 0] },
    mochila: { alto: [44, 0], ancho: [30, 0], fondo: [14, 0], asa: [85, 0] },
    correa: { largoCorrea: [110, 0], anchoCorrea: [3.5, 0] },
    lentes: { anchoMontura: [14, 0], lente: [5.2, 0], puente: [2, 0], varilla: [14.5, 0] },
    billetera: { alto: [9.5, 0], ancho: [11.5, 0] },
};

function patronEjemplo(grupo, p) {
    const n = p.name.toLowerCase();
    if (grupo === 'superior') {
        if (/top/.test(n)) return 'top';
        if (/oversize|hoodie|peso pesado/.test(n) || p.category === 'Hoodies') return 'superiorOversize';
        if (p.category === 'Camisas' || p.category === 'Chaquetas' || /manga larga/.test(n)) return 'superiorLarga';
        return 'superior';
    }
    if (grupo === 'falda' && /short/.test(n)) return 'short';
    if (grupo === 'gorra') return /sombrero/.test(n) ? 'sombrero' : /gorro tejido/.test(n) ? 'gorro' : 'gorra';
    if (grupo === 'bolso' && /mochila/.test(n)) return 'mochila';
    return grupo;
}

function telaEjemplo(p, grupo) {
    const n = p.name.toLowerCase();
    if (/jean|denim|mezclilla/.test(n) || p.category === 'Pantalones') return '98 % algodón, 2 % elastano (denim)';
    if (/lino/.test(n)) return '100 % lino';
    if (/cuero/.test(n)) return 'Cuero genuino';
    if (/lona|tote/.test(n)) return 'Lona de algodón';
    if (/blazer/.test(n)) return '65 % poliéster, 35 % viscosa';
    if (/cortavientos|técnica|tecnica/.test(n)) return '100 % nylon repelente al agua';
    if (/deportiv|licra|top/.test(n)) return '80 % poliamida, 20 % elastano';
    if (/tejid|suéter|sueter/.test(n)) return '100 % acrílico tejido';
    if (/paja/.test(n)) return 'Paja natural';
    if (/lentes/.test(n)) return 'Montura de acetato, cristales con protección UV400';
    if (grupo === 'playa' || p.category === 'Playa') return '82 % poliamida, 18 % elastano, protección UPF 50+';
    if (p.category === 'Calzado') return 'Capellada de cuero sintético, suela de goma';
    if (p.category === 'Hoodies') return '80 % algodón, 20 % poliéster (felpa de 320 g)';
    if (p.category === 'Medias') return '75 % algodón, 23 % poliéster, 2 % elastano';
    if (grupo === 'bolso') return 'Poliéster resistente con forro interno';
    return '100 % algodón peinado';
}

export function fichaEjemplo(p, tallas) {
    const grupo = grupoPorCategoria(p.category, p.name);
    const patron = BASE[patronEjemplo(grupo, p)] || {};
    const campos = GRUPOS[grupo].medidas;
    const medidas = {};
    tallas.forEach((talla, i) => {
        const fila = {};
        for (const c of campos) {
            const [base, paso] = patron[c] || [0, 0];
            const v = Math.round((base + paso * i) * 2) / 2;
            if (v > 0) fila[c] = v;
        }
        if (Object.keys(fila).length) medidas[talla] = fila;
    });
    const n = p.name.toLowerCase();
    const prenda = ['superior', 'pantalon', 'falda', 'vestido', 'playa'].includes(grupo);
    const calce = !prenda ? '' : /oversize|holgad|baggy|ancho/.test(n) || p.category === 'Hoodies' ? 'Oversize'
        : /entallad|slim|ajustad|top|bikini/.test(n) || grupo === 'playa' ? 'Ajustado' : 'Regular';
    const tela = telaEjemplo(p, grupo);
    const estira = /elastano|poliamida/.test(tela);
    const tallaModelo = tallas.includes('M') ? 'M' : null;
    return {
        tela,
        color: '',
        calce,
        elasticidad: prenda ? (estira ? 'Estira bastante' : /denim/.test(tela) ? 'Estira poco' : 'No estira') : '',
        grosor: prenda ? (/felpa|denim|blazer|cuero/.test(tela) || p.category === 'Chaquetas' ? 'Gruesa' : /lino|top|bikini/.test(n) ? 'Ligera' : 'Media') : '',
        transparencia: prenda ? 'No transparenta' : '',
        forro: p.category === 'Chaquetas' && /blazer/.test(n) ? 'Con forro' : prenda && p.category === 'Chaquetas' ? 'Sin forro' : '',
        origen: p.id % 3 === 0 ? 'Marca venezolana' : 'Importada original',
        cuidados: p.category === 'Calzado' || grupo === 'lentes' ? ['No usar cloro']
            : /cuero/.test(tela) ? ['Limpiar con paño húmedo', 'No mojar']
                : ['Lavadora en frío', 'Lavar al revés', 'No usar secadora', 'Secar a la sombra'],
        modelo: prenda && tallaModelo ? { altura: 1.66 + ((p.id * 7) % 14) / 100, talla: tallaModelo } : null,
        medidas,
    };
}
