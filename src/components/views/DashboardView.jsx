import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight, RefreshCw, Plus, ArrowUpCircle, ArrowDownCircle, Trash2, Flag, Landmark, CalendarDays } from 'lucide-react';
import { CONFIG } from '../../config/constants';
import { parseCurrency } from '../../utils/formatters';

const DashboardView = ({
    selectedMonth,
    monthName,
    changeMonth,
    stats,
    manualEntry,
    setManualEntry,
    addManualEntry,
    goals,
    filteredTransactions,
    setTransactions,
    transactions // Need raw transactions to filter for delete
}) => {

    const formatMonthDate = (dateStr) => {
        if (!dateStr) return '';
        const [year, month] = dateStr.split('-');
        const date = new Date(year, month - 1);
        return new Intl.DateTimeFormat('pt-PT', { month: 'long', year: 'numeric' }).format(date);
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight uppercase text-xs font-black">Resumo de Fluxo</h2>
                    <p className="text-slate-500 font-medium capitalize">{monthName}</p>
                </div>
                <div className="flex items-center bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm shrink-0 font-black">
                    <button onClick={() => changeMonth(-1)} className="p-3 hover:bg-slate-50 text-slate-400"><ChevronLeft className="w-5 h-5" /></button>
                    <div className="px-4 py-2 font-bold text-xs uppercase tracking-widest text-slate-600 min-w-[140px] text-center">{monthName}</div>
                    <button onClick={() => changeMonth(1)} className="p-3 hover:bg-slate-50 text-slate-400"><ChevronRight className="w-5 h-5" /></button>
                </div>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-black">
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Entradas</p>
                    <p className="text-xl font-black text-green-600">+{stats.totalIncome.toFixed(2)}€</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm text-red-600">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Saídas</p>
                    <p className="text-xl">-{stats.totalExpense.toFixed(2)}€</p>
                </div>
                <div className="bg-amber-50 p-5 rounded-3xl border border-amber-100 shadow-sm text-amber-700">
                    <p className="text-[10px] font-bold text-amber-500 uppercase mb-1 flex items-center gap-1"><RefreshCw className="w-3 h-3" /> Fixos</p>
                    <p className="text-xl font-black">{stats.subscriptionTotal.toFixed(2)}€</p>
                </div>
                <div className={`p-5 rounded-3xl shadow-sm ${stats.balance >= 0 ? 'bg-indigo-600 text-white' : 'bg-red-600 text-white'}`}>
                    <p className="text-[10px] font-bold text-white/60 uppercase mb-1">Saldo Líquido</p>
                    <p className="text-xl font-black">{stats.balance.toFixed(2)}€</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Manual Entry Form */}
                <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-black mb-4 flex items-center gap-2 text-slate-800 uppercase tracking-tighter">
                        <Plus className="w-4 h-4 text-indigo-500 font-black" /> Novo Registro
                    </h3>
                    <form onSubmit={addManualEntry} className="space-y-3 font-black">
                        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 rounded-xl font-black">
                            <button type="button" onClick={() => setManualEntry({ ...manualEntry, type: 'income' })} className={`py-2 rounded-lg text-[9px] font-black uppercase transition-all ${manualEntry.type === 'income' ? 'bg-green-600 text-white shadow-md' : 'text-slate-400'}`}>Entrada</button>
                            <button type="button" onClick={() => setManualEntry({ ...manualEntry, type: 'expense' })} className={`py-2 rounded-lg text-[9px] font-black uppercase transition-all ${manualEntry.type === 'expense' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400'}`}>Saída</button>
                        </div>
                        <input type="text" placeholder="Descrição..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={manualEntry.description} onChange={e => setManualEntry({ ...manualEntry, description: e.target.value })} />
                        <div className="grid grid-cols-2 gap-2">
                            <input type="text" placeholder="Valor €" className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={manualEntry.amount} onChange={e => setManualEntry({ ...manualEntry, amount: e.target.value })} />
                            <select className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={manualEntry.category} onChange={e => setManualEntry({ ...manualEntry, category: e.target.value })}>
                                {CONFIG.CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 rounded-xl font-black">
                            <button type="button" onClick={() => setManualEntry({ ...manualEntry, cobranca: 'fixa' })} className={`py-2 rounded-lg text-[9px] font-black uppercase transition-all ${manualEntry.cobranca === 'fixa' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400'}`}>Fixa</button>
                            <button type="button" onClick={() => setManualEntry({ ...manualEntry, cobranca: 'unica' })} className={`py-2 rounded-lg text-[9px] font-black uppercase transition-all ${manualEntry.cobranca === 'unica' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}>Única</button>
                        </div>

                        {manualEntry.cobranca === 'fixa' && (
                            <div className="animate-fade-in mt-2">
                                <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-3 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-slate-200 transition-all group">
                                    <CalendarDays className="w-4 h-4 text-slate-400" />
                                    <div className="relative flex-1">
                                        <input
                                            type="month"
                                            className="w-full bg-transparent text-xs font-black outline-none text-transparent z-10 relative"
                                            style={{ colorScheme: 'light' }}
                                            value={manualEntry.recurrenceEnd || ''}
                                            onChange={(e) => setManualEntry({ ...manualEntry, recurrenceEnd: e.target.value })}
                                        />
                                        {!manualEntry.recurrenceEnd && (
                                            <div className="absolute inset-0 flex items-center pointer-events-none">
                                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Mês/Ano</span>
                                            </div>
                                        )}
                                        {manualEntry.recurrenceEnd && (
                                            <div className="absolute inset-0 flex items-center pointer-events-none bg-white">
                                                <span className="text-xs font-black text-slate-700 uppercase">{formatMonthDate(manualEntry.recurrenceEnd)}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all">Guardar</button>
                    </form>
                </div>

                {/* Active Goals Widget */}
                <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm overflow-hidden font-black">
                    <h3 className="text-sm font-black mb-4 flex items-center gap-2 text-slate-800 uppercase tracking-tighter">
                        <Flag className="w-4 h-4 text-indigo-500 font-black" /> Metas Ativas
                    </h3>
                    <div className="space-y-4">
                        {goals.length > 0 ? goals.slice(0, 2).map(goal => {
                            const progress = Math.min((parseCurrency(goal.current) / parseCurrency(goal.target)) * 100, 100);
                            return (
                                <div key={goal.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 font-black">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-xs font-black text-slate-700 uppercase tracking-tighter">{goal.title}</span>
                                        <span className="text-[10px] font-black text-indigo-600">{progress.toFixed(0)}%</span>
                                    </div>
                                    <div className="flex items-center gap-3 mb-2 opacity-60">
                                        <div className="flex items-center gap-1">
                                            <Landmark className="w-3 h-3 text-slate-400" />
                                            <span className="text-[9px] font-bold uppercase tracking-wider">{goal.bank}</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden shadow-inner">
                                        <div className="bg-indigo-500 h-full transition-all duration-1000" style={{ width: `${progress}%` }} />
                                    </div>
                                </div>
                            );
                        }) : <p className="text-xs text-slate-400 italic py-6 text-center font-black">Sem metas ativas.</p>}
                    </div>
                </div>
            </div>

            {/* Transaction List */}
            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col font-black">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center text-slate-400 font-black">
                    <h3 className="text-[10px] font-black uppercase tracking-widest uppercase">Movimentações</h3>
                </div>
                <div className="max-h-[400px] overflow-y-auto custom-scrollbar font-black">
                    <table className="w-full text-left text-sm font-black">
                        <tbody className="divide-y divide-slate-50 font-black">
                            {filteredTransactions.map((t, i) => (
                                <tr key={t.id || i} className="hover:bg-slate-50 group transition-all font-black">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className={`p-2 rounded-lg shrink-0 ${t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                                            {t.type === 'income' ? <ArrowUpCircle className="w-4 h-4" /> : <ArrowDownCircle className="w-4 h-4" />}
                                        </div>
                                        <div className="truncate">
                                            <p className="text-xs font-black text-slate-900 truncate uppercase">{t.description}</p>
                                            <p className="text-[9px] text-slate-400 uppercase tracking-widest">{t.date} • {t.category}</p>
                                        </div>
                                    </td>
                                    <td className={`px-6 py-4 text-right font-black shrink-0 ${t.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>
                                        {t.type === 'income' ? '+' : '-'}{Number(t.amount).toFixed(2)}€
                                    </td>
                                    <td className="px-4 text-right w-10">
                                        <button onClick={() => setTransactions(transactions.filter(item => item.id !== t.id))} className="text-slate-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-all">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
