# Uso: python scripts/demo/generar.py src/data/mockData.sample.js
# Genera src/data/mockData.sample.js: 10 tiendas ficticias con
# personalidad y prendas coherentes con cada tienda, con fotos revisadas a ojo
# que corresponden al tipo de prenda.
import json, sys, random, pathlib, urllib.parse

random.seed(7)
cand = json.load(open(pathlib.Path(__file__).with_name("candidatos.json"), encoding="utf-8"))

# Índices elegidos tras revisar la hoja de contactos.
ELEGIDAS = {
    "hoodie": [0, 1, 3, 5], "hoodie_zip": [2, 4, 6], "sweatshirt": [0, 2, 3, 4],
    "tee_grafica": [0, 3, 4, 6], "tee_lisa": [1, 2, 4, 6], "polo": [3, 4, 5, 7],
    "camisa_vestir": [0, 1, 3, 6], "camisa_lino": [0, 1, 2, 7], "camisa_estampada": [1, 3, 5],
    "camisa_denim": [0, 3, 4], "blazer": [0, 2, 3, 5, 7], "chaqueta_denim": [0, 1, 3, 4, 6],
    "cortavientos": [0, 1, 2], "sweater": [0, 1, 2, 3], "top_deportivo": [0, 2, 3, 4],
    "leggings": [1, 2, 3], "short_deportivo": [0, 2, 3], "running": [0, 1, 4, 6],
    "sneaker": [0, 3, 4, 5], "sneaker_alto": [0, 2, 3, 4], "botines": [0, 2, 3, 5],
    "sandalias": [0, 1, 4, 5], "zapato_formal": [0, 1, 2, 3], "cargo": [1, 2, 4],
    "chino": [2, 3, 6], "pantalon_vestir": [0, 1, 6], "jeans": [2, 4, 5, 7],
    "short_denim": [0, 2, 3, 6], "falda_denim": [1, 3, 6, 7], "falda": [0, 1, 2, 3],
    "vestido_verano": [0, 2, 4, 5, 6], "vestido_noche": [0, 2, 5, 6], "bikini": [1, 3],
    "traje_bano_hombre": [0, 3, 5], "gorra": [0, 1, 2, 3, 4], "bucket": [0, 1, 2, 5],
    "sombrero_paja": [0, 2, 4, 5], "gorro_lana": [0, 1, 2, 5], "medias": [0, 1, 5, 6, 7, 3],
    "medias_deportivas": [0, 1, 3, 2], "lentes": [0, 1, 2, 5], "cinturon": [0, 2, 6, 7],
    "mochila": [0, 1, 5, 2, 4], "crossbody": [0, 4, 1, 2], "tote": [0, 2, 5, 6],
    "billetera": [2, 3, 4, 6],
}
FOTOS = {t: [cand[t][i][0] for i in idx] for t, idx in ELEGIDAS.items()}
usos = {t: 0 for t in FOTOS}

def foto(tipo, w=600):
    lista = FOTOS[tipo]
    rid = lista[usos[tipo] % len(lista)]
    usos[tipo] += 1
    return f"https://images.unsplash.com/{rid}?w={w}&auto=format&fit=crop&q=80"

def portada(tipo, i):
    return f"https://images.unsplash.com/{FOTOS[tipo][i]}?w=1200&auto=format&fit=crop&q=80"

def logo(iniciales, fondo, texto="#ffffff"):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
           f'<rect width="100" height="100" fill="{fondo}"/>'
           f'<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Arial,sans-serif" '
           f'font-weight="800" font-size="38" fill="{texto}">{iniciales}</text></svg>')
    return "data:image/svg+xml;utf8," + urllib.parse.quote(svg)

