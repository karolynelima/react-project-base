import React from 'react';
import { Landmark, TrendingUp, Trash2, Bot, Percent } from 'lucide-react';
import { calculateProjection } from '../../utils/financeCalculations';
import { parseCurrency } from '../../utils/formatters';
import { CONFIG } from '../../config/constants';

const GoalsView = ({ goals, setGoals, newGoal, setNewGoal, addGoal, getGoalAdvice }) => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            <header>
                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight font-black uppercase text-xs">Projeção de Investimentos</h2>
                <p className="text-slate-500 font-medium italic italic">Metas com estimativa automática de rendimento.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Goal Form */}
                <div className="lg:col-span-1 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm h-fit font-black">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 font-black">Configuração</h3>
                    <form onSubmit={addGoal} className="space-y-4 font-black">
                        <input type="text" placeholder="Título (Ex: Carro Novo)" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={newGoal.title} onChange={e => setNewGoal({ ...newGoal, title: e.target.value })} />
                        <input type="text" placeholder="Banco..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={newGoal.bank} onChange={e => setNewGoal({ ...newGoal, bank: e.target.value })} />

                        <div className="grid grid-cols-2 gap-2 font-black">
                            <input type="text" placeholder="Fundo..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={newGoal.investmentType} onChange={e => setNewGoal({ ...newGoal, investmentType: e.target.value })} />
                            <div className="relative font-black">
                                <input type="text" placeholder="% CDB" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none pr-8 font-black" value={newGoal.cdbPercentage} onChange={e => setNewGoal({ ...newGoal, cdbPercentage: e.target.value })} />
                                <Percent className="w-3 h-3 absolute right-3 top-1/2 -translate-y-1/2 text-slate-300" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 font-black text-xs font-black">
                            <input type="text" placeholder="Alvo €" className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={newGoal.target} onChange={e => setNewGoal({ ...newGoal, target: e.target.value })} />
                            <input type="text" placeholder="Atual €" className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none" value={newGoal.current} onChange={e => setNewGoal({ ...newGoal, current: e.target.value })} />
                        </div>
                        <input type="date" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs outline-none font-black" value={newGoal.deadline} onChange={e => setNewGoal({ ...newGoal, deadline: e.target.value })} />
                        <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-indigo-700 transition-all font-black">Iniciar Planeamento</button>
                    </form>
                </div>

                {/* Goals List */}
                <div className="lg:col-span-2 space-y-4 font-black">
                    {goals.map(goal => {
                        const progress = Math.min((parseCurrency(goal.current) / parseCurrency(goal.target)) * 100, 100);
                        const projected = calculateProjection(goal);
                        return (
                            <div key={goal.id} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm group hover:shadow-xl transition-all font-black">
                                <div className="flex justify-between items-start mb-4 font-black">
                                    <div>
                                        <h4 className="text-xl font-black text-slate-800 uppercase tracking-tighter font-black">{goal.title}</h4>
                                        <div className="flex flex-wrap items-center gap-3 mt-2 font-black">
                                            <div className="flex items-center gap-1.5 opacity-60 font-black">
                                                <Landmark className="w-3 h-3 text-slate-400 font-black" />
                                                <span className="text-[9px] font-black uppercase tracking-wider font-black">{goal.bank}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 opacity-60 border-l border-slate-200 pl-3 font-black">
                                                <TrendingUp className="w-3 h-3 text-slate-400 font-black" />
                                                <span className="text-[9px] font-black uppercase tracking-wider text-green-600 font-black">{goal.cdbPercentage}% CDB</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setGoals(goals.filter(g => g.id !== goal.id))} className="p-2 text-slate-200 hover:text-red-500 transition-colors font-black"><Trash2 className="w-5 h-5 font-black" /></button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 font-black">
                                    <div className="space-y-2 font-black">
                                        <p className="text-[10px] uppercase text-slate-400 font-black">Progresso Atual</p>
                                        <div className="flex justify-between text-xs font-black uppercase font-black">
                                            <span className="text-indigo-600 font-black">{parseCurrency(goal.current).toFixed(2)}€</span>
                                            <span className="text-slate-400 font-black">{parseCurrency(goal.target).toFixed(2)}€</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 shadow-inner font-black">
                                            <div className="bg-indigo-500 h-full rounded-full transition-all duration-1000 shadow-lg font-black" style={{ width: `${progress}%` }} />
                                        </div>
                                    </div>

                                    {projected && (
                                        <div className="bg-indigo-50 p-4 rounded-3xl border border-indigo-100 flex flex-col justify-center font-black">
                                            <p className="text-[10px] uppercase text-indigo-400 font-black flex items-center gap-1 font-black">Valor Projetado</p>
                                            <p className="text-lg font-black text-indigo-700 font-black">~{projected.toFixed(2)}€</p>
                                            <p className="text-[8px] uppercase text-indigo-400 font-black mt-1 font-black">No fim do prazo (est. {CONFIG.CDI_ANUAL}% CDI)</p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-2 font-black">
                                    <button onClick={() => getGoalAdvice(goal)} className="flex-1 py-3 bg-indigo-50 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all flex items-center justify-center gap-2 font-black">
                                        <Bot className="w-4 h-4 shadow-sm font-black" /> Análise Técnica da IA
                                    </button>
                                    <button onClick={() => {
                                        const amount = prompt("Quanto vai investir hoje?");
                                        if (amount) setGoals(goals.map(g => g.id === goal.id ? { ...g, current: parseCurrency(g.current) + parseCurrency(amount) } : g));
                                    }} className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 shadow-lg transition-all font-black">Investir</button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default GoalsView;
