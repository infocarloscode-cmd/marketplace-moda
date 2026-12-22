// src/pages/Legal.jsx
//
// BORRADOR de textos legales. Antes del lanzamiento deben revisarse con un
// abogado venezolano (Ley de Protección al Consumidor / SUNDDE, protección de datos).

import { useParams, Link } from 'react-router-dom';
import { MARCA } from '../config/marca';

const DOCS = {
    terminos: {
        titulo: 'Términos y condiciones',
        secciones: [
            ['Qué es la plataforma', `${MARCA.nombre} es un marketplace que conecta a clientes con tiendas y marcas de Lechería, Barcelona y Puerto La Cruz, y coordina la entrega a domicilio. Cada prenda la vende la tienda que la publica.`],
            ['Pedidos y disponibilidad', 'Al confirmar un pedido, la tienda verifica que tiene la prenda. Si no está disponible, te avisamos y te ofrecemos una alternativa o la devolución total de lo pagado.'],
            ['Precios y pagos', 'Los precios se expresan en dólares. Si pagas en bolívares se usa la tasa indicada al momento de confirmar el pedido. El costo de delivery depende de tu zona y se muestra antes de confirmar.'],
            ['Entregas', 'Las entregas se hacen en las zonas indicadas en la app. Los tiempos son estimados y pueden variar por tráfico, clima o disponibilidad.'],
            ['Calidad y originalidad', 'Solo aceptamos tiendas con marca propia o mercancía original. Si recibes una prenda que no es lo que se publicó, escríbenos: la revisamos con la tienda y, de confirmarse, procede la devolución.'],
            ['Reseñas', 'Solo pueden reseñar clientes con un pedido entregado. No se permiten insultos, datos personales de terceros ni contenido falso; podemos retirar reseñas que incumplan estas reglas.'],
        ],
    },
    privacidad: {
        titulo: 'Política de privacidad',
        secciones: [
            ['Qué datos pedimos', 'Nombre, teléfono y dirección de entrega, solo para procesar y entregar tu pedido.'],
            ['Con quién los compartimos', 'Con la tienda que prepara tu pedido (solo lo necesario) y con la persona que hace la entrega. No vendemos ni cedemos tus datos.'],
            ['Cuánto tiempo los guardamos', 'Mientras sea necesario para atender tu pedido, cambios y garantías, y para cumplir obligaciones legales.'],
            ['Tus derechos', 'Puedes pedirnos por WhatsApp que corrijamos o eliminemos tus datos.'],
            ['Cookies', 'La app guarda tu carrito en tu propio navegador. No usamos cookies publicitarias.'],
        ],
    },
    cambios: {
        titulo: 'Cambios y devoluciones',
        secciones: [
            ['Cambio de talla', 'Puedes solicitar cambio de talla dentro de los 3 días siguientes a la entrega, con la prenda sin usar y con sus etiquetas, sujeto a disponibilidad en la tienda.'],
            ['Prenda defectuosa o distinta', 'Si la prenda llega con defecto o no corresponde a lo publicado, la cambiamos o devolvemos el dinero, incluido el delivery.'],
            ['Excepciones', 'Por higiene, trajes de baño y ropa interior solo admiten cambio si tienen defecto de fábrica y conservan su protector.'],
            ['Cómo solicitarlo', 'Escríbenos por WhatsApp con tu código de pedido y fotos de la prenda.'],
        ],
    },
};

export default function Legal() {
    const { doc } = useParams();
    const d = DOCS[doc];
    if (!d) return <p className="p-16 text-center font-bold text-gray-500">Documento no encontrado.</p>;

    return (
        <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
            <h1 className="titular text-5xl">{d.titulo}</h1>
            <p className="text-[11px] text-gray-400">Última actualización: {new Date().getFullYear()}.</p>
            {d.secciones.map(([t, txt]) => (
                <section key={t} className="space-y-1">
                    <h2 className="text-sm font-black text-gray-900">{t}</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">{txt}</p>
                </section>
            ))}
            <div className="flex gap-3 text-xs font-bold pt-4 border-t border-gray-100">
                {Object.entries(DOCS).filter(([k]) => k !== doc).map(([k, v]) => (
                    <Link key={k} to={`/legal/${k}`} className="text-indigo-600 hover:underline">{v.titulo}</Link>
                ))}
            </div>
        </div>
    );
}
