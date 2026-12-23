// src/lib/datos.js
//
// Capa única de acceso a datos. Las páginas NUNCA hablan directo con Supabase
// ni con localStorage: llaman a estas funciones.
//
//  - Con Supabase configurado (.env.local) → lee/escribe en la base real.
//  - Sin Supabase → "modo demo": datos de ejemplo guardados en localStorage,
//    útil para enseñarle la app a las tiendas antes de tener la base lista.

import { supabase, MODO_DEMO } from './supabase';
import { comprimirFoto, blobADataUrl } from './fotos';
import { COMISION } from '../config/marca';
import { fichaEjemplo } from './ficha';
import { stores as tiendasEjemplo, products as productosEjemplo } from '../data/mockData.sample';

// ---------------------------------------------------------------------------
// Utilidades compartidas
// ---------------------------------------------------------------------------

export function tallasPorCategoria(categoria) {
    if (categoria === 'Calzado') return ['38', '39', '40', '41', '42', '43'];
    if (['Gorras', 'Accesorios', 'Medias'].includes(categoria)) return ['Única'];
    return ['S', 'M', 'L', 'XL'];
}

export function stockTotal(producto) {
    return (producto.variants || []).reduce((acc, v) => acc + (v.stock || 0), 0);
}

// Código corto y legible para el cliente (ej. "K7Q-4M2"). Sin 0/O ni 1/I.
function generarCodigo() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const parte = () => Array.from({ length: 3 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
    return `${parte()}-${parte()}`;
}

const soloDigitos = (s) => String(s || '').replace(/\D/g, '');

// Agrega rating promedio y número de reseñas a cada tienda.
function conRating(tiendas, resenas) {
    return tiendas.map((t) => {
        const propias = resenas.filter((r) => r.storeId === t.id);
        const promedio = propias.length
            ? propias.reduce((acc, r) => acc + r.rating, 0) / propias.length
            : null;
        return { ...t, rating: promedio, reviewsCount: propias.length };
    });
}

// ---------------------------------------------------------------------------
// MODO DEMO (localStorage)
// ---------------------------------------------------------------------------

const CLAVE_DEMO = 'marketplace_demo_v6'; // v6: ficha técnica (tela, calce y medidas por talla)

// Ventas de ejemplo de los últimos ~75 días, siempre iguales (generador determinista),
// para que el panel de reportes de la demo muestre datos.
function ventasEjemplo(productos, tiendas) {
    let x = 12345;
    const azar = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
    const nombres = ['María', 'José', 'Andrea', 'Luis', 'Gabriela', 'Carlos', 'Valentina', 'Daniel', 'Sofía', 'Miguel'];
    const zonas = ['lecheria', 'lecheria', 'barcelona', 'plc', 'nacional'];
    const pedidos = [];
    const ahora = Date.now();
    for (let n = 0; n < 520; n++) {
        const dias = Math.floor(azar() * 75);
        const fecha = new Date(ahora - dias * 86400000 - Math.floor(azar() * 10 * 3600000));
        const tienda = tiendas[Math.floor(azar() * tiendas.length)];
        const propios = productos.filter((p) => p.storeId === tienda.id);
        const lineas = [];
        const cuantas = azar() < 0.75 ? 1 : 2;
        for (let k = 0; k < cuantas; k++) {
            const prod = propios[Math.floor(azar() * propios.length)];
            const talla = prod.variants[Math.floor(azar() * prod.variants.length)]?.size || 'Única';
            const cantidad = azar() < 0.85 ? 1 : 2;
            const sinStock = k > 0 && azar() < 0.15; // nunca la única prenda del pedido
            lineas.push({
                id: `demo-${n}-${k}`, productId: prod.id, storeId: tienda.id, nombre: prod.name, talla,
                precio: prod.price, cantidad, pago: prod.price * cantidad, // fundadoras: sin comisión
                estadoTienda: sinStock ? 'sin_stock' : (dias < 1 ? 'nuevo' : 'listo'),
            });
        }
        const subtotal = lineas.reduce((a, l) => a + l.precio * l.cantidad, 0);
        const zona = zonas[Math.floor(azar() * zonas.length)];
        const delivery = { lecheria: 2, barcelona: 3, plc: 3 }[zona] || 0;
        const estado = dias < 1 ? 'pendiente' : dias < 2 ? 'en_camino' : azar() < 0.07 ? 'cancelado' : 'entregado';
        pedidos.push({
            codigo: `D${String(n).padStart(2, '0')}-${(n * 7919).toString(36).toUpperCase().slice(-3)}`,
            telefono: '', cliente: { nombre: nombres[Math.floor(azar() * nombres.length)] },
            zona, metodoPago: azar() < 0.7 ? 'transfer' : 'cash', tasa: 940 + Math.round(azar() * 20),
            subtotal, delivery, total: subtotal + delivery, estado, lineas, fecha: fecha.toISOString(),
        });
    }
    return pedidos.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

function semillaDemo() {
    const productos = productosEjemplo.map((p) => ({
        ...p,
        description: '',
        ficha: fichaEjemplo(p, tallasPorCategoria(p.category)),
        // Stock determinista por talla para que la demo muestre agotados
        variants: tallasPorCategoria(p.category).map((talla, i) => ({
            id: `${p.id}-${talla}`,
            size: talla,
            color: null,
            stock: (p.id * 7 + i * 3) % 5,
        })),
    }));
    const tiendas = tiendasEjemplo.map((t) => ({
        ...t,
        historia: '',
        instagram: '',
        zone: t.zone || 'Lechería',
        founder: true,
    }));
    return { tiendas, productos, pedidos: ventasEjemplo(productos, tiendas), resenas: [] };
}

function leerDemo() {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_DEMO));
        if (guardado?.tiendas) return guardado;
    } catch { /* dato corrupto: se regenera */ }
    const nuevo = semillaDemo();
    localStorage.setItem(CLAVE_DEMO, JSON.stringify(nuevo));
    return nuevo;
}

