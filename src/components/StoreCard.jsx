// src/components/StoreCard.jsx
//
// Tarjeta de tienda al estilo DoorDash: foto redondeada, nombre en negrita,
// valoración y tiempo, y el costo de envío a la zona elegida.

import { useNavigate } from 'react-router-dom';
import Precio from './Precio';
import { fotoSuave } from '../lib/suave';

const PORTADA_GENERICA = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop&q=80';

export default function StoreCard({ store, productCount, previewProducts = [], tarifa }) {
    const navigate = useNavigate();
    const abrir = () => navigate(`/tienda/${store.slug || store.id}`);

    return (
        <article onClick={abrir} className="group cursor-pointer">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-lavanda">
                <img
                    src={store.banner || store.image || PORTADA_GENERICA}
                    alt={store.name}
                    loading="lazy"
                    {...fotoSuave}
                    className="foto-suave absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                {store.founder && (
                    <span className="absolute top-2 left-2 rounded-full bg-white text-tinta text-[11px] font-semibold px-2 py-0.5">
                        <span className="text-cobalto">◆</span> Fundadora
                    </span>
                )}
                {store.logo && (
                    <img src={store.logo} alt="" className="absolute bottom-2 left-2 w-9 h-9 rounded-full object-cover border-2 border-white" />
                )}
            </div>

            <div className="pt-2.5">
                <h3 className="text-[16px] font-bold text-tinta truncate">
                    {store.name}
                    {store.verified && <span className="ml-1 text-cobalto text-[13px]" title="Ropa original verificada">✓</span>}
                </h3>
                <p className="text-[14px] text-gray-600 truncate">
                    {store.rating != null
                        ? <><span className="font-semibold text-tinta">{store.rating.toFixed(1)}★</span>{store.reviewsCount ? ` (${store.reviewsCount})` : ''}</>
                        : 'Nueva'}
                    {typeof productCount === 'number' && ` · ${productCount} prendas`}
                </p>
                {typeof tarifa === 'number' && <p className="text-[14px] text-gray-600"><Precio usd={tarifa} enLinea claseRef="text-gray-400" /> de envío</p>}
            </div>

            {previewProducts.length > 0 && (
                <div className="mt-2 grid grid-cols-5 gap-1.5">
                    {previewProducts.slice(0, 5).map((p) => (
                        <div key={p.id} className="aspect-square rounded-lg bg-lavanda overflow-hidden">
                            <img src={p.image} alt={p.name} loading="lazy" {...fotoSuave} className="foto-suave w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            )}
        </article>
    );
}
