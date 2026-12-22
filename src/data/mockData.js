// src/data/mockData.js

export const garmentTypes = [
    { id: 'todas', name: 'Todas las Prendas', icon: '🛍️' },
    { id: 'Camisetas', name: 'Camisetas & Tops', icon: '👕' },
    { id: 'Hoodies', name: 'Hoodies & Sweatshirts', icon: '🧥' },
    { id: 'Pantalones', name: 'Pantalones & Jeans', icon: '👖' },
    { id: 'Vestidos', name: 'Vestidos & Enterizos', icon: '👗' },
    { id: 'Faldas', name: 'Faldas & Shorts', icon: '🩳' },
    { id: 'Playa', name: 'Trajes de Baño & Playa', icon: '👙' },
    { id: 'Camisas', name: 'Camisas & Blusas', icon: '👔' },
    { id: 'Chaquetas', name: 'Chaquetas & Blazers', icon: '🧥' },
    { id: 'Calzado', name: 'Calzado & Sneakers', icon: '👟' },
    { id: 'Gorras', name: 'Gorras & Hats', icon: '🧢' },
    { id: 'Medias', name: 'Medias & Socks', icon: '🧦' },
    { id: 'Accesorios', name: 'Accesorios & Bolsos', icon: '🎒' },
];

export const styleTypes = [
    { id: 'streetwear', name: 'Streetwear & Urbano', icon: '⚡' },
    { id: 'casual', name: 'Casual Everyday', icon: '👟' },
    { id: 'deportivo', name: 'Deportivo & Athleisure', icon: '🔥' },
    { id: 'contemporaneo', name: 'Contemporáneo / Elegante', icon: '👔' },
    { id: 'minimalista', name: 'Minimalista & Básico', icon: '⚪' },
    { id: 'formal', name: 'Formal & Etiqueta', icon: '🎩' },
    { id: 'vintage', name: 'Vintage & Retro', icon: '📻' },
    { id: 'bohemio', name: 'Bohemio & Boho', icon: '🌼' },
    { id: 'gotico', name: 'Gótico & Dark', icon: '🖤' },
    { id: 'preppy', name: 'Preppy & Clásico', icon: '🎓' },
    { id: 'punk', name: 'Punk & Alternativo', icon: '🧷' },
    { id: 'y2k', name: 'Y2K & Futurista', icon: '💿' },
    { id: 'playero', name: 'Playero & Resortwear', icon: '🏖️' },
    { id: 'techwear', name: 'Techwear', icon: '⚙️' },
    { id: 'grunge', name: 'Grunge', icon: '🎸' },
    { id: 'glam', name: 'Glam & Fiesta', icon: '✨' },
    { id: 'workwear', name: 'Workwear & Utilitario', icon: '🧰' },
    { id: 'oldmoney', name: 'Old Money & Chic', icon: '🥂' },
    { id: 'oversized', name: 'Oversized & Baggy', icon: '📦' },
    { id: 'romantico', name: 'Romántico & Cottagecore', icon: '🌸' },
];

export const occasionsList = [
    { id: 'fiesta', name: 'Fiesta & Eventos', icon: '🥂' },
    { id: 'trabajo', name: 'Oficina & Trabajo', icon: '💼' },
    { id: 'noche', name: 'Gala & Noche', icon: '✨' },
    { id: 'playa', name: 'Playa & Verano', icon: '🌴' },
    { id: 'invierno', name: 'Invierno & Clima Frío', icon: '🧣' },
    { id: 'active', name: 'Gym & Entreno', icon: '🏋️' },
    { id: 'piscina', name: 'Piscina', icon: '🏊' },
    { id: 'boda', name: 'Boda (Invitado/a)', icon: '💍' },
    { id: 'graduacion', name: 'Graduación', icon: '🎓' },
    { id: 'cita', name: 'Cita / Date Night', icon: '🌹' },
    { id: 'diario', name: 'Casual Diario', icon: '🧢' },
    { id: 'viaje', name: 'Viaje & Vacaciones', icon: '✈️' },
    { id: 'bautizo', name: 'Bautizo & Comunión', icon: '⛪' },
    { id: 'cumpleanos', name: 'Cumpleaños', icon: '🎂' },
    { id: 'festival', name: 'Festival & Concierto', icon: '🎪' },
    { id: 'despedida', name: 'Despedida de Soltera/o', icon: '🎉' },
];

// ==========================================
// TIENDAS REALES AFILIADAS
// ==========================================
// Todavía no hay tiendas cargadas. El dataset ficticio original (10 tiendas,
// 159 prendas) quedó guardado en mockData.sample.js como plantilla de formato
// para cuando se carguen tiendas reales. Shape de cada tienda:
//
// {
//     id: 1,
//     name: "Nombre de la Boutique",
//     slug: "nombre-de-la-boutique",
//     logo: "https://...",
//     banner: "https://...",
//     description: "Bio corta de la tienda.",
//     vibe: "Frase de estilo/vibra de la marca",
//     tags: ["streetwear", "urbano"],
//     zone: "Zona Centro",
//     rating: 4.9,
//     reviewsCount: 0,
//     deliveryTime: "20-35 min",
//     distance: "1.2 km",
//     verified: true,
//     isNew: true,
//     whatsapp: "+58 412 0000000",
// }
export const stores = [];

// ==========================================
// PRENDAS DE TIENDAS REALES
// ==========================================
// Shape de cada prenda:
//
// {
//     id: 101,
//     name: "Nombre de la Prenda",
//     price: 45.00,
//     category: "Hoodies",       // debe coincidir con un id de garmentTypes
//     style: "streetwear",        // debe coincidir con un id de styleTypes
//     occasions: ["fiesta", "casual"], // ids de occasionsList
//     image: "https://...",
//     storeId: 1,                 // debe coincidir con el id de una tienda en `stores`
//     deliveryExpress: true,
//     isNewStore: false,
//     featured: false,
// }
export const products = [];