function guardarDemo(db) {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify(db));
    // Avisa a esta misma pestaña (el evento «storage» solo llega a las demás)
    window.dispatchEvent(new Event('demo-cambio'));
}

export function reiniciarDemo() {
    localStorage.removeItem(CLAVE_DEMO);
}

// ---------------------------------------------------------------------------
// Mapeo filas de Supabase → objetos que usa la interfaz
// ---------------------------------------------------------------------------

const mapTienda = (r) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    logo: r.logo_url,
    banner: r.banner_url,
    description: r.description,
    historia: r.story,
    vibe: r.vibe,
    tags: r.tags || [],
    zone: r.zone,
    lat: r.lat,
    lon: r.lon,
    instagram: r.instagram,
    deliveryTime: r.delivery_time,
    verified: r.verified,
    founder: r.founder,
    isNew: r.is_new,
});

const mapProducto = (r) => ({
    id: r.id,
    storeId: r.store_id,
    name: r.name,
    description: r.description,
    ficha: r.ficha || null,
    price: Number(r.price),
    image: r.image_url,
    category: r.category,
    style: r.style,
    occasions: r.occasions || [],
    featured: r.featured,
    deliveryExpress: r.delivery_express,
    pendiente: r.approved === false, // solo lo ve la propia tienda hasta que se apruebe
    variants: (r.variants || []).map((v) => ({ id: v.id, size: v.size, color: v.color, stock: v.stock })),
});

const mapResena = (r) => ({
    id: r.id,
    storeId: r.store_id,
    autor: r.author_name,
    rating: r.rating,
    comentario: r.comment,
    fecha: r.created_at,
});

// ---------------------------------------------------------------------------
// API pública
// ---------------------------------------------------------------------------

