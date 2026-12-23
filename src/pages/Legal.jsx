// src/pages/Legal.jsx
//
// BORRADOR de textos legales. Antes del lanzamiento deben revisarse con un
// abogado venezolano (Ley de Protección al Consumidor / SUNDDE, protección de datos).

import { useParams, Link } from 'react-router-dom';
import { MARCA } from '../config/marca';

const DOCS = {
    terminos: {
        titulo: 'Términos y condiciones',
        actualizado: '22 de diciembre de 2026',
        secciones: [
            ['1. Quiénes somos', `${MARCA.nombre} (en adelante, «la plataforma») es un mercado en línea que conecta a clientes con tiendas y marcas venezolanas y coordina la entrega de sus pedidos. Responsable: Carlos Eduardo Gómez Rodríguez, persona natural, con domicilio en Barcelona, estado Anzoátegui, Venezuela. Contacto: perchavenezuela@gmail.com.`],
            ['2. Aceptación', 'Al usar la plataforma, crear una cuenta o hacer un pedido aceptas estos términos y la Política de privacidad. Si no estás de acuerdo, no uses la plataforma. Debes ser mayor de 18 años o contar con autorización de tu representante.'],
            ['3. Quién vende', 'Cada prenda la vende la tienda que la publica. La tienda es responsable de la descripción, la talla, la calidad, la originalidad y la disponibilidad de lo que vende. La plataforma actúa como intermediaria: muestra el catálogo, recibe el pedido, lo transmite a la tienda y coordina el pago y la entrega.'],
            ['4. Cuenta y pedidos como invitado', 'Puedes comprar sin cuenta indicando tu nombre, teléfono y dirección. Si creas una cuenta (con tu correo, Google o Facebook), eres responsable de mantener el acceso a ese correo o perfil y de la veracidad de tus datos. Podemos suspender cuentas usadas para fraude, pedidos falsos o abuso.'],
            ['5. Precios y moneda', 'Los precios se fijan en dólares estadounidenses como referencia y se muestran en bolívares a la tasa oficial del Banco Central de Venezuela (BCV) del día. El monto en bolívares queda fijado al confirmar el pedido y se mantiene durante el tiempo indicado para pagarlo. Los precios incluyen los impuestos que correspondan, salvo que se indique lo contrario.'],
            ['6. Pagos', 'Aceptamos los métodos que se muestran al confirmar (por ejemplo, Pago Móvil, transferencia o efectivo en la entrega). El pedido se procesa cuando se verifica el pago, salvo en pagos contra entrega. Nunca te pediremos claves bancarias ni códigos de verificación.'],
            ['7. Disponibilidad y confirmación', 'Al recibir tu pedido, la tienda confirma que tiene la prenda en la talla elegida. Si no la tiene, te avisamos y puedes elegir otra prenda o recibir la devolución total de lo pagado por ella.'],
            ['8. Entregas y tiempos', 'En Lechería, Barcelona y Puerto La Cruz la entrega la hace un motorizado; el costo depende de la zona y se muestra antes de confirmar. Para otras ciudades el envío (encomienda o delivery) se coordina con la tienda y su costo se informa antes de despachar. Los tiempos que muestra la app son estimados según la distancia entre la tienda y tu dirección y pueden variar por tráfico, clima, fallas de servicio o disponibilidad. Debes estar en la dirección indicada y responder al teléfono; si la entrega no puede hacerse por causas imputables al cliente, el nuevo envío puede tener costo.'],
            ['9. Cambios, devoluciones y garantía', 'Se rigen por la política de Cambios y devoluciones publicada en la plataforma, sin perjuicio de los derechos que te reconoce la legislación venezolana de protección al consumidor.'],
            ['10. Originalidad', 'Solo aceptamos tiendas con marca propia o mercancía original. Está prohibido publicar réplicas o falsificaciones. Si recibes una prenda que no corresponde a lo publicado, escríbenos: la revisamos con la tienda y, de confirmarse, procede el cambio o la devolución.'],
            ['11. Reseñas y contenido', 'Solo puede reseñar quien tenga un pedido entregado. No se permiten insultos, datos personales de terceros, publicidad ni contenido falso; podemos retirar reseñas que incumplan estas reglas. Las fotos y textos de cada tienda son de su propiedad o están autorizados por ella.'],
            ['12. Uso permitido', 'No está permitido usar la plataforma para fines ilícitos, hacer pedidos falsos, intentar acceder a cuentas ajenas, extraer datos de forma automatizada ni afectar su funcionamiento.'],
            ['13. Responsabilidad', 'La plataforma hace lo razonable para que el servicio funcione de forma continua, pero no garantiza que esté libre de interrupciones. No respondemos por retrasos o fallas causados por terceros (bancos, operadoras, servicio eléctrico, internet) ni por fuerza mayor. Nada de lo anterior limita los derechos irrenunciables del consumidor.'],
            ['14. Cambios en estos términos', 'Podemos actualizar estos términos. Publicaremos la versión vigente con su fecha; los cambios no afectan pedidos ya confirmados.'],
            ['15. Ley aplicable', 'Estos términos se rigen por las leyes de la República Bolivariana de Venezuela. Cualquier controversia se intentará resolver primero de forma amistosa a través de nuestro contacto de soporte.'],
        ],
    },
    privacidad: {
        titulo: 'Política de privacidad',
        secciones: [
            ['Qué datos pedimos', 'Nombre, teléfono y dirección de entrega para procesar y entregar tu pedido. Si creas una cuenta, también tu correo (o el nombre y correo que te dé Google o Facebook) y tu dirección guardada.'],
            ['Con quién los compartimos', 'Con la tienda que prepara tu pedido (solo lo necesario) y con la persona que hace la entrega. No vendemos ni cedemos tus datos.'],
            ['Cuánto tiempo los guardamos', 'Mientras sea necesario para atender tu pedido, cambios y garantías, y para cumplir obligaciones legales.'],
            ['Tus derechos', 'Puedes pedirnos por WhatsApp que corrijamos o eliminemos tus datos.'],
            ['Buscador de direcciones', 'Lo que escribes en el buscador de direcciones se consulta en un servicio de mapas basado en OpenStreetMap para sugerirte resultados.'],
            ['Cookies', 'La app guarda tu carrito y tu dirección en tu propio navegador. No usamos cookies publicitarias.'],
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
            {d.actualizado && <p className="text-sm text-gray-500 mt-2">Última actualización: {d.actualizado}</p>}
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
