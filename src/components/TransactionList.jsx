import React from 'react';

const TransactionList = ({ transactions, onClear }) => {
    return (
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <h2 className="text-lg font-semibold">Transações</h2>
                <button onClick={onClear} className="text-slate-400 hover:text-red-500 text-sm">Limpar</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                        <tr>
                            <th className="px-6 py-3 text-sm">Data</th>
                            <th className="px-6 py-3 text-sm">Descrição</th>
                            <th className="px-6 py-3 text-sm text-right">Valor</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {transactions.map((t, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                                <td className="px-6 py-4 text-xs text-slate-400">{t.date}</td>
                                <td className="px-6 py-4 text-sm font-medium">{t.description}</td>
                                <td className="px-6 py-4 text-right font-bold text-red-600">-{t.amount.toFixed(2)}€</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default TransactionList;