export async function cargarCatalogo() {
    if (MODO_DEMO) {
        const db = leerDemo();
        return { tiendas: conRating(db.tiendas, db.resenas), productos: db.productos };
    }

    const [tiendas, productos, resenas] = await Promise.all([
        supabase.from('stores').select('*').eq('active', true).order('name'),
        supabase.from('products').select('*, variants(*)').eq('active', true).eq('approved', true),
        supabase.from('reviews').select('store_id, rating'),
    ]);
    const error = tiendas.error || productos.error || resenas.error;
    if (error) throw error;

    return {
        tiendas: conRating(
            tiendas.data.map(mapTienda),
            resenas.data.map((r) => ({ storeId: r.store_id, rating: r.rating })),
        ),
        productos: productos.data.map(mapProducto),
    };
}

/**
 * Crea un pedido. items: [{ productId, variantId, quantity }]
 * El precio y el stock se validan del lado del servidor (función crear_pedido).
 * Devuelve { codigo, total }.
 */
export async function crearPedido({ cliente, zona, items, metodoPago, tasa, envio }) {
    if (MODO_DEMO) {
        const db = leerDemo();
        let subtotal = 0;
        const lineas = items.map((it) => {
            const prod = db.productos.find((p) => p.id === it.productId);
            const variante = prod?.variants.find((v) => v.id === it.variantId);
            if (!prod || !variante) throw new Error('Una de las prendas ya no está disponible.');
            if (variante.stock < it.quantity) {
                throw new Error(`Solo quedan ${variante.stock} de «${prod.name}» talla ${variante.size}.`);
            }
            variante.stock -= it.quantity;
            subtotal += prod.price * it.quantity;
            // En la demo las fundadoras están en su período gratis
            const tienda = db.tiendas.find((t) => t.id === prod.storeId);
            const margen = tienda?.founder ? 0 : COMISION.porcentaje;
            return {
                id: `${Date.now()}-${prod.id}-${variante.size}`,
                productId: prod.id, storeId: prod.storeId, nombre: prod.name, talla: variante.size,
                precio: prod.price, cantidad: it.quantity,
                pago: Math.round(prod.price * it.quantity * (1 - margen) * 100) / 100,
                estadoTienda: 'nuevo',
            };
        });
        const pedido = {
            codigo: generarCodigo(),
            telefono: soloDigitos(cliente.telefono),
            cliente,
            zona: zona.id,
            metodoPago,
            tasa,
            subtotal,
            tipoEnvio: envio?.tipo || 'express',
            delivery: envio?.usd ?? 0,
            total: subtotal + (envio?.usd ?? 0),
            estado: 'pendiente',
            lineas,
            fecha: new Date().toISOString(),
        };
        db.pedidos.push(pedido);
        guardarDemo(db);
        return { codigo: pedido.codigo, total: pedido.total };
    }

    const { data, error } = await supabase.rpc('crear_pedido', {
        p_nombre: cliente.nombre,
        p_telefono: soloDigitos(cliente.telefono),
        p_direccion: cliente.direccion,
        p_zona: zona.id,
        p_metodo_pago: metodoPago,
        p_tasa: tasa,
        p_items: items.map((it) => ({ variant_id: it.variantId, quantity: it.quantity })),
        // El servidor recalcula el envío con la misma fórmula (no se confía en el precio del navegador)
        p_tipo_envio: envio?.tipo || 'express',
        p_lat: envio?.lat ?? null,
        p_lon: envio?.lon ?? null,
    });
    if (error) throw new Error(error.message);
    return { codigo: data.codigo, total: Number(data.total) };
}

export async function cargarResenas(storeId) {
    if (MODO_DEMO) {
        return leerDemo().resenas
            .filter((r) => r.storeId === storeId)
            .sort((a, b) => b.fecha.localeCompare(a.fecha));
    }
    const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('store_id', storeId)
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(mapResena);
}

/**
 * Solo puede reseñar quien compró: se valida con el código del pedido + teléfono,
 * el pedido debe estar entregado, incluir prendas de esa tienda y no tener ya
 * una reseña para esa tienda.
 */
