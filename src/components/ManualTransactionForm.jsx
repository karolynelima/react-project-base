import React from 'react';
import { CONFIG } from '../config/constants';

const ManualTransactionForm = ({ manualEntry, setManualEntry, onAddTransaction }) => {
    return (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold mb-4">Adicionar Gasto</h2>
            <form onSubmit={onAddTransaction} className="space-y-3">
                <input
                    type="text"
                    placeholder="Descrição"
                    className="w-full p-2 border border-slate-200 rounded-lg outline-none"
                    value={manualEntry.description}
                    onChange={e => setManualEntry({ ...manualEntry, description: e.target.value })}
                />
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Valor €"
                        className="w-1/2 p-2 border border-slate-200 rounded-lg outline-none"
                        value={manualEntry.amount}
                        onChange={e => setManualEntry({ ...manualEntry, amount: e.target.value })}
                    />
                    <select
                        className="w-1/2 p-2 border border-slate-200 rounded-lg outline-none"
                        value={manualEntry.category}
                        onChange={e => setManualEntry({ ...manualEntry, category: e.target.value })}
                    >
                        {CONFIG.CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors">Guardar</button>
            </form>
        </section>
    );
};

export default ManualTransactionForm;
