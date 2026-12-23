// src/components/MenuLateral.jsx
//
// Menú lateral al estilo DoorDash: accesos principales, categorías de prenda,
// estilos y ocasiones. Los filtros viven en la dirección
// (/?categoria=…&estilo=…&ocasion=…), así funcionan desde cualquier página.
// En escritorio está fijo a la izquierda; en teléfono se abre como cajón.

import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useCatalogo } from '../context/CatalogoContext';
import { garmentTypes, styleTypes, occasionsList } from '../data/mockData';

function Item({ to, icono, activo, onClick, children }) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition ${activo ? 'bg-indigo-50 text-cobalto font-semibold' : 'text-tinta hover:bg-gray-100'}`}
        >
            <span aria-hidden className="w-6 text-center text-lg leading-none">{icono}</span>
            <span className="truncate">{children}</span>
        </Link>
    );
}

function Titulo({ children }) {
    return <p className="px-3 pt-5 pb-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-gray-500">{children}</p>;
}

export default function MenuLateral({ abierto, onCerrar }) {
    const { productos } = useCatalogo();
    const { pathname } = useLocation();
    const [params] = useSearchParams();
    const enHome = pathname === '/';
    const actual = (clave) => (enHome ? params.get(clave) : null);
    const enInicio = enHome && !actual('categoria') && !actual('estilo') && !actual('ocasion');

    // Solo lo que tiene prendas publicadas.
    const categorias = garmentTypes.filter((g) => g.id !== 'todas' && productos.some((p) => p.category === g.id));
    const estilos = styleTypes.filter((s) => productos.some((p) => p.style === s.id));
    const ocasiones = occasionsList.filter((o) => productos.some((p) => Array.isArray(p.occasions) && p.occasions.includes(o.id)));

    // Tocar un filtro conserva los demás; tocar el activo lo quita.
    const enlace = (clave, valor) => {
        const nuevos = new URLSearchParams(enHome ? params : undefined);
        if (nuevos.get(clave) === valor) nuevos.delete(clave); else nuevos.set(clave, valor);
        const q = nuevos.toString();
        return q ? `/?${q}` : '/';
    };

    const grupo = (titulo, clave, lista) => lista.length > 0 && (
        <>
            <Titulo>{titulo}</Titulo>
            {lista.map((x) => (
                <Item key={x.id} to={enlace(clave, x.id)} icono={x.icon} activo={actual(clave) === x.id} onClick={onCerrar}>{x.name}</Item>
            ))}
        </>
    );

    const contenido = (
        <nav className="p-3 pb-8 space-y-0.5">
            <Item to="/" icono="⌂" activo={enInicio} onClick={onCerrar}>Inicio</Item>
            <Item to="/favoritos" icono="♡" activo={pathname === '/favoritos'} onClick={onCerrar}>Favoritos</Item>
            <Item to="/pedido" icono="⏱" activo={pathname === '/pedido'} onClick={onCerrar}>Sigue tu pedido</Item>

            {grupo('Categorías', 'categoria', categorias)}
            {grupo('Estilo', 'estilo', estilos)}
            {grupo('Ocasión', 'ocasion', ocasiones)}

            <Titulo>Tiendas</Titulo>
            <Item to="/vender" icono="🏪" activo={pathname === '/vender'} onClick={onCerrar}>Vende con nosotros</Item>
            <Item to="/dashboard" icono="▦" activo={pathname === '/dashboard'} onClick={onCerrar}>Panel de tienda</Item>
            <Item to="/bienvenida" icono="◆" activo={false} onClick={onCerrar}>Quiénes somos</Item>
        </nav>
    );

    const columnaFija = true;

    return (
        <>
            {columnaFija && <aside className="hidden lg:block w-64 shrink-0 border-r border-gray-200 bg-white sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto [scrollbar-width:thin]">
                {contenido}
            </aside>}

            {/* Menú del teléfono: siempre montado para poder animar la entrada y la salida */}
            <div className={`lg:hidden fixed inset-0 z-50 ${abierto ? '' : 'pointer-events-none'}`} inert={!abierto} aria-hidden={!abierto}>
                <button
                    className={`absolute inset-0 bg-black/40 active:scale-100 transition-opacity duration-300 ${abierto ? 'opacity-100' : 'opacity-0'}`}
                    onClick={onCerrar} aria-label="Cerrar menú" tabIndex={abierto ? 0 : -1}
                />
                <aside className={`absolute inset-y-0 left-0 w-[82%] max-w-[300px] bg-white overflow-y-auto shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.3,1)] ${abierto ? 'translate-x-0' : '-translate-x-full'}`}>
                    {contenido}
                </aside>
            </div>
        </>
    );
}