# tipo de foto -> categoría de la app
CATEGORIA = {
    "hoodie": "Hoodies", "hoodie_zip": "Hoodies", "sweatshirt": "Hoodies", "sweater": "Hoodies",
    "tee_grafica": "Camisetas", "tee_lisa": "Camisetas", "polo": "Camisetas", "top_deportivo": "Camisetas",
    "camisa_vestir": "Camisas", "camisa_lino": "Camisas", "camisa_estampada": "Camisas", "camisa_denim": "Camisas",
    "blazer": "Chaquetas", "chaqueta_denim": "Chaquetas", "cortavientos": "Chaquetas",
    "leggings": "Pantalones", "cargo": "Pantalones", "chino": "Pantalones", "pantalon_vestir": "Pantalones", "jeans": "Pantalones",
    "short_deportivo": "Faldas", "short_denim": "Faldas", "falda_denim": "Faldas", "falda": "Faldas",
    "vestido_verano": "Vestidos", "vestido_noche": "Vestidos",
    "bikini": "Playa", "traje_bano_hombre": "Playa",
    "running": "Calzado", "sneaker": "Calzado", "sneaker_alto": "Calzado", "botines": "Calzado",
    "sandalias": "Calzado", "zapato_formal": "Calzado",
    "gorra": "Gorras", "bucket": "Gorras", "sombrero_paja": "Gorras", "gorro_lana": "Gorras",
    "medias": "Medias", "medias_deportivas": "Medias",
    "lentes": "Accesorios", "cinturon": "Accesorios", "mochila": "Accesorios", "crossbody": "Accesorios",
    "tote": "Accesorios", "billetera": "Accesorios",
}

