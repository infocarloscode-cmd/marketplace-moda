// src/components/EditorFicha.jsx
//
// Parte del formulario «Publicar prenda» donde la tienda llena la ficha técnica:
// tela, calce, cuidados y las medidas de cada talla. Pensado para el teléfono:
// casi todo se elige con un toque y las medidas se escriben en una tabla.

import { useState } from 'react';
import { CUIDADOS, GRUPOS, OPCIONES, RASGOS, medida } from '../lib/ficha';

const input = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-indigo-600 bg-gray-50 focus:bg-white';
const GRUPOS_PRENDA = ['superior', 'pantalon', 'falda', 'vestido', 'playa'];
const GRUPOS_ACCESORIO = ['bolso', 'correa', 'lentes', 'billetera', 'sinMedidas'];

function Pildoras({ opciones, valor, onCambio }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {opciones.map((o) => {
                const sel = valor === o;
                return (
                    <button key={o} type="button" onClick={() => onCambio(sel ? '' : o)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${sel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                        {o}
                    </button>
                );
            })}
        </div>
    );
}

export default function EditorFicha({ ficha, onCambio, grupo, onCambioGrupo, categoria, tallas, tallasConStock }) {
    const [verComo, setVerComo] = useState(false);
    const poner = (cambios) => onCambio({ ...ficha, ...cambios });
    const esPrenda = GRUPOS_PRENDA.includes(grupo);
    const campos = GRUPOS[grupo]?.medidas || [];

    const ponerMedida = (talla, campo, valor) => {
        const limpio = valor.replace(/[^\d.,]/g, '');
        poner({ medidas: { ...ficha.medidas, [talla]: { ...(ficha.medidas[talla] || {}), [campo]: limpio } } });
    };

    // Rasgos que aplican: los de tela solo en prendas; el origen en todo
    const rasgos = RASGOS.filter(([k]) => esPrenda || k === 'origen');

    return (
        <fieldset className="border border-indigo-100 bg-indigo-50/40 rounded-2xl p-4 space-y-4">
            <legend className="px-2 text-xs font-black text-indigo-700">Ficha de la prenda</legend>
            <p className="text-[11px] text-gray-600 -mt-2">
                Mientras más detalle, menos devoluciones: el cliente sabe desde su casa si la prenda le queda.
            </p>

            {categoria === 'Accesorios' && (
                <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Tipo de accesorio</label>
                    <select className={input} value={grupo} onChange={(e) => onCambioGrupo(e.target.value)}>
                        {GRUPOS_ACCESORIO.map((g) => <option key={g} value={g}>{GRUPOS[g].nombre}</option>)}
                    </select>
                </div>
            )}
            {categoria === 'Playa' && (
                <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Tipo</label>
                    <select className={input} value={grupo} onChange={(e) => onCambioGrupo(e.target.value)}>
                        <option value="playa">Bikini o traje de baño</option>
                        <option value="falda">Short de baño</option>
                        <option value="vestido">Salida de playa o vestido</option>
                    </select>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Tela o material *</label>
                    <input className={input} placeholder="ej. 95 % algodón, 5 % elastano"
                        value={ficha.tela} onChange={(e) => poner({ tela: e.target.value })} />
                    <p className="text-[10px] text-gray-400 mt-1">Lo dice la etiqueta interna de la prenda.</p>
                </div>
                <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Color</label>
                    <input className={input} placeholder="ej. Azul marino"
                        value={ficha.color} onChange={(e) => poner({ color: e.target.value })} />
                </div>
            </div>

            {rasgos.map(([k, nombre]) => (
                <div key={k}>
                    <p className="text-xs font-extrabold text-gray-700 mb-1">{nombre}{k === 'calce' ? ' *' : ''}</p>
                    <Pildoras opciones={OPCIONES[k]} valor={ficha[k]} onCambio={(v) => poner({ [k]: v })} />
                </div>
            ))}

            {campos.length > 0 && (
                <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-extrabold text-gray-700">Medidas en centímetros *</p>
                        <button type="button" onClick={() => setVerComo((v) => !v)} className="text-[11px] font-bold text-indigo-600 underline">
                            {verComo ? 'Ocultar' : '¿Cómo medir?'}
                        </button>
                    </div>
                    {verComo && (
                        <ul className="text-[11px] text-gray-700 space-y-1 bg-white border border-gray-200 rounded-xl p-3">
                            <li className="font-bold">Pon la prenda estirada sobre una mesa y mide con cinta métrica.</li>
                            {campos.map((c) => <li key={c}><span className="font-bold">{medida(c).nombre}:</span> {medida(c).como}</li>)}
                        </ul>
                    )}
                    <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">
                        <table className="w-full text-[11px]">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600">
                                    <th className="px-2 py-2 text-left font-black">Talla</th>
                                    {campos.map((c) => <th key={c} className="px-1 py-2 font-black whitespace-nowrap">{medida(c).nombre}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {tallas.map((t) => {
                                    const obligatoria = tallasConStock.includes(t);
                                    return (
                                        <tr key={t} className={`border-t border-gray-100 ${obligatoria ? '' : 'opacity-50'}`}>
                                            <td className="px-2 py-1.5 font-black text-gray-700 whitespace-nowrap">{t}</td>
                                            {campos.map((c) => (
                                                <td key={c} className="px-1 py-1">
                                                    <input
                                                        inputMode="decimal" aria-label={`${medida(c).nombre} talla ${t}`}
                                                        value={ficha.medidas[t]?.[c] ?? ''}
                                                        onChange={(e) => ponerMedida(t, c, e.target.value)}
                                                        className="w-full min-w-12 text-center bg-gray-50 border border-gray-200 rounded-lg py-1.5 font-bold outline-indigo-600"
                                                    />
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-[10px] text-gray-400">Obligatorias en las tallas que tienen unidades. Las tallas en gris se pueden dejar vacías.</p>
                </div>
            )}

            {esPrenda && (
                <div>
                    <p className="text-xs font-extrabold text-gray-700 mb-1">¿Quién la modela en la foto? (opcional)</p>
                    <div className="grid grid-cols-2 gap-2">
                        <input className={input} inputMode="decimal" placeholder="Estatura, ej. 1,68"
                            value={ficha.modelo?.altura ?? ''} onChange={(e) => poner({ modelo: { ...ficha.modelo, altura: e.target.value.replace(/[^\d.,]/g, '') } })} />
                        <select className={input} value={ficha.modelo?.talla ?? ''} onChange={(e) => poner({ modelo: { ...ficha.modelo, talla: e.target.value } })}>
                            <option value="">Talla que usa</option>
                            {tallas.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                </div>
            )}

            <div>
                <p className="text-xs font-extrabold text-gray-700 mb-1">Cuidados</p>
                <div className="flex flex-wrap gap-1.5">
                    {CUIDADOS.map((c) => {
                        const sel = ficha.cuidados.includes(c);
                        return (
                            <button key={c} type="button"
                                onClick={() => poner({ cuidados: sel ? ficha.cuidados.filter((x) => x !== c) : [...ficha.cuidados, c] })}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${sel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                {c}
                            </button>
                        );
                    })}
                </div>
            </div>
        </fieldset>
    );
}
