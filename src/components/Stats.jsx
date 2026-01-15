import React from 'react';

const Stats = ({ budget, totalSpent }) => {
    const remaining = budget - totalSpent;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-500 text-sm mb-1">Orçamento</p>
                <p className="text-2xl font-bold">{budget.toFixed(2)}€</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-red-500 text-sm mb-1">Total Gasto</p>
                <p className="text-2xl font-bold">{totalSpent.toFixed(2)}€</p>
            </div>
            <div className={`p-6 rounded-2xl shadow-sm border ${remaining >= 0 ? 'bg-indigo-600 text-white' : 'bg-red-600 text-white'}`}>
                <p className="text-white/80 text-sm mb-1">Disponível</p>
                <p className="text-2xl font-bold">{remaining.toFixed(2)}€</p>
            </div>
        </div>
    );
};

export default Stats;