export async function crearResena({ storeId, codigo, telefono, autor, rating, comentario }) {
    const codigoLimpio = String(codigo || '').trim().toUpperCase();

    if (MODO_DEMO) {
        const db = leerDemo();
        const pedido = db.pedidos.find((p) => p.codigo === codigoLimpio && p.telefono === soloDigitos(telefono));
        if (!pedido) throw new Error('No encontramos un pedido con ese código y teléfono.');
        if (pedido.estado !== 'entregado') throw new Error('Podrás reseñar cuando tu pedido haya sido entregado.');
        if (!pedido.lineas.some((l) => l.storeId === storeId)) throw new Error('Ese pedido no incluye prendas de esta tienda.');
        if (db.resenas.some((r) => r.storeId === storeId && r.codigo === codigoLimpio)) {
            throw new Error('Ya dejaste una reseña para esta tienda con ese pedido.');
        }
        db.resenas.push({
            id: Date.now(),
            storeId,
            codigo: codigoLimpio,
            autor: autor.trim() || 'Cliente',
            rating,
            comentario: comentario.trim(),
            fecha: new Date().toISOString(),
        });
        guardarDemo(db);
        return;
    }

    const { error } = await supabase.rpc('crear_resena', {
        p_store_id: storeId,
        p_codigo: codigoLimpio,
        p_telefono: soloDigitos(telefono),
        p_autor: autor,
        p_rating: rating,
        p_comentario: comentario,
    });
    if (error) throw new Error(error.message);
}

// --- Seguimiento de pedido (cliente) ---------------------------------------

export const ESTADOS_PEDIDO = [
    { id: 'pendiente', label: 'Recibido', detalle: 'La tienda está confirmando que tiene tus prendas.' },
    { id: 'confirmado', label: 'Confirmado', detalle: 'Tus prendas están listas para salir.' },
    { id: 'en_camino', label: 'En camino', detalle: 'El motorizado va hacia tu dirección.' },
    { id: 'entregado', label: 'Entregado', detalle: '¡Disfrútalas! Ya puedes dejar tu reseña.' },
];

/** Devuelve el pedido (sin datos sensibles) si coinciden código y teléfono. */
export async function buscarPedido(codigo, telefono) {
    const c = String(codigo || '').trim().toUpperCase();
    const t = soloDigitos(telefono);
    if (MODO_DEMO) {
        const p = leerDemo().pedidos.find((x) => x.codigo === c && x.telefono === t);
        if (!p) return null;
        return {
            codigo: p.codigo, estado: p.estado, total: p.total, fecha: p.fecha,
            lineas: p.lineas.map((l) => ({ nombre: l.nombre, talla: l.talla, cantidad: l.cantidad, storeId: l.storeId })),
        };
    }
    const { data, error } = await supabase.rpc('buscar_pedido', { p_codigo: c, p_telefono: t });
    if (error) throw new Error(error.message);
    return data;
}

// --- Solicitud de tienda nueva --------------------------------------------

export async function enviarSolicitudTienda(s) {
    if (MODO_DEMO) {
        const lista = JSON.parse(localStorage.getItem('solicitudes_demo') || '[]');
        lista.push({ ...s, fecha: new Date().toISOString() });
        localStorage.setItem('solicitudes_demo', JSON.stringify(lista));
        return;
    }
    const { error } = await supabase.from('store_applications').insert({
        store_name: s.tienda, contact: s.contacto, phone: soloDigitos(s.telefono), instagram: s.instagram,
        zone: s.zona, category: s.categoria, origin: s.origen, message: s.mensaje,
    });
    if (error) throw error;
}

// --- Administración ---------------------------------------------------------

export async function listarPedidos() {
    if (MODO_DEMO) return [...leerDemo().pedidos].reverse();
    const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .order('created_at', { ascending: false })
        .limit(200);
    if (error) throw error;
    return data.map((o) => ({
        codigo: o.code,
        cliente: { nombre: o.customer_name, telefono: o.phone, direccion: o.address },
        telefono: o.phone,
        zona: o.zone,
        metodoPago: o.payment_method,
        subtotal: Number(o.subtotal),
        delivery: Number(o.delivery_fee),
        total: Number(o.total),
        estado: o.status,
        fecha: o.created_at,
        lineas: o.order_items.map((i) => ({
            id: i.id, productId: i.product_id, storeId: i.store_id, nombre: i.name, talla: i.size,
            precio: Number(i.unit_price), cantidad: i.quantity,
            pago: Number(i.store_payout), estadoTienda: i.store_status,
        })),
    }));
}

