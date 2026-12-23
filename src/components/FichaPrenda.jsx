// src/components/FichaPrenda.jsx
//
// Lo que ve el cliente sobre la prenda: tela, calce, cuidados y la tabla de
// medidas por talla (resalta la talla que tiene elegida).

import { useState } from 'react';
import { GRUPOS, RASGOS, grupoPorCategoria, medida, fichaTieneDatos } from '../lib/ficha';

const cm = (v) => String(v).replace('.', ',');

export default function FichaPrenda({ producto, tallaElegida }) {
    const [verComo, setVerComo] = useState(false);
    const f = producto.ficha;
    if (!fichaTieneDatos(f)) return null;

    const grupo = GRUPOS[f.grupo] ? f.grupo : grupoPorCategoria(producto.category, producto.name);
    const tallas = (producto.variants || []).map((v) => v.size).filter((t) => f.medidas?.[t]);
    // Solo las columnas que tienen algún valor
    const campos = GRUPOS[grupo].medidas.filter((c) => tallas.some((t) => f.medidas[t]?.[c]));
    const rasgos = RASGOS.filter(([k]) => f[k]);
    const unica = tallas.length === 1 && tallas[0] === 'Única';

    return (
        <div className="space-y-5 border-t border-tinta/10 pt-5">
            {/* Tela y rasgos */}
            <section className="space-y-3">
                <h4 className="etiqueta text-gray-600">Detalles de la prenda</h4>
                {f.tela && (
                    <p className="text-sm text-tinta"><span className="font-semibold">Tela:</span> {f.tela}</p>
                )}
                {f.color && (
                    <p className="text-sm text-tinta"><span className="font-semibold">Color:</span> {f.color}</p>
                )}
                {rasgos.length > 0 && (
                    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {rasgos.map(([k, nombre]) => (
                            <div key={k} className="bg-white border border-tinta/10 px-3 py-2">
                                <dt className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">{nombre}</dt>
                                <dd className="text-[13px] font-semibold text-tinta">{f[k]}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {f.modelo?.altura && (
                    <p className="text-[13px] text-gray-700">
                        Quien la modela mide <span className="font-semibold">{cm(Number(f.modelo.altura).toFixed(2))} m</span> y usa talla <span className="font-semibold">{f.modelo.talla}</span>.
                    </p>
                )}
            </section>

            {/* Medidas */}
            {campos.length > 0 && (
                <section className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                        <h4 className="etiqueta text-gray-600">Medidas de la prenda (cm)</h4>
                        <button type="button" onClick={() => setVerComo((v) => !v)} className="text-[12px] text-cobalto underline underline-offset-2">
                            {verComo ? 'Ocultar' : '¿Cómo se mide?'}
                        </button>
                    </div>

                    {unica ? (
                        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {campos.map((c) => (
                                <div key={c} className="bg-white border border-tinta/10 px-3 py-2">
                                    <dt className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">{medida(c).nombre}</dt>
                                    <dd className="text-[13px] font-semibold text-tinta">{cm(f.medidas['Única'][c] ?? '—')} cm</dd>
                                </div>
                            ))}
                        </dl>
                    ) : (
                        <div className="overflow-x-auto border border-tinta/10 bg-white">
                            <table className="w-full text-[13px] text-center tabular-nums">
                                <thead>
                                    <tr className="bg-tinta/5 text-[11px] uppercase tracking-wider text-gray-600">
                                        <th className="px-2 py-2 text-left font-semibold">Talla</th>
                                        {campos.map((c) => <th key={c} className="px-2 py-2 font-semibold whitespace-nowrap">{medida(c).nombre}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {tallas.map((t) => {
                                        const activa = t === tallaElegida;
                                        return (
                                            <tr key={t} className={`border-t border-tinta/10 ${activa ? 'bg-cobalto/10 font-semibold' : ''}`}>
                                                <td className="px-2 py-2 text-left font-semibold">
                                                    {t}{activa && <span className="sr-only"> (elegida)</span>}
                                                </td>
                                                {campos.map((c) => <td key={c} className="px-2 py-2">{f.medidas[t]?.[c] != null ? cm(f.medidas[t][c]) : '—'}</td>)}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <p className="text-[12px] text-gray-500 leading-relaxed">
                        Son medidas de la prenda, tomadas sobre una mesa. Consejo: mide una prenda tuya que te quede bien y compárala con esta tabla.
                    </p>

                    {verComo && (
                        <ul className="text-[12px] text-gray-700 space-y-1 bg-white border border-tinta/10 p-3">
                            {campos.map((c) => (
                                <li key={c}><span className="font-semibold">{medida(c).nombre}:</span> {medida(c).como}</li>
                            ))}
                        </ul>
                    )}
                </section>
            )}

            {/* Cuidados */}
            {f.cuidados?.length > 0 && (
                <section className="space-y-2">
                    <h4 className="etiqueta text-gray-600">Cuidados</h4>
                    <ul className="flex flex-wrap gap-1.5">
                        {f.cuidados.map((c) => (
                            <li key={c} className="text-[12px] bg-white border border-tinta/10 px-2 py-1">{c}</li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
