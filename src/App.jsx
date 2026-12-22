// src/App.jsx

import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { CatalogoProvider, useCatalogo } from './context/CatalogoContext';
import { SesionProvider } from './context/SesionContext';
import AccesoPanel from './components/AccesoPanel';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LocationBar from './components/LocationBar';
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
import { ZONAS } from './config/marca';
import { reiniciarDemo } from './lib/datos';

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

export default function App() {
    const [currentZone, setCurrentZone] = useState(ZONAS[0]);

    return (
        <SesionProvider>
        <CatalogoProvider>
            <CartProvider>
                <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                    <div className="min-h-screen flex flex-col bg-hueso text-tinta font-sans antialiased w-full">
                        <AvisoDemo />
                        <LocationBar currentZone={currentZone} onChangeZone={setCurrentZone} />
                        <Navbar />
                        <main className="flex-1 w-full">
                            <Routes>
                                <Route path="/" element={<Home currentZone={currentZone} />} />
                                <Route path="/tienda/:slug" element={<StoreDetail />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/favoritos" element={<Wishlist />} />
                                <Route path="/dashboard" element={<AccesoPanel rol="tienda"><Dashboard /></AccesoPanel>} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/pedido" element={<SeguirPedido />} />
                                <Route path="/vender" element={<VenderConNosotros />} />
                                <Route path="/admin" element={<AccesoPanel rol="admin"><Admin /></AccesoPanel>} />
                                <Route path="/legal/:doc" element={<Legal />} />
                                <Route path="*" element={
                                    <p className="p-16 text-center font-bold text-gray-500">Página no encontrada.</p>
                                } />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </BrowserRouter>
            </CartProvider>
        </CatalogoProvider>
        </SesionProvider>
    );
}