export async function cambiarEstadoPedido(codigo, estado) {
    if (MODO_DEMO) {
        const db = leerDemo();
        const p = db.pedidos.find((x) => x.codigo === codigo);
        if (!p) throw new Error('Pedido no encontrado');
        // Al cancelar, el stock vuelve a la tienda (igual que el trigger de Supabase)
        if (estado === 'cancelado' && p.estado !== 'cancelado') {
            for (const l of p.lineas) {
                const prod = db.productos.find((x) => x.id === l.productId);
                const v = prod?.variants.find((x) => x.size === l.talla);
                if (v) v.stock += l.cantidad;
            }
        }
        p.estado = estado;
        guardarDemo(db);
        return;
    }
    const { error } = await supabase.from('orders').update({ status: estado }).eq('code', codigo);
    if (error) throw error;
}

// --- Panel de tienda --------------------------------------------------------

export async function actualizarStock(variantId, stock) {
    const valor = Math.max(0, Math.floor(Number(stock) || 0));
    if (MODO_DEMO) {
        const db = leerDemo();
        for (const p of db.productos) {
            const v = p.variants.find((x) => x.id === variantId);
            if (v) v.stock = valor;
        }
        guardarDemo(db);
        return valor;
    }
    const { error } = await supabase.from('variants').update({ stock: valor }).eq('id', variantId);
    if (error) throw error;
    return valor;
}

/** Crea una prenda nueva con sus tallas. En producción queda pendiente de aprobación. */
export async function crearProducto(producto) {
    if (MODO_DEMO) {
        const db = leerDemo();
        const id = Date.now();
        const nuevo = {
            ...producto,
            id,
            variants: producto.variants.map((v) => ({ ...v, id: `${id}-${v.size}` })),
        };
        db.productos.unshift(nuevo);
        guardarDemo(db);
        return nuevo;
    }
    const { variants, ...resto } = producto;
    const { data, error } = await supabase
        .from('products')
        .insert({
            store_id: resto.storeId,
            name: resto.name,
            description: resto.description,
            ficha: resto.ficha || {},
            price: resto.price,
            image_url: resto.image,
            category: resto.category,
            style: resto.style,
            occasions: resto.occasions,
            delivery_express: resto.deliveryExpress,
        })
        .select()
        .single();
    if (error) throw error;
    const { error: errorVariantes } = await supabase
        .from('variants')
        .insert(variants.map((v) => ({ product_id: data.id, size: v.size, color: v.color, stock: v.stock })));
    if (errorVariantes) throw errorVariantes;
    return null; // pendiente de aprobación: todavía no aparece en el catálogo público
}

/**
 * Inventario completo de una tienda para su panel, incluidas las prendas que
 * aún esperan aprobación (el catálogo público solo trae las aprobadas).
 */
export async function cargarInventario(storeId) {
    if (MODO_DEMO) return leerDemo().productos.filter((p) => p.storeId === storeId);
    const { data, error } = await supabase
        .from('products')
        .select('*, variants(*)')
        .eq('store_id', storeId)
        .eq('active', true)
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(mapProducto);
}

// --- Sesión (Supabase Auth con enlace al correo, sin contraseñas) ------------

/** Envía un enlace de acceso al correo. Al abrirlo, vuelve a `volverA`. */
export async function entrarConCorreo(correo, volverA) {
    const email = String(correo).trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Escribe un correo válido.');
    // Con mala conexión la petición puede quedarse colgada: se corta a los 20 s
    const limite = new Promise((_, rechazar) =>
        setTimeout(() => rechazar(new Error('La conexión está muy lenta. Inténtalo de nuevo en un momento.')), 20000));
    const { error } = await Promise.race([
        supabase.auth.signInWithOtp({
            email,
            // Solo entran cuentas que el equipo ya creó: nadie se registra solo
            options: { emailRedirectTo: volverA, shouldCreateUser: false },
        }),
        limite,
    ]);
    if (error) throw new Error('No se pudo enviar el enlace. ¿Ese correo está dado de alta?');
}

