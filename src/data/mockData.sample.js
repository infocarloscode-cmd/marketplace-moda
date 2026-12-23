// src/data/mockData.sample.js
//
// Catálogo de DEMOSTRACIÓN: 10 tiendas ficticias con personalidad propia y
// prendas que encajan con cada tienda. Las fotos (Unsplash) se revisaron a ojo
// para que cada una muestre el tipo de prenda que dice su nombre.
// Generado con un script; si se cambia a mano, mantener esa coherencia.
// Solo se usa en la compilación de demo (sin base de datos).

export const stores = [
    {
        "id": 1,
        "name": "Barrio Norte",
        "slug": "barrio-norte",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23111014%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3EBN%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1757495404191-e94ed7e70046?w=1200&auto=format&fit=crop&q=80",
        "description": "Streetwear hecho en Barcelona: hoodies pesados, franelas gráficas y gorras para la calle.",
        "vibe": "Ropa de calle con sello oriental",
        "tags": [
            "streetwear",
            "urbano",
            "hoodies"
        ],
        "zone": "Barcelona",
        "rating": 4.9,
        "deliveryTime": "20-35 min",
        "lat": 10.134,
        "lon": -64.688,
        "verified": true
    },
    {
        "id": 2,
        "name": "Atelier Marisela",
        "slug": "atelier-marisela",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%233a10e5%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3EAM%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=1200&auto=format&fit=crop&q=80",
        "description": "Sastrería de autor en Lechería: blazers a la medida, camisas de vestir y vestidos de noche.",
        "vibe": "Elegancia para tus ocasiones importantes",
        "tags": [
            "elegante",
            "sastrería",
            "formal"
        ],
        "zone": "Lechería",
        "rating": 5.0,
        "deliveryTime": "30-45 min",
        "lat": 10.1905,
        "lon": -64.6905,
        "verified": true
    },
    {
        "id": 3,
        "name": "Ritmo Activo",
        "slug": "ritmo-activo",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23e5104e%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3ERA%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1759476530591-e6d197cc70f7?w=1200&auto=format&fit=crop&q=80",
        "description": "Ropa deportiva para entrenar en el calor: telas que respiran, licras y zapatos para correr.",
        "vibe": "Para el gym, el malecón y lo que venga",
        "tags": [
            "deportivo",
            "gym",
            "running"
        ],
        "zone": "Lechería",
        "rating": 4.8,
        "deliveryTime": "15-25 min",
        "lat": 10.185,
        "lon": -64.696,
        "verified": true
    },
    {
        "id": 4,
        "name": "Suela Brava",
        "slug": "suela-brava",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23f2b705%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23111014%22%3ESB%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=1200&auto=format&fit=crop&q=80",
        "description": "Zapatos para todos los días: sneakers blancos, botines y sandalias, con tallas del 38 al 43.",
        "vibe": "Pisa con estilo",
        "tags": [
            "calzado",
            "sneakers",
            "botines"
        ],
        "zone": "Puerto La Cruz",
        "rating": 4.7,
        "deliveryTime": "25-40 min",
        "lat": 10.215,
        "lon": -64.632,
        "verified": true
    },
    {
        "id": 5,
        "name": "Lino & Sal",
        "slug": "lino-y-sal",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%232f8f9d%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3ELS%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1589493693598-191812bfb14d?w=1200&auto=format&fit=crop&q=80",
        "description": "Moda de playa y verano: camisas de lino, vestidos frescos, trajes de baño y sombreros.",
        "vibe": "Hecha para el sol de la costa",
        "tags": [
            "playa",
            "verano",
            "lino"
        ],
        "zone": "Lechería",
        "rating": 4.9,
        "deliveryTime": "20-30 min",
        "lat": 10.199,
        "lon": -64.692,
        "verified": true
    },
    {
        "id": 6,
        "name": "Básico Esencial",
        "slug": "basico-esencial",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23d9d6cf%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23111014%22%3EBE%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&auto=format&fit=crop&q=80",
        "description": "Básicos de buena calidad en colores neutros: menos piezas, mejor hechas.",
        "vibe": "Menos es más",
        "tags": [
            "minimalista",
            "básicos",
            "neutros"
        ],
        "zone": "Lechería",
        "rating": 4.8,
        "deliveryTime": "20-35 min",
        "lat": 10.18,
        "lon": -64.688,
        "verified": true
    },
    {
        "id": 7,
        "name": "Neón Táctico",
        "slug": "neon-tactico",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%2300c27a%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23111014%22%3ENT%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1611308725032-74f0a551d018?w=1200&auto=format&fit=crop&q=80",
        "description": "Techwear y ropa utilitaria: cortavientos, cargos con muchos bolsillos y bolsos cruzados.",
        "vibe": "Funcional por fuera, urbano por dentro",
        "tags": [
            "techwear",
            "utilitario",
            "cargo"
        ],
        "zone": "Puerto La Cruz",
        "rating": 4.6,
        "deliveryTime": "25-40 min",
        "lat": 10.209,
        "lon": -64.639,
        "verified": true
    },
    {
        "id": 8,
        "name": "La Segunda Vuelta",
        "slug": "la-segunda-vuelta",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23b5532a%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3ESV%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1786052595692-da36d0853209?w=1200&auto=format&fit=crop&q=80",
        "description": "Ropa vintage escogida pieza por pieza: chaquetas de jean, suéteres tejidos, faldas y accesorios retro.",
        "vibe": "Piezas únicas con historia",
        "tags": [
            "vintage",
            "retro",
            "segunda mano"
        ],
        "zone": "Barcelona",
        "rating": 4.7,
        "deliveryTime": "30-45 min",
        "lat": 10.128,
        "lon": -64.693,
        "verified": true
    },
    {
        "id": 9,
        "name": "Medio Paso",
        "slug": "medio-paso",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23ff7a00%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3EMP%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1580973757787-e22cdecb9cd5?w=1200&auto=format&fit=crop&q=80",
        "description": "Medias con personalidad: rayas, colores, packs deportivos y diseños para regalar.",
        "vibe": "Lo que llevas por dentro también cuenta",
        "tags": [
            "medias",
            "colores",
            "regalos"
        ],
        "zone": "Lechería",
        "rating": 4.9,
        "deliveryTime": "15-25 min",
        "lat": 10.187,
        "lon": -64.685,
        "verified": true
    },
    {
        "id": 10,
        "name": "Índigo Taller",
        "slug": "indigo-taller",
        "logo": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%231f3a93%22/%3E%3Ctext%20x%3D%2250%22%20y%3D%2250%22%20dy%3D%22.35em%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-weight%3D%22800%22%20font-size%3D%2238%22%20fill%3D%22%23ffffff%22%3EIT%3C/text%3E%3C/svg%3E",
        "banner": "https://images.unsplash.com/photo-1714729382668-7bc3bb261662?w=1200&auto=format&fit=crop&q=80",
        "description": "Taller de jean: cortes rectos, anchos y slim, chaquetas, shorts y faldas de mezclilla.",
        "vibe": "El jean que te queda",
        "tags": [
            "jeans",
            "denim",
            "mezclilla"
        ],
        "zone": "Barcelona",
        "rating": 4.8,
        "deliveryTime": "25-35 min",
        "lat": 10.14,
        "lon": -64.68,
        "verified": true
    }
];