# Cada tienda: datos + lista de (tipo de foto, nombre, precio, estilo, ocasiones)
TIENDAS = [
    dict(id=1, name="Barrio Norte", slug="barrio-norte", fondo="#111014", ini="BN",
         banner=("hoodie", 1), zone="Barcelona", rating=4.9, deliveryTime="20-35 min",
         description="Streetwear hecho en Barcelona: hoodies pesados, franelas gráficas y gorras para la calle.",
         vibe="Ropa de calle con sello oriental", tags=["streetwear", "urbano", "hoodies"],
         productos=[
             ("hoodie", "Hoodie Oversize Peso Pesado", 42, "streetwear", ["diario", "festival"]),
             ("hoodie", "Hoodie Clásico con Capucha", 38, "streetwear", ["diario"]),
             ("hoodie", "Hoodie Boxy Lavado", 44, "oversized", ["diario", "festival"]),
             ("hoodie_zip", "Hoodie con Cierre Esencial", 40, "streetwear", ["diario", "viaje"]),
             ("hoodie_zip", "Hoodie con Cierre Gráfico", 46, "streetwear", ["festival"]),
             ("tee_grafica", "Franela Gráfica «Avenida»", 18, "streetwear", ["diario", "festival"]),
             ("tee_grafica", "Franela Gráfica Oversize", 20, "oversized", ["diario"]),
             ("tee_grafica", "Franela Gráfica Mural", 19, "streetwear", ["festival", "cumpleanos"]),
             ("cargo", "Pantalón Cargo Bolsillos", 36, "streetwear", ["diario"]),
             ("gorra", "Gorra Bordada Barrio", 16, "streetwear", ["diario"]),
             ("gorra", "Gorra Lavada Vintage", 17, "streetwear", ["diario", "viaje"]),
             ("bucket", "Bucket Hat Urbano", 18, "streetwear", ["festival", "playa"]),
             ("mochila", "Mochila Diaria", 34, "streetwear", ["diario", "viaje"]),
         ]),
    dict(id=2, name="Atelier Marisela", slug="atelier-marisela", fondo="#3a10e5", ini="AM",
         banner=("blazer", 0), zone="Lechería", rating=5.0, deliveryTime="30-45 min",
         description="Sastrería de autor en Lechería: blazers a la medida, camisas de vestir y vestidos de noche.",
         vibe="Elegancia para tus ocasiones importantes", tags=["elegante", "sastrería", "formal"],
         productos=[
             ("blazer", "Blazer Entallado Azul Marino", 89, "formal", ["trabajo", "boda"]),
             ("blazer", "Blazer Negro de Gala", 95, "formal", ["noche", "boda"]),
             ("blazer", "Blazer Verde Botella", 92, "contemporaneo", ["trabajo", "cita"]),
             ("blazer", "Blazer Gris Ejecutivo", 88, "formal", ["trabajo"]),
             ("camisa_vestir", "Camisa de Vestir Blanca", 34, "formal", ["trabajo", "boda"]),
             ("camisa_vestir", "Camisa de Vestir Celeste", 34, "formal", ["trabajo"]),
             ("pantalon_vestir", "Pantalón de Vestir Recto", 48, "formal", ["trabajo", "graduacion"]),
             ("pantalon_vestir", "Pantalón de Vestir Pinzas", 52, "oldmoney", ["trabajo", "boda"]),
             ("vestido_noche", "Vestido Largo Rojo", 120, "glam", ["noche", "boda"]),
             ("vestido_noche", "Vestido de Gala con Brillo", 135, "glam", ["noche", "graduacion"]),
             ("vestido_noche", "Vestido Negro Abertura", 110, "glam", ["noche", "cita"]),
             ("zapato_formal", "Zapato Oxford de Cuero", 75, "formal", ["trabajo", "boda"]),
             ("zapato_formal", "Zapato Brogue Marrón", 79, "oldmoney", ["boda", "graduacion"]),
             ("cinturon", "Correa de Cuero Clásica", 28, "formal", ["trabajo"]),
         ]),
    dict(id=3, name="Ritmo Activo", slug="ritmo-activo", fondo="#e5104e", ini="RA",
         banner=("top_deportivo", 3), zone="Lechería", rating=4.8, deliveryTime="15-25 min",
         description="Ropa deportiva para entrenar en el calor: telas que respiran, licras y zapatos para correr.",
         vibe="Para el gym, el malecón y lo que venga", tags=["deportivo", "gym", "running"],
         productos=[
             ("top_deportivo", "Top Deportivo Soporte Medio", 24, "deportivo", ["active"]),
             ("top_deportivo", "Top Deportivo Espalda Cruzada", 26, "deportivo", ["active"]),
             ("top_deportivo", "Top Deportivo Básico", 22, "deportivo", ["active", "diario"]),
             ("leggings", "Licra Tiro Alto", 32, "deportivo", ["active"]),
             ("leggings", "Licra Compresión", 35, "deportivo", ["active"]),
             ("leggings", "Licra Yoga Suave", 30, "deportivo", ["active", "diario"]),
             ("short_deportivo", "Short para Correr", 22, "deportivo", ["active"]),
             ("short_deportivo", "Short Deportivo Ligero", 20, "deportivo", ["active", "playa"]),
             ("running", "Zapato Running Liviano", 85, "deportivo", ["active"]),
             ("running", "Zapato de Entrenamiento", 79, "deportivo", ["active"]),
             ("running", "Zapato Running Amortiguado", 92, "deportivo", ["active"]),
             ("medias_deportivas", "Medias Deportivas Tobilleras", 9, "deportivo", ["active"]),
             ("medias_deportivas", "Medias Deportivas Pack x3", 15, "deportivo", ["active"]),
         ]),
    dict(id=4, name="Suela Brava", slug="suela-brava", fondo="#f2b705", ini="SB", texto="#111014",
         banner=("sneaker", 0), zone="Puerto La Cruz", rating=4.7, deliveryTime="25-40 min",
         description="Zapatos para todos los días: sneakers blancos, botines y sandalias, con tallas del 38 al 43.",
         vibe="Pisa con estilo", tags=["calzado", "sneakers", "botines"],
         productos=[
             ("sneaker", "Sneaker Blanco Clásico", 65, "casual", ["diario"]),
             ("sneaker", "Sneaker Blanco Piel", 72, "minimalista", ["diario", "trabajo"]),
             ("sneaker", "Sneaker Urbano Bajo", 60, "casual", ["diario"]),
             ("sneaker", "Sneaker Retro Blanco", 68, "vintage", ["diario", "viaje"]),
             ("sneaker_alto", "Sneaker de Bota Alta", 70, "streetwear", ["diario", "festival"]),
             ("sneaker_alto", "Sneaker Alto Colores", 74, "streetwear", ["festival"]),
             ("sneaker_alto", "Sneaker Alto de Lona", 48, "casual", ["diario", "festival"]),
             ("botines", "Botín de Gamuza", 82, "casual", ["diario", "cita"]),
             ("botines", "Botín de Trabajo", 90, "workwear", ["diario", "viaje"]),
             ("botines", "Botín de Cuero Negro", 88, "contemporaneo", ["trabajo", "noche"]),
             ("sandalias", "Sandalia de Corcho", 38, "casual", ["playa", "diario"]),
             ("sandalias", "Sandalia de Tiras", 32, "casual", ["playa"]),
             ("gorra", "Gorra Lisa", 14, "casual", ["diario"]),
         ]),
    dict(id=5, name="Lino & Sal", slug="lino-y-sal", fondo="#2f8f9d", ini="LS",
         banner=("camisa_estampada", 0), zone="Lechería", rating=4.9, deliveryTime="20-30 min",
         description="Moda de playa y verano: camisas de lino, vestidos frescos, trajes de baño y sombreros.",
         vibe="Hecha para el sol de la costa", tags=["playa", "verano", "lino"],
         productos=[
             ("camisa_lino", "Camisa de Lino Gris", 38, "playero", ["playa", "viaje"]),
             ("camisa_lino", "Camisa de Lino Blanca", 38, "playero", ["playa", "boda"]),
             ("camisa_lino", "Camisa de Lino Manga Corta", 35, "playero", ["playa"]),
             ("camisa_estampada", "Camisa Estampada Tropical", 32, "playero", ["playa", "fiesta"]),
             ("camisa_estampada", "Camisa Estampada Verano", 30, "playero", ["playa", "viaje"]),
             ("vestido_verano", "Vestido Corto de Volantes", 45, "romantico", ["playa", "cita"]),
             ("vestido_verano", "Vestido Largo de Algodón", 52, "bohemio", ["playa", "viaje"]),
             ("vestido_verano", "Vestido Fresco de Tirantes", 42, "playero", ["playa", "cumpleanos"]),
             ("bikini", "Bikini Clásico", 36, "playero", ["playa", "piscina"]),
             ("bikini", "Bikini Estampado", 38, "playero", ["playa", "piscina"]),
             ("traje_bano_hombre", "Short de Baño", 26, "playero", ["playa", "piscina"]),
             ("traje_bano_hombre", "Short de Baño Corto", 24, "playero", ["playa", "piscina"]),
             ("sombrero_paja", "Sombrero de Paja Ala Ancha", 28, "playero", ["playa", "viaje"]),
             ("sombrero_paja", "Sombrero de Paja Clásico", 24, "playero", ["playa"]),
             ("lentes", "Lentes de Sol Redondos", 25, "playero", ["playa", "viaje"]),
             ("sandalias", "Sandalia Playera", 22, "playero", ["playa", "piscina"]),
         ]),
    dict(id=6, name="Básico Esencial", slug="basico-esencial", fondo="#d9d6cf", ini="BE", texto="#111014",
         banner=("tee_lisa", 0), zone="Lechería", rating=4.8, deliveryTime="20-35 min",
         description="Básicos de buena calidad en colores neutros: menos piezas, mejor hechas.",
         vibe="Menos es más", tags=["minimalista", "básicos", "neutros"],
         productos=[
             ("tee_lisa", "Franela Lisa Blanca", 15, "minimalista", ["diario"]),
             ("tee_lisa", "Franela Lisa Algodón Peinado", 17, "minimalista", ["diario", "trabajo"]),
             ("tee_lisa", "Franela Lisa Cuello Redondo", 15, "minimalista", ["diario"]),
             ("sweatshirt", "Suéter Cuello Redondo", 34, "minimalista", ["diario", "viaje"]),
             ("sweatshirt", "Suéter Básico Negro", 32, "minimalista", ["diario"]),
             ("polo", "Chemise Piqué", 26, "minimalista", ["trabajo", "diario"]),
             ("polo", "Chemise Manga Corta", 24, "preppy", ["trabajo"]),
             ("chino", "Pantalón Chino Beige", 38, "minimalista", ["trabajo", "diario"]),
             ("chino", "Pantalón Chino Recto", 38, "minimalista", ["trabajo"]),
             ("sweater", "Suéter Tejido Crudo", 44, "minimalista", ["viaje", "invierno"]),
             ("mochila", "Mochila Minimalista", 36, "minimalista", ["diario", "trabajo"]),
             ("tote", "Bolso Tote de Lona", 18, "minimalista", ["diario"]),
             ("cinturon", "Correa Trenzada", 22, "minimalista", ["trabajo"]),
         ]),
    dict(id=7, name="Neón Táctico", slug="neon-tactico", fondo="#00c27a", ini="NT", texto="#111014",
         banner=("cortavientos", 0), zone="Puerto La Cruz", rating=4.6, deliveryTime="25-40 min",
         description="Techwear y ropa utilitaria: cortavientos, cargos con muchos bolsillos y bolsos cruzados.",
         vibe="Funcional por fuera, urbano por dentro", tags=["techwear", "utilitario", "cargo"],
         productos=[
             ("cortavientos", "Cortavientos Bloques de Color", 58, "techwear", ["viaje", "festival"]),
             ("cortavientos", "Cortavientos Ligero", 52, "techwear", ["viaje"]),
             ("cortavientos", "Cortavientos Retro 90s", 55, "y2k", ["festival"]),
             ("cargo", "Cargo Táctico Negro", 46, "techwear", ["diario", "viaje"]),
             ("cargo", "Cargo Utilitario", 44, "workwear", ["diario"]),
             ("hoodie_zip", "Hoodie Técnico con Cierre", 50, "techwear", ["viaje"]),
             ("crossbody", "Bolso Cruzado Negro", 30, "techwear", ["diario", "festival"]),
             ("crossbody", "Bolso Cruzado Compacto", 28, "techwear", ["viaje"]),
             ("gorro_lana", "Gorro Tejido", 15, "techwear", ["invierno", "viaje"]),
             ("gorro_lana", "Gorro Tejido Doblado", 15, "streetwear", ["invierno"]),
             ("lentes", "Lentes de Sol Ámbar", 28, "techwear", ["festival", "viaje"]),
             ("mochila", "Mochila Técnica", 48, "techwear", ["viaje"]),
         ]),
    dict(id=8, name="La Segunda Vuelta", slug="la-segunda-vuelta", fondo="#b5532a", ini="SV",
         banner=("camisa_estampada", 2), zone="Barcelona", rating=4.7, deliveryTime="30-45 min",
         description="Ropa vintage escogida pieza por pieza: chaquetas de jean, suéteres tejidos, faldas y accesorios retro.",
         vibe="Piezas únicas con historia", tags=["vintage", "retro", "segunda mano"],
         productos=[
             ("chaqueta_denim", "Chaqueta de Jean Cuello de Pana", 48, "vintage", ["diario", "viaje"]),
             ("chaqueta_denim", "Chaqueta de Jean Oscura", 45, "vintage", ["diario"]),
             ("sweater", "Suéter Tejido Marrón", 38, "vintage", ["invierno", "viaje"]),
             ("sweater", "Suéter Tejido Gris", 36, "vintage", ["invierno"]),
             ("camisa_estampada", "Camisa Retro Estampada", 26, "vintage", ["fiesta", "festival"]),
             ("falda", "Falda Midi Floral", 30, "romantico", ["cita", "diario"]),
             ("falda", "Falda Larga Satinada", 34, "vintage", ["cita", "noche"]),
             ("falda", "Falda de Lunares", 28, "vintage", ["cita", "cumpleanos"]),
             ("lentes", "Lentes Retro Negros", 22, "vintage", ["diario", "playa"]),
             ("lentes", "Lentes Clubmaster", 22, "vintage", ["diario"]),
             ("crossbody", "Bolso de Cuero Vintage", 40, "vintage", ["diario", "cita"]),
             ("billetera", "Billetera de Cuero Envejecido", 24, "vintage", ["diario"]),
             ("cinturon", "Correa de Cuero Retro", 20, "vintage", ["diario"]),
         ]),
    dict(id=9, name="Medio Paso", slug="medio-paso", fondo="#ff7a00", ini="MP",
         banner=("medias", 2), zone="Lechería", rating=4.9, deliveryTime="15-25 min",
         description="Medias con personalidad: rayas, colores, packs deportivos y diseños para regalar.",
         vibe="Lo que llevas por dentro también cuenta", tags=["medias", "colores", "regalos"],
         productos=[
             ("medias", "Medias de Rayas", 8, "casual", ["diario", "cumpleanos"]),
             ("medias", "Medias Lisas de Colores", 7, "casual", ["diario"]),
             ("medias", "Medias Arcoíris", 9, "casual", ["festival", "cumpleanos"]),
             ("medias", "Medias Estampadas", 8, "casual", ["diario"]),
             ("medias", "Medias Rayas Largas", 9, "vintage", ["diario", "festival"]),
             ("medias_deportivas", "Medias Deportivas Blancas", 8, "deportivo", ["active"]),
             ("medias_deportivas", "Medias Tobilleras Acolchadas", 9, "deportivo", ["active", "diario"]),
             ("medias_deportivas", "Medias Altas con Franjas", 10, "deportivo", ["active", "diario"]),
             ("medias_deportivas", "Pack de Medias Deportivas x3", 18, "deportivo", ["active"]),
             ("medias", "Pack Regalo de Medias x3", 22, "casual", ["cumpleanos"]),
         ]),
    dict(id=10, name="Índigo Taller", slug="indigo-taller", fondo="#1f3a93", ini="IT",
         banner=("jeans", 1), zone="Barcelona", rating=4.8, deliveryTime="25-35 min",
         description="Taller de jean: cortes rectos, anchos y slim, chaquetas, shorts y faldas de mezclilla.",
         vibe="El jean que te queda", tags=["jeans", "denim", "mezclilla"],
         productos=[
             ("jeans", "Jean Recto Clásico", 42, "casual", ["diario"]),
             ("jeans", "Jean Ancho Tiro Alto", 46, "vintage", ["diario", "cita"]),
             ("jeans", "Jean Slim Oscuro", 44, "casual", ["diario", "trabajo"]),
             ("jeans", "Jean Lavado Claro", 40, "casual", ["diario", "viaje"]),
             ("chaqueta_denim", "Chaqueta de Jean Clásica", 52, "casual", ["diario", "viaje"]),
             ("chaqueta_denim", "Chaqueta de Jean Clara", 50, "casual", ["diario"]),
             ("camisa_denim", "Camisa de Mezclilla", 34, "casual", ["diario", "trabajo"]),
             ("camisa_denim", "Camisa de Mezclilla Lavada", 34, "workwear", ["diario"]),
             ("short_denim", "Short de Jean Desgastado", 28, "casual", ["playa", "diario"]),
             ("short_denim", "Short de Jean Tiro Alto", 30, "casual", ["playa", "festival"]),
             ("falda_denim", "Falda de Jean Blanca Corta", 30, "y2k", ["diario", "cita"]),
             ("falda_denim", "Falda de Jean Midi", 34, "casual", ["diario"]),
         ]),
]