/**
 * Acceso de clientes: el mismo enlace al correo, pero si la cuenta no existe se crea sola.
 * (Requiere tener activado "Allow new users to sign up" en Supabase → Authentication.)
 */
export async function entrarComoCliente(correo, volverA) {
    const email = String(correo).trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Escribe un correo válido.');
    if (MODO_DEMO) throw new Error('En la demostración no hay cuentas. Pon tu dirección y pide como invitado.');
    const limite = new Promise((_, rechazar) =>
        setTimeout(() => rechazar(new Error('La conexión está muy lenta. Inténtalo de nuevo en un momento.')), 20000));
    const { error } = await Promise.race([
        supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: volverA, shouldCreateUser: true } }),
        limite,
    ]);
    if (error) throw new Error('No se pudo enviar el enlace. Inténtalo de nuevo.');
}

/** Entrar con Google o Facebook (hay que activarlos en Supabase → Authentication → Providers). */
export async function entrarConProveedor(proveedor, volverA) {
    if (MODO_DEMO) throw new Error('En la demostración no hay cuentas. Pon tu dirección y pide como invitado.');
    const { error } = await supabase.auth.signInWithOAuth({ provider: proveedor, options: { redirectTo: volverA } });
    if (error) throw new Error('Este acceso todavía no está activo. Usa tu correo por ahora.');
}

/** Guarda la dirección de entrega en la cuenta del cliente (en sus datos de usuario, sin tablas nuevas). */
export async function guardarEntregaEnCuenta(entrega) {
    if (MODO_DEMO) return;
    const { error } = await supabase.auth.updateUser({ data: { entrega } });
    if (error) throw error;
}

export async function salir() {
    if (!MODO_DEMO) await supabase.auth.signOut();
}

/** Llama a cb(usuario | null) al iniciar y cada vez que cambia la sesión. Devuelve la función para dejar de escuchar. */
export function escucharSesion(cb) {
    if (MODO_DEMO) return () => {};
    const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
        // Se difiere para no llamar a Supabase dentro del propio aviso de sesión
        setTimeout(() => cb(sesion?.user ?? null), 0);
    });
    return () => data.subscription.unsubscribe();
}

/** Qué puede hacer el usuario: { admin: boolean, tiendas: [tienda] } */
export async function cargarAcceso(usuario) {
    if (MODO_DEMO) return { admin: true, tiendas: leerDemo().tiendas };
    if (!usuario) return { admin: false, tiendas: [] };
    const [admin, miembros] = await Promise.all([
        supabase.rpc('es_admin'),
        supabase.from('store_members').select('store_id').eq('user_id', usuario.id),
    ]);
    if (admin.error || miembros.error) throw admin.error || miembros.error;
    // Un admin puede abrir el panel de cualquier tienda (activas o no)
    let consulta = supabase.from('stores').select('*').order('name');
    if (!admin.data) consulta = consulta.in('id', miembros.data.map((m) => m.store_id));
    const tiendas = admin.data || miembros.data.length ? await consulta : { data: [] };
    if (tiendas.error) throw tiendas.error;
    return { admin: !!admin.data, tiendas: tiendas.data.map(mapTienda) };
}

// --- Moderación (solo administradores) ----------------------------------------

/** Prendas que las tiendas subieron y esperan revisión de calidad. */
export async function listarPendientes() {
    if (MODO_DEMO) return []; // en la demo las prendas se publican al momento
    const { data, error } = await supabase
        .from('products')
        .select('*, variants(*)')
        .eq('approved', false)
        .eq('active', true)
        .order('created_at');
    if (error) throw error;
    return data.map(mapProducto);
}

