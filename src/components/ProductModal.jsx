// src/components/ProductModal.jsx

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Precio from './Precio';
import { useCatalogo } from '../context/CatalogoContext';
import FichaPrenda from './FichaPrenda';
import { fotoSuave } from '../lib/suave';

export default function ProductModal({ product, onClose }) {
    const { addToCart } = useCart();
    const { tiendaPorId } = useCatalogo();
    const variants = product?.variants || [];
    // Preselecciona la primera talla con stock
    const [variantId, setVariantId] = useState(() => variants.find((v) => v.stock > 0)?.id ?? null);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const [saliendo, setSaliendo] = useState(false);

    // Cierra con animación: primero se desvanece y luego se desmonta
    const cerrar = () => {
        if (saliendo) return;
        setSaliendo(true);
        setTimeout(onClose, 180);
    };

    // Esc cierra y la página de atrás no se desplaza mientras está abierta
    useEffect(() => {
        const alTeclado = (e) => { if (e.key === 'Escape') cerrar(); };
        window.addEventListener('keydown', alTeclado);
        const antes = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', alTeclado);
            document.body.style.overflow = antes;
        };
    });

    if (!product) return null;

    const productStore = tiendaPorId(product.storeId);
    const selected = variants.find((v) => v.id === variantId);
    const agotado = !variants.some((v) => v.stock > 0);
    const maxStock = selected?.stock ?? 0;

    const handleAddToCart = () => {
        if (!selected) return;
        addToCart({
            ...product,
            productId: product.id,
            variantId: selected.id,
            size: selected.size,
            quantity: Math.min(quantity, maxStock),
            maxStock,
        }, productStore);
        setAdded(true);
        setTimeout(() => {
            setAdded(false);
            cerrar();
        }, 900);
    };

    return (
        <div
            onClick={(e) => { e.stopPropagation(); cerrar(); }}
            className={`fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm ${saliendo ? 'animate-fade-out' : 'animate-fade-in'}`}
        >
            <div
                className={`bg-hueso max-w-4xl w-full h-full sm:h-auto sm:max-h-[92vh] overflow-y-auto shadow-2xl relative ${saliendo ? 'animate-scale-down' : 'animate-scale-up'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Botón cerrar */}
                <button
                    onClick={cerrar}
                    aria-label="Cerrar"
                    className="fixed sm:absolute top-3 right-3 z-20 w-10 h-10 bg-hueso text-tinta hover:bg-tinta hover:text-hueso flex items-center justify-center text-lg transition"
                >
                    ✕
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Imagen de la Prenda */}
                    <div className="aspect-[4/5] md:aspect-auto md:h-full md:max-h-[92vh] md:sticky md:top-0 bg-[#e7e5de] relative shrink-0">
                        <img
                            src={product.image}
                            alt={product.name}
                            {...fotoSuave}
                            className="foto-suave w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 etiqueta bg-hueso text-tinta px-1.5 py-0.5">
                            {product.category}
                        </span>
                    </div>

                    {/* Detalles del Producto */}
                    <div className="p-5 sm:p-6 md:p-8 flex flex-col space-y-5 sm:space-y-6">
                        <div className="space-y-3">
                            {productStore && (
                                <Link
                                    to={`/tienda/${productStore.slug}`}
                                    onClick={onClose}
                                    className="flex items-center gap-2 w-fit hover:opacity-80"
                                >
                                    <img src={productStore.logo} alt="" className="w-6 h-6 rounded-full object-cover" />
                                    <span className="etiqueta text-tinta underline underline-offset-2">
                                        {productStore.name}
                                    </span>
                                    {productStore.rating != null && (
                                        <span className="etiqueta text-gray-500">★ {productStore.rating.toFixed(1)}</span>
                                    )}
                                </Link>
                            )}

                            <h3 className="titular text-[40px] sm:text-[52px]">
                                {product.name}
                            </h3>

                            <p className="text-xl font-semibold text-tinta">
                                <Precio usd={product.price} enLinea />
                            </p>

                            {product.description && (
                                <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
                            )}
                        </div>

                        {/* Opciones: Talla y Cantidad */}
                        <div className="space-y-4 pt-2">
                            <div>
                                <label className="block etiqueta text-gray-600 mb-2">
                                    {agotado ? 'Agotado por ahora' : 'Talla'}
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {variants.map((v) => {
                                        const sinStock = v.stock <= 0;
                                        return (
                                            <button
                                                key={v.id}
                                                disabled={sinStock}
                                                onClick={() => { setVariantId(v.id); setQuantity(1); }}
                                                title={sinStock ? 'Agotada' : `${v.stock} disponibles`}
                                                className={`min-w-12 flex-1 py-2.5 text-xs font-semibold border transition ${sinStock
                                                        ? 'text-gray-400 border-tinta/10 line-through cursor-not-allowed'
                                                        : variantId === v.id
                                                            ? 'bg-tinta text-hueso border-tinta'
                                                            : 'text-tinta border-tinta/30 hover:border-tinta'
                                                    }`}
                                            >
                                                {v.size}{v.color ? ` · ${v.color}` : ''}
                                            </button>
                                        );
                                    })}
                                </div>
                                {selected && selected.stock <= 2 && (
                                    <p className="etiqueta text-cobalto mt-2">
                                        ¡Última{selected.stock === 1 ? '' : 's'} {selected.stock} en talla {selected.size}!
                                    </p>
                                )}
                            </div>

                            {/* Selector de Cantidad */}
                            <div className="flex items-center justify-between">
                                <span className="etiqueta text-gray-600">Cantidad</span>
                                <div className="flex items-center gap-3 border border-tinta/30 px-3 py-1.5">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="font-black text-gray-600 hover:text-black px-1"
                                    >
                                        -
                                    </button>
                                    <span className="font-extrabold text-sm w-4 text-center">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(Math.min(quantity + 1, maxStock || 1))}
                                        className="font-black text-gray-600 hover:text-black px-1"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Botón de Agregar */}
                            <button
                                onClick={handleAddToCart}
                                disabled={added || !selected}
                                className={`w-full py-4 etiqueta transition active:scale-[0.98] flex items-center justify-center gap-2 disabled:active:scale-100 ${added
                                        ? 'bg-cobalto text-white'
                                        : !selected
                                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                            : 'bg-tinta hover:bg-cobalto text-hueso'
                                    }`}
                            >
                                {added
                                    ? '✦ Agregado a la bolsa'
                                    : !selected
                                        ? 'Sin stock disponible'
                                        : <>Agregar a la bolsa · <Precio usd={product.price * quantity} enLinea claseRef="opacity-70" /></>}
                            </button>
                        </div>

                        {/* Ficha técnica: tela, calce, medidas por talla y cuidados */}
                        <FichaPrenda producto={product} tallaElegida={selected?.size} />
                    </div>
                </div>
            </div>
        </div>
    );
}