tiendas_js, productos_js = [], []
# Ubicación aproximada de cada tienda ficticia (para estimar el tiempo de entrega)
COORDS = {
    1: (10.1340, -64.6880), 2: (10.1905, -64.6905), 3: (10.1850, -64.6960),
    4: (10.2150, -64.6320), 5: (10.1990, -64.6920), 6: (10.1800, -64.6880),
    7: (10.2090, -64.6390), 8: (10.1280, -64.6930), 9: (10.1870, -64.6850),
    10: (10.1400, -64.6800),
}

pid = 101
for t in TIENDAS:
    tipo, i = t["banner"]
    tiendas_js.append({
        "id": t["id"], "name": t["name"], "slug": t["slug"],
        "logo": logo(t["ini"], t["fondo"], t.get("texto", "#ffffff")),
        "banner": portada(tipo, i),
        "description": t["description"], "vibe": t["vibe"], "tags": t["tags"],
        "zone": t["zone"], "rating": t["rating"], "deliveryTime": t["deliveryTime"],
        "lat": COORDS[t["id"]][0], "lon": COORDS[t["id"]][1],
        "verified": True,
    })
    for n, (tipo, nombre, precio, estilo, ocasiones) in enumerate(t["productos"]):
        productos_js.append({
            "id": pid, "name": nombre, "price": float(precio),
            "category": CATEGORIA[tipo], "style": estilo, "occasions": ocasiones,
            "image": foto(tipo), "storeId": t["id"],
            "deliveryExpress": True, "featured": n < 4,
        })
        pid += 1

cab = """// src/data/mockData.sample.js
//
// Catálogo de DEMOSTRACIÓN: 10 tiendas ficticias con personalidad propia y
// prendas que encajan con cada tienda. Las fotos (Unsplash) se revisaron a ojo
// para que cada una muestre el tipo de prenda que dice su nombre.
// Generado con un script; si se cambia a mano, mantener esa coherencia.
// Solo se usa en la compilación de demo (sin base de datos).

"""
js = cab + "export const stores = " + json.dumps(tiendas_js, ensure_ascii=False, indent=4) + ";\n\n"
js += "export const products = " + json.dumps(productos_js, ensure_ascii=False, indent=4) + ";\n"
pathlib.Path(sys.argv[1]).write_text(js, encoding="utf-8")
print(len(tiendas_js), "tiendas,", len(productos_js), "prendas")
