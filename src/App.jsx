// src/App.jsx

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { CatalogoProvider, useCatalogo } from './context/CatalogoContext';
import { SesionProvider } from './context/SesionContext';
import AccesoPanel from './components/AccesoPanel';
import Navbar from './components/Navbar';
import MenuLateral from './components/MenuLateral';
import Footer from './components/Footer';
import Home from './pages/Home';
import StoreDetail from './pages/StoreDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import SeguirPedido from './pages/SeguirPedido';
import VenderConNosotros from './pages/VenderConNosotros';
import Admin from './pages/Admin';
import Legal from './pages/Legal';
import Bienvenida from './pages/Bienvenida';
import { ZONAS } from './config/marca';
import { reiniciarDemo } from './lib/datos';
import { leerEntrega, guardarEntrega, bienvenidaVista, marcarBienvenidaVista } from './lib/entrega';

// Aviso visible mientras la app usa datos de ejemplo (sin Supabase)
function AvisoDemo() {
    const { modoDemo } = useCatalogo();
    if (!modoDemo) return null;
    return (
        <div className="bg-cobalto text-white etiqueta text-center px-3 py-1.5">
            Demostración · tiendas y prendas de ejemplo ·{' '}
            <button
                className="underline"
                onClick={() => { reiniciarDemo(); window.location.reload(); }}
            >
                Reiniciar demo
            </button>
        </div>
    );
}

// Rutas y estructura. La página de entrada (/bienvenida) va a pantalla completa,
// sin barra ni menú lateral; el resto usa la estructura normal.
function Rutas() {
    const { pathname } = useLocation();
    const navegar = useNavigate();
    const tipoNavegacion = useNavigationType();

    // Al entrar a otra página se empieza arriba; al volver atrás se respeta
    // donde estaba el navegador.
    useEffect(() => {
        if (tipoNavegacion !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname, tipoNavegacion]);
    const [entrega, setEntrega] = useState(leerEntrega);
    const [menuAbierto, setMenuAbierto] = useState(false);
    const currentZone = ZONAS.find((z) => z.id === entrega?.zonaId) || ZONAS[0];

    const elegirEntrega = (nueva) => {
        guardarEntrega(nueva);
        setEntrega(nueva);
        navegar('/');
    };

    const enEntrada = pathname === '/bienvenida';
    useEffect(() => { if (enEntrada) marcarBienvenidaVista(); }, [enEntrada]);

    // La primera visita sin dirección abre la página de entrada
    if (pathname === '/' && !entrega && !bienvenidaVista()) return <Navigate to="/bienvenida" replace />;

    if (enEntrada) {
        return (
            <div className="min-h-screen flex flex-col bg-white text-tinta font-sans antialiased w-full">
                <AvisoDemo />
                <div className="animate-pagina"><Bienvenida entrega={entrega} onEntrega={elegirEntrega} /></div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-white text-tinta font-sans antialiased w-full">
            <AvisoDemo />
            <Navbar currentZone={currentZone} entrega={entrega} onAbrirMenu={() => setMenuAbierto(true)} />
            <div className="flex-1 flex w-full">
            <MenuLateral abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />
            <div className="flex-1 min-w-0 flex flex-col">
            <main className="flex-1 w-full">
                {/* La clave hace que cada página entre con un fundido suave */}
                <div key={pathname} className="animate-pagina">
                <Routes>
                    <Route path="/" element={<Home currentZone={currentZone} entrega={entrega} />} />
                    <Route path="/tienda/:slug" element={<StoreDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/favoritos" element={<Wishlist />} />
                    <Route path="/dashboard" element={<AccesoPanel rol="tienda"><Dashboard /></AccesoPanel>} />
                    <Route path="/checkout" element={<Checkout entrega={entrega} />} />
                    <Route path="/pedido" element={<SeguirPedido />} />
                    <Route path="/nosotros" element={<Navigate to="/bienvenida" replace />} />
                    <Route path="/vender" element={<VenderConNosotros />} />
                    <Route path="/admin" element={<AccesoPanel rol="admin"><Admin /></AccesoPanel>} />
                    <Route path="/legal/:doc" element={<Legal />} />
                    <Route path="*" element={
                        <p className="p-16 text-center font-bold text-gray-500">Página no encontrada.</p>
                    } />
                </Routes>
                </div>
            </main>
            <Footer />
            </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <SesionProvider>
        <CatalogoProvider>
            <CartProvider>
                <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                    <Rutas />
                </BrowserRouter>
            </CartProvider>
        </CatalogoProvider>
        </SesionProvider>
    );
}