/** Aprueba (se publica) o rechaza (se desactiva) una prenda. */
export async function moderarProducto(id, aprobar) {
    if (MODO_DEMO) return;
    const cambio = aprobar ? { approved: true } : { active: false };
    const { error } = await supabase.from('products').update(cambio).eq('id', id);
    if (error) throw error;
}

/** Solicitudes del formulario «Vende con nosotros», las más nuevas primero. */
export async function listarSolicitudes() {
    if (MODO_DEMO) return JSON.parse(localStorage.getItem('solicitudes_demo') || '[]').reverse();
    const { data, error } = await supabase
        .from('store_applications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);
    if (error) throw error;
    return data.map((r) => ({
        tienda: r.store_name, contacto: r.contact, telefono: r.phone, instagram: r.instagram,
        zona: r.zone, categoria: r.category, origen: r.origin, mensaje: r.message, fecha: r.created_at,
    }));
}

// --- Fotos de prendas (Supabase Storage, bucket público «fotos») ---------------

/**
 * Comprime y sube la foto de una prenda. Devuelve la URL pública.
 * Se guarda en fotos/<id de la tienda>/…: la seguridad del bucket solo deja
 * escribir a la propia tienda en su carpeta.
 */
export async function subirFoto(storeId, archivo) {
    if (MODO_DEMO) {
        // Más pequeña en la demo: se guarda en el navegador, que tiene poco espacio
        return blobADataUrl(await comprimirFoto(archivo, 600));
    }
    const blob = await comprimirFoto(archivo);
    const ruta = `${storeId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error } = await supabase.storage.from('fotos').upload(ruta, blob, {
        contentType: 'image/jpeg',
        cacheControl: '31536000', // la foto nunca cambia: el navegador la guarda un año
    });
    if (error) throw new Error('No se pudo subir la foto. Revisa tu conexión e inténtalo de nuevo.');
    return supabase.storage.from('fotos').getPublicUrl(ruta).data.publicUrl;
}

// --- Pedidos en vivo para la tienda (estilo DoorDash) ------------------------

export const ESTADOS_TIENDA = {
    nuevo: { label: 'Nuevo', color: 'bg-rose-100 text-rose-700' },
    aceptado: { label: 'Aceptado', color: 'bg-sky-100 text-sky-800' },
    listo: { label: 'Listo para recoger', color: 'bg-emerald-100 text-emerald-800' },
    sin_stock: { label: 'Sin stock', color: 'bg-gray-200 text-gray-600' },
};

/**
 * Historial de ventas de la tienda desde una fecha (para reportes). Solo sus líneas.
 * Cada pedido: { codigo, estado, fecha, zona, cliente, metodoPago, tasa, lineas[] }
 */
export async function ventasDeMiTienda(storeId, desde) {
    const desdeMs = new Date(desde).getTime();
    if (MODO_DEMO) {
        return leerDemo().pedidos
            .filter((p) => new Date(p.fecha).getTime() >= desdeMs && p.lineas.some((l) => l.storeId === storeId))
            .map((p) => ({
                codigo: p.codigo, estado: p.estado, fecha: p.fecha, zona: p.zona,
                cliente: (p.cliente?.nombre || '').split(' ')[0], metodoPago: p.metodoPago, tasa: p.tasa ?? null,
                lineas: p.lineas.filter((l) => l.storeId === storeId).map((l, i) => ({
                    id: l.id ?? `${p.codigo}-${i}`, nombre: l.nombre, talla: l.talla, cantidad: l.cantidad,
                    precio: l.precio, pago: l.pago ?? l.precio * l.cantidad, estadoTienda: l.estadoTienda || 'nuevo',
                })),
            }))
            .reverse();
    }
    const { data, error } = await supabase.rpc('ventas_de_mi_tienda', { p_store_id: storeId, p_desde: new Date(desdeMs).toISOString() });
    if (error) throw error;
    return data.map((p) => ({
        ...p,
        tasa: p.tasa != null ? Number(p.tasa) : null,
        lineas: p.lineas.map((l) => ({ ...l, precio: Number(l.precio), pago: Number(l.pago) })),
    }));
}

/** Pedidos de los últimos 30 días que incluyen prendas de esta tienda (solo sus líneas). */
export async function pedidosDeMiTienda(storeId) {
    if (MODO_DEMO) {
        const limite = Date.now() - 30 * 24 * 3600 * 1000;
        return leerDemo().pedidos
            .filter((p) => new Date(p.fecha).getTime() > limite && p.lineas.some((l) => l.storeId === storeId))
            .map((p) => ({
                codigo: p.codigo, estado: p.estado, fecha: p.fecha, zona: p.zona,
                cliente: (p.cliente?.nombre || '').split(' ')[0],
                lineas: p.lineas.filter((l) => l.storeId === storeId).map((l, i) => ({
                    id: l.id ?? `${p.codigo}-${i}`, nombre: l.nombre, talla: l.talla, cantidad: l.cantidad,
                    precio: l.precio, pago: l.pago ?? l.precio * l.cantidad, estadoTienda: l.estadoTienda || 'nuevo',
                })),
            }))
            .reverse();
    }
    const { data, error } = await supabase.rpc('pedidos_de_mi_tienda', { p_store_id: storeId });
    if (error) throw error;
    return data.map((p) => ({
        ...p,
        lineas: p.lineas.map((l) => ({ ...l, precio: Number(l.precio), pago: Number(l.pago) })),
    }));
}

/** La tienda responde por una prenda del pedido: aceptado | listo | sin_stock */
export async function cambiarEstadoLinea(lineaId, estado) {
    if (MODO_DEMO) {
        const db = leerDemo();
        for (const p of db.pedidos) {
            p.lineas.forEach((l, i) => {
                if ((l.id ?? `${p.codigo}-${i}`) === lineaId) l.estadoTienda = estado;
            });
            // Igual que el trigger de la base: si todas aceptan, el pedido se confirma
            if (p.estado === 'pendiente' && p.lineas.every((l) => ['aceptado', 'listo'].includes(l.estadoTienda))) {
                p.estado = 'confirmado';
            }
        }
        guardarDemo(db);
        return;
    }
    const { error } = await supabase.from('order_items').update({ store_status: estado }).eq('id', lineaId);
    if (error) throw error;
}

/**
 * Llama a cb() cada vez que entra o cambia un pedido.
 * storeId = solo los de esa tienda; null = todos (administración).
 * Devuelve la función para dejar de escuchar.
 */
export function escucharPedidos(storeId, cb) {
    if (MODO_DEMO) {
        // Otra pestaña (el cliente comprando) cambia localStorage → evento «storage»
        const alCambiar = (e) => { if (!e.key || e.key === CLAVE_DEMO) cb(); };
        const local = () => cb();
        window.addEventListener('storage', alCambiar);
        window.addEventListener('demo-cambio', local);
        return () => {
            window.removeEventListener('storage', alCambiar);
            window.removeEventListener('demo-cambio', local);
        };
    }
    const canal = supabase.channel(`pedidos-${storeId ?? 'admin'}-${Math.random().toString(36).slice(2, 7)}`);
    canal.on('postgres_changes', {
        event: '*', schema: 'public', table: 'order_items',
        ...(storeId != null ? { filter: `store_id=eq.${storeId}` } : {}),
    }, () => cb());
    if (storeId == null) {
        canal.on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => cb());
    }
    canal.subscribe();
    // Respaldo por si la conexión en vivo se cae (datos móviles inestables)
    const respaldo = setInterval(cb, 60000);
    return () => { clearInterval(respaldo); supabase.removeChannel(canal); };
}

/** WhatsApp privado de cada tienda (solo administradores): { [storeId]: '58412…' } */
export async function cargarContactosTiendas() {
    if (MODO_DEMO) return {};
    const { data, error } = await supabase.from('store_private').select('store_id, whatsapp');
    if (error) throw error;
    return Object.fromEntries(data.filter((r) => r.whatsapp).map((r) => [r.store_id, r.whatsapp]));
}
