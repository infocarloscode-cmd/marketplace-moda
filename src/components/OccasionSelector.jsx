// src/components/OccasionSelector.jsx

import { occasionsList } from '../data/mockData';

export default function OccasionSelector({ selectedOccasion, onSelectOccasion }) {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-black text-gray-900 tracking-tight">Comprar por Ocasión</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Encuentra el look adecuado según tu plan</p>
                </div>

                {selectedOccasion && (
                    <button
                        onClick={() => onSelectOccasion(null)}
                        className="text-xs font-bold text-indigo-600 hover:underline bg-indigo-50 px-3 py-1 rounded-lg"
                    >
                        Ver todas las ocasiones ✕
                    </button>
                )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {occasionsList.map((occ) => {
                    const isSelected = selectedOccasion === occ.id;
                    return (
                        <button
                            key={occ.id}
                            onClick={() => onSelectOccasion(isSelected ? null : occ.id)}
                            className={`relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 border ${isSelected
                                    ? 'ring-4 ring-indigo-600 scale-[1.02] shadow-lg border-transparent'
                                    : 'border-gray-100 hover:border-gray-200 hover:-translate-y-0.5 shadow-xs'
                                } bg-gradient-to-br ${occ.bgClass}`}
                        >
                            <span className="text-2xl mb-2 block">{occ.icon}</span>
                            <h4 className="font-extrabold text-sm leading-tight">{occ.name}</h4>
                            <span className="text-[10px] opacity-75 font-medium mt-1 block">Explorar prendas →</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}