export const products = [
    {
        "id": 101,
        "name": "Hoodie Oversize Peso Pesado",
        "price": 42.0,
        "category": "Hoodies",
        "style": "streetwear",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 102,
        "name": "Hoodie Clásico con Capucha",
        "price": 38.0,
        "category": "Hoodies",
        "style": "streetwear",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1757495404191-e94ed7e70046?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 103,
        "name": "Hoodie Boxy Lavado",
        "price": 44.0,
        "category": "Hoodies",
        "style": "oversized",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 104,
        "name": "Hoodie con Cierre Esencial",
        "price": 40.0,
        "category": "Hoodies",
        "style": "streetwear",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1655141559697-f927ed68170c?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 105,
        "name": "Hoodie con Cierre Gráfico",
        "price": 46.0,
        "category": "Hoodies",
        "style": "streetwear",
        "occasions": [
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1647771746277-eac927afab2c?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 106,
        "name": "Franela Gráfica «Avenida»",
        "price": 18.0,
        "category": "Camisetas",
        "style": "streetwear",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 107,
        "name": "Franela Gráfica Oversize",
        "price": 20.0,
        "category": "Camisetas",
        "style": "oversized",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1678872844677-d650b788709b?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 108,
        "name": "Franela Gráfica Mural",
        "price": 19.0,
        "category": "Camisetas",
        "style": "streetwear",
        "occasions": [
            "festival",
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1593726891090-b4c6bc09c819?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 109,
        "name": "Pantalón Cargo Bolsillos",
        "price": 36.0,
        "category": "Pantalones",
        "style": "streetwear",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1766575696324-5b65330f23c2?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 110,
        "name": "Gorra Bordada Barrio",
        "price": 16.0,
        "category": "Gorras",
        "style": "streetwear",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 111,
        "name": "Gorra Lavada Vintage",
        "price": 17.0,
        "category": "Gorras",
        "style": "streetwear",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1785336472737-78291368800d?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 112,
        "name": "Bucket Hat Urbano",
        "price": 18.0,
        "category": "Gorras",
        "style": "streetwear",
        "occasions": [
            "festival",
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1648422204972-4278784a9863?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 113,
        "name": "Mochila Diaria",
        "price": 34.0,
        "category": "Accesorios",
        "style": "streetwear",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
        "storeId": 1,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 114,
        "name": "Blazer Entallado Azul Marino",
        "price": 89.0,
        "category": "Chaquetas",
        "style": "formal",
        "occasions": [
            "trabajo",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 115,
        "name": "Blazer Negro de Gala",
        "price": 95.0,
        "category": "Chaquetas",
        "style": "formal",
        "occasions": [
            "noche",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 116,
        "name": "Blazer Verde Botella",
        "price": 92.0,
        "category": "Chaquetas",
        "style": "contemporaneo",
        "occasions": [
            "trabajo",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1770757587875-18505e8c4054?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 117,
        "name": "Blazer Gris Ejecutivo",
        "price": 88.0,
        "category": "Chaquetas",
        "style": "formal",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1622497170185-5d668f816a56?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 118,
        "name": "Camisa de Vestir Blanca",
        "price": 34.0,
        "category": "Camisas",
        "style": "formal",
        "occasions": [
            "trabajo",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 119,
        "name": "Camisa de Vestir Celeste",
        "price": 34.0,
        "category": "Camisas",
        "style": "formal",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 120,
        "name": "Pantalón de Vestir Recto",
        "price": 48.0,
        "category": "Pantalones",
        "style": "formal",
        "occasions": [
            "trabajo",
            "graduacion"
        ],
        "image": "https://images.unsplash.com/photo-1694447814836-c93ab70f7398?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 121,
        "name": "Pantalón de Vestir Pinzas",
        "price": 52.0,
        "category": "Pantalones",
        "style": "oldmoney",
        "occasions": [
            "trabajo",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1773089080274-7d76ae6e5af0?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 122,
        "name": "Vestido Largo Rojo",
        "price": 120.0,
        "category": "Vestidos",
        "style": "glam",
        "occasions": [
            "noche",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 123,
        "name": "Vestido de Gala con Brillo",
        "price": 135.0,
        "category": "Vestidos",
        "style": "glam",
        "occasions": [
            "noche",
            "graduacion"
        ],
        "image": "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 124,
        "name": "Vestido Negro Abertura",
        "price": 110.0,
        "category": "Vestidos",
        "style": "glam",
        "occasions": [
            "noche",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1623580674393-edf6eb7090f8?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 125,
        "name": "Zapato Oxford de Cuero",
        "price": 75.0,
        "category": "Calzado",
        "style": "formal",
        "occasions": [
            "trabajo",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1668069226492-508742b03147?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 126,
        "name": "Zapato Brogue Marrón",
        "price": 79.0,
        "category": "Calzado",
        "style": "oldmoney",
        "occasions": [
            "boda",
            "graduacion"
        ],
        "image": "https://images.unsplash.com/photo-1614253429340-98120bd6d753?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 127,
        "name": "Correa de Cuero Clásica",
        "price": 28.0,
        "category": "Accesorios",
        "style": "formal",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1664286074176-5206ee5dc878?w=600&auto=format&fit=crop&q=80",
        "storeId": 2,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 128,
        "name": "Top Deportivo Soporte Medio",
        "price": 24.0,
        "category": "Camisetas",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 129,
        "name": "Top Deportivo Espalda Cruzada",
        "price": 26.0,
        "category": "Camisetas",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1604603565810-9f2a167d6b6e?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 130,
        "name": "Top Deportivo Básico",
        "price": 22.0,
        "category": "Camisetas",
        "style": "deportivo",
        "occasions": [
            "active",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1594730036615-a0f77497536f?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 131,
        "name": "Licra Tiro Alto",
        "price": 32.0,
        "category": "Pantalones",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1618355281951-a174b87198e2?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 132,
        "name": "Licra Compresión",
        "price": 35.0,
        "category": "Pantalones",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1584863495140-a320b13a11a8?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 133,
        "name": "Licra Yoga Suave",
        "price": 30.0,
        "category": "Pantalones",
        "style": "deportivo",
        "occasions": [
            "active",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1626026397008-3316047db4fc?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 134,
        "name": "Short para Correr",
        "price": 22.0,
        "category": "Faldas",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1554139844-af2fc8ad3a3a?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 135,
        "name": "Short Deportivo Ligero",
        "price": 20.0,
        "category": "Faldas",
        "style": "deportivo",
        "occasions": [
            "active",
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1695918425489-6c56df5eff9b?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 136,
        "name": "Zapato Running Liviano",
        "price": 85.0,
        "category": "Calzado",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 137,
        "name": "Zapato de Entrenamiento",
        "price": 79.0,
        "category": "Calzado",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 138,
        "name": "Zapato Running Amortiguado",
        "price": 92.0,
        "category": "Calzado",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 139,
        "name": "Medias Deportivas Tobilleras",
        "price": 9.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1631180543602-727e1197619d?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 140,
        "name": "Medias Deportivas Pack x3",
        "price": 15.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1597843797221-e34b4a320b97?w=600&auto=format&fit=crop&q=80",
        "storeId": 3,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 141,
        "name": "Sneaker Blanco Clásico",
        "price": 65.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 142,
        "name": "Sneaker Blanco Piel",
        "price": 72.0,
        "category": "Calzado",
        "style": "minimalista",
        "occasions": [
            "diario",
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1695073621086-aa692bc32a3d?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 143,
        "name": "Sneaker Urbano Bajo",
        "price": 60.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1608229751021-ed4bd8677753?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 144,
        "name": "Sneaker Retro Blanco",
        "price": 68.0,
        "category": "Calzado",
        "style": "vintage",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1544441892-794166f1e3be?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 145,
        "name": "Sneaker de Bota Alta",
        "price": 70.0,
        "category": "Calzado",
        "style": "streetwear",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 146,
        "name": "Sneaker Alto Colores",
        "price": 74.0,
        "category": "Calzado",
        "style": "streetwear",
        "occasions": [
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1524532787116-e70228437bbe?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 147,
        "name": "Sneaker Alto de Lona",
        "price": 48.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1676379760823-ebf91f45de0b?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 148,
        "name": "Botín de Gamuza",
        "price": 82.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "diario",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 149,
        "name": "Botín de Trabajo",
        "price": 90.0,
        "category": "Calzado",
        "style": "workwear",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 150,
        "name": "Botín de Cuero Negro",
        "price": 88.0,
        "category": "Calzado",
        "style": "contemporaneo",
        "occasions": [
            "trabajo",
            "noche"
        ],
        "image": "https://images.unsplash.com/photo-1605732440685-d0654d81aa30?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 151,
        "name": "Sandalia de Corcho",
        "price": 38.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "playa",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 152,
        "name": "Sandalia de Tiras",
        "price": 32.0,
        "category": "Calzado",
        "style": "casual",
        "occasions": [
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1758274406801-53151bcb4af7?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 153,
        "name": "Gorra Lisa",
        "price": 14.0,
        "category": "Gorras",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1691256676359-20e5c6d4bc92?w=600&auto=format&fit=crop&q=80",
        "storeId": 4,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 154,
        "name": "Camisa de Lino Gris",
        "price": 38.0,
        "category": "Camisas",
        "style": "playero",
        "occasions": [
            "playa",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1693443688057-85f57b872a3c?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 155,
        "name": "Camisa de Lino Blanca",
        "price": 38.0,
        "category": "Camisas",
        "style": "playero",
        "occasions": [
            "playa",
            "boda"
        ],
        "image": "https://images.unsplash.com/photo-1713881587420-113c1c43e28a?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 156,
        "name": "Camisa de Lino Manga Corta",
        "price": 35.0,
        "category": "Camisas",
        "style": "playero",
        "occasions": [
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1713881842156-3d9ef36418cc?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 157,
        "name": "Camisa Estampada Tropical",
        "price": 32.0,
        "category": "Camisas",
        "style": "playero",
        "occasions": [
            "playa",
            "fiesta"
        ],
        "image": "https://images.unsplash.com/photo-1589493693598-191812bfb14d?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 158,
        "name": "Camisa Estampada Verano",
        "price": 30.0,
        "category": "Camisas",
        "style": "playero",
        "occasions": [
            "playa",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1764046697690-03c6533e13d9?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 159,
        "name": "Vestido Corto de Volantes",
        "price": 45.0,
        "category": "Vestidos",
        "style": "romantico",
        "occasions": [
            "playa",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1763604996066-73160867c1fc?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 160,
        "name": "Vestido Largo de Algodón",
        "price": 52.0,
        "category": "Vestidos",
        "style": "bohemio",
        "occasions": [
            "playa",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1532675432006-329c6fed7045?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 161,
        "name": "Vestido Fresco de Tirantes",
        "price": 42.0,
        "category": "Vestidos",
        "style": "playero",
        "occasions": [
            "playa",
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1613966570650-add3cf83aa83?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 162,
        "name": "Bikini Clásico",
        "price": 36.0,
        "category": "Playa",
        "style": "playero",
        "occasions": [
            "playa",
            "piscina"
        ],
        "image": "https://images.unsplash.com/photo-1581588636584-5c447d2c9d97?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 163,
        "name": "Bikini Estampado",
        "price": 38.0,
        "category": "Playa",
        "style": "playero",
        "occasions": [
            "playa",
            "piscina"
        ],
        "image": "https://images.unsplash.com/photo-1525672716948-1f0bb9c49883?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 164,
        "name": "Short de Baño",
        "price": 26.0,
        "category": "Playa",
        "style": "playero",
        "occasions": [
            "playa",
            "piscina"
        ],
        "image": "https://images.unsplash.com/photo-1789222523732-629886efc35d?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 165,
        "name": "Short de Baño Corto",
        "price": 24.0,
        "category": "Playa",
        "style": "playero",
        "occasions": [
            "playa",
            "piscina"
        ],
        "image": "https://images.unsplash.com/photo-1789222603716-aaaa75806c00?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 166,
        "name": "Sombrero de Paja Ala Ancha",
        "price": 28.0,
        "category": "Gorras",
        "style": "playero",
        "occasions": [
            "playa",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1518061124653-4b85d51931f1?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 167,
        "name": "Sombrero de Paja Clásico",
        "price": 24.0,
        "category": "Gorras",
        "style": "playero",
        "occasions": [
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1568645367936-afb92b45e3bf?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 168,
        "name": "Lentes de Sol Redondos",
        "price": 25.0,
        "category": "Accesorios",
        "style": "playero",
        "occasions": [
            "playa",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 169,
        "name": "Sandalia Playera",
        "price": 22.0,
        "category": "Calzado",
        "style": "playero",
        "occasions": [
            "playa",
            "piscina"
        ],
        "image": "https://images.unsplash.com/photo-1596523027665-9da35ced2388?w=600&auto=format&fit=crop&q=80",
        "storeId": 5,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 170,
        "name": "Franela Lisa Blanca",
        "price": 15.0,
        "category": "Camisetas",
        "style": "minimalista",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 171,
        "name": "Franela Lisa Algodón Peinado",
        "price": 17.0,
        "category": "Camisetas",
        "style": "minimalista",
        "occasions": [
            "diario",
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1651761179569-4ba2aa054997?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 172,
        "name": "Franela Lisa Cuello Redondo",
        "price": 15.0,
        "category": "Camisetas",
        "style": "minimalista",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 173,
        "name": "Suéter Cuello Redondo",
        "price": 34.0,
        "category": "Hoodies",
        "style": "minimalista",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 174,
        "name": "Suéter Básico Negro",
        "price": 32.0,
        "category": "Hoodies",
        "style": "minimalista",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1578681994827-a9776963799c?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 175,
        "name": "Chemise Piqué",
        "price": 26.0,
        "category": "Camisetas",
        "style": "minimalista",
        "occasions": [
            "trabajo",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1771919331453-9a52362d8909?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 176,
        "name": "Chemise Manga Corta",
        "price": 24.0,
        "category": "Camisetas",
        "style": "preppy",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1625910513413-c23b8bb81cba?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 177,
        "name": "Pantalón Chino Beige",
        "price": 38.0,
        "category": "Pantalones",
        "style": "minimalista",
        "occasions": [
            "trabajo",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1791573391881-98b6b072e7ff?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 178,
        "name": "Pantalón Chino Recto",
        "price": 38.0,
        "category": "Pantalones",
        "style": "minimalista",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1788380944948-f5fe4a3b3a13?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 179,
        "name": "Suéter Tejido Crudo",
        "price": 44.0,
        "category": "Hoodies",
        "style": "minimalista",
        "occasions": [
            "viaje",
            "invierno"
        ],
        "image": "https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 180,
        "name": "Mochila Minimalista",
        "price": 36.0,
        "category": "Accesorios",
        "style": "minimalista",
        "occasions": [
            "diario",
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1765516833058-c322c800fee1?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 181,
        "name": "Bolso Tote de Lona",
        "price": 18.0,
        "category": "Accesorios",
        "style": "minimalista",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1574365569389-a10d488ca3fb?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 182,
        "name": "Correa Trenzada",
        "price": 22.0,
        "category": "Accesorios",
        "style": "minimalista",
        "occasions": [
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1711443982852-b3df5c563448?w=600&auto=format&fit=crop&q=80",
        "storeId": 6,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 183,
        "name": "Cortavientos Bloques de Color",
        "price": 58.0,
        "category": "Chaquetas",
        "style": "techwear",
        "occasions": [
            "viaje",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1611308725032-74f0a551d018?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 184,
        "name": "Cortavientos Ligero",
        "price": 52.0,
        "category": "Chaquetas",
        "style": "techwear",
        "occasions": [
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1571867424485-369464ed33cc?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 185,
        "name": "Cortavientos Retro 90s",
        "price": 55.0,
        "category": "Chaquetas",
        "style": "y2k",
        "occasions": [
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1773293470322-91290aef42a9?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 186,
        "name": "Cargo Táctico Negro",
        "price": 46.0,
        "category": "Pantalones",
        "style": "techwear",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 187,
        "name": "Cargo Utilitario",
        "price": 44.0,
        "category": "Pantalones",
        "style": "workwear",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1776153627325-a5950e50b33a?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 188,
        "name": "Hoodie Técnico con Cierre",
        "price": 50.0,
        "category": "Hoodies",
        "style": "techwear",
        "occasions": [
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1564858775545-e2d21c3ceee0?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 189,
        "name": "Bolso Cruzado Negro",
        "price": 30.0,
        "category": "Accesorios",
        "style": "techwear",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1620786514684-ff35b5aae55e?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 190,
        "name": "Bolso Cruzado Compacto",
        "price": 28.0,
        "category": "Accesorios",
        "style": "techwear",
        "occasions": [
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1620786514669-06e2340fce71?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 191,
        "name": "Gorro Tejido",
        "price": 15.0,
        "category": "Gorras",
        "style": "techwear",
        "occasions": [
            "invierno",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1648483092137-6e63796c8b06?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 192,
        "name": "Gorro Tejido Doblado",
        "price": 15.0,
        "category": "Gorras",
        "style": "streetwear",
        "occasions": [
            "invierno"
        ],
        "image": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 193,
        "name": "Lentes de Sol Ámbar",
        "price": 28.0,
        "category": "Accesorios",
        "style": "techwear",
        "occasions": [
            "festival",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1785672021160-29cccd65500d?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 194,
        "name": "Mochila Técnica",
        "price": 48.0,
        "category": "Accesorios",
        "style": "techwear",
        "occasions": [
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&auto=format&fit=crop&q=80",
        "storeId": 7,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 195,
        "name": "Chaqueta de Jean Cuello de Pana",
        "price": 48.0,
        "category": "Chaquetas",
        "style": "vintage",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 196,
        "name": "Chaqueta de Jean Oscura",
        "price": 45.0,
        "category": "Chaquetas",
        "style": "vintage",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1772985451338-6bbc32aeedf1?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 197,
        "name": "Suéter Tejido Marrón",
        "price": 38.0,
        "category": "Hoodies",
        "style": "vintage",
        "occasions": [
            "invierno",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1773747310662-e7cc9e681226?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 198,
        "name": "Suéter Tejido Gris",
        "price": 36.0,
        "category": "Hoodies",
        "style": "vintage",
        "occasions": [
            "invierno"
        ],
        "image": "https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 199,
        "name": "Camisa Retro Estampada",
        "price": 26.0,
        "category": "Camisas",
        "style": "vintage",
        "occasions": [
            "fiesta",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1786052595692-da36d0853209?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 200,
        "name": "Falda Midi Floral",
        "price": 30.0,
        "category": "Faldas",
        "style": "romantico",
        "occasions": [
            "cita",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1789110854735-67c4e4737aa2?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 201,
        "name": "Falda Larga Satinada",
        "price": 34.0,
        "category": "Faldas",
        "style": "vintage",
        "occasions": [
            "cita",
            "noche"
        ],
        "image": "https://images.unsplash.com/photo-1786641746094-d7f82c3c5ef8?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 202,
        "name": "Falda de Lunares",
        "price": 28.0,
        "category": "Faldas",
        "style": "vintage",
        "occasions": [
            "cita",
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1789110520324-9e4d30ad899b?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 203,
        "name": "Lentes Retro Negros",
        "price": 22.0,
        "category": "Accesorios",
        "style": "vintage",
        "occasions": [
            "diario",
            "playa"
        ],
        "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 204,
        "name": "Lentes Clubmaster",
        "price": 22.0,
        "category": "Accesorios",
        "style": "vintage",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1584036553516-bf83210aa16c?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 205,
        "name": "Bolso de Cuero Vintage",
        "price": 40.0,
        "category": "Accesorios",
        "style": "vintage",
        "occasions": [
            "diario",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1718622795525-2295971921ba?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 206,
        "name": "Billetera de Cuero Envejecido",
        "price": 24.0,
        "category": "Accesorios",
        "style": "vintage",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1628483211662-9bcc692c46dc?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 207,
        "name": "Correa de Cuero Retro",
        "price": 20.0,
        "category": "Accesorios",
        "style": "vintage",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&auto=format&fit=crop&q=80",
        "storeId": 8,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 208,
        "name": "Medias de Rayas",
        "price": 8.0,
        "category": "Medias",
        "style": "casual",
        "occasions": [
            "diario",
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1585499583264-491df5142e83?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 209,
        "name": "Medias Lisas de Colores",
        "price": 7.0,
        "category": "Medias",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1615486364462-ef6363adbc18?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 210,
        "name": "Medias Arcoíris",
        "price": 9.0,
        "category": "Medias",
        "style": "casual",
        "occasions": [
            "festival",
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1580973757787-e22cdecb9cd5?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 211,
        "name": "Medias Estampadas",
        "price": 8.0,
        "category": "Medias",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1605520536221-1648efa9889e?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 212,
        "name": "Medias Rayas Largas",
        "price": 9.0,
        "category": "Medias",
        "style": "vintage",
        "occasions": [
            "diario",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1631024724206-6ccc65ab31bd?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 213,
        "name": "Medias Deportivas Blancas",
        "price": 8.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1765140916290-ba96c6edf83a?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 214,
        "name": "Medias Tobilleras Acolchadas",
        "price": 9.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1619575633397-fb4b20cc2465?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 215,
        "name": "Medias Altas con Franjas",
        "price": 10.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1631180543602-727e1197619d?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 216,
        "name": "Pack de Medias Deportivas x3",
        "price": 18.0,
        "category": "Medias",
        "style": "deportivo",
        "occasions": [
            "active"
        ],
        "image": "https://images.unsplash.com/photo-1597843797221-e34b4a320b97?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 217,
        "name": "Pack Regalo de Medias x3",
        "price": 22.0,
        "category": "Medias",
        "style": "casual",
        "occasions": [
            "cumpleanos"
        ],
        "image": "https://images.unsplash.com/photo-1674752407344-24031c3e46e4?w=600&auto=format&fit=crop&q=80",
        "storeId": 9,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 218,
        "name": "Jean Recto Clásico",
        "price": 42.0,
        "category": "Pantalones",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 219,
        "name": "Jean Ancho Tiro Alto",
        "price": 46.0,
        "category": "Pantalones",
        "style": "vintage",
        "occasions": [
            "diario",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1714729382668-7bc3bb261662?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 220,
        "name": "Jean Slim Oscuro",
        "price": 44.0,
        "category": "Pantalones",
        "style": "casual",
        "occasions": [
            "diario",
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 221,
        "name": "Jean Lavado Claro",
        "price": 40.0,
        "category": "Pantalones",
        "style": "casual",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1637069585336-827b298fe84a?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": true
    },
    {
        "id": 222,
        "name": "Chaqueta de Jean Clásica",
        "price": 52.0,
        "category": "Chaquetas",
        "style": "casual",
        "occasions": [
            "diario",
            "viaje"
        ],
        "image": "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 223,
        "name": "Chaqueta de Jean Clara",
        "price": 50.0,
        "category": "Chaquetas",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1555583743-991174c11425?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 224,
        "name": "Camisa de Mezclilla",
        "price": 34.0,
        "category": "Camisas",
        "style": "casual",
        "occasions": [
            "diario",
            "trabajo"
        ],
        "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 225,
        "name": "Camisa de Mezclilla Lavada",
        "price": 34.0,
        "category": "Camisas",
        "style": "workwear",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1613752978317-afcfd1bba65a?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 226,
        "name": "Short de Jean Desgastado",
        "price": 28.0,
        "category": "Faldas",
        "style": "casual",
        "occasions": [
            "playa",
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 227,
        "name": "Short de Jean Tiro Alto",
        "price": 30.0,
        "category": "Faldas",
        "style": "casual",
        "occasions": [
            "playa",
            "festival"
        ],
        "image": "https://images.unsplash.com/photo-1789110854900-b088e04d8c88?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 228,
        "name": "Falda de Jean Blanca Corta",
        "price": 30.0,
        "category": "Faldas",
        "style": "y2k",
        "occasions": [
            "diario",
            "cita"
        ],
        "image": "https://images.unsplash.com/photo-1789110519765-58b53b0b05d7?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    },
    {
        "id": 229,
        "name": "Falda de Jean Midi",
        "price": 34.0,
        "category": "Faldas",
        "style": "casual",
        "occasions": [
            "diario"
        ],
        "image": "https://images.unsplash.com/photo-1619627826693-8b40c611ca59?w=600&auto=format&fit=crop&q=80",
        "storeId": 10,
        "deliveryExpress": true,
        "featured": false
    }
];
