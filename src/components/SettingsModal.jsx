import React from 'react';

const SettingsModal = ({
    onClose,
    apiKey,
    setApiKey,
    budget,
    setBudget
}) => {
    return (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[100] p-4 text-left font-black">
            <div className="bg-white rounded-[40px] shadow-2xl p-10 max-sm w-full font-black">
                <h2 className="text-2xl font-black mb-6 tracking-tight text-slate-800 uppercase text-xs font-black">Configuração</h2>
                <div className="space-y-4 font-black">
                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 font-black">Gemini API Key</label>
                        <input type="password" placeholder="Chave do AI Studio..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-100 transition-all shadow-inner font-black font-black" value={apiKey} onChange={e => { setApiKey(e.target.value); localStorage.setItem('gemini_api_key', e.target.value); }} />
                    </div>
                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 font-black font-black">Orçamento Objetivo (€)</label>
                        <input type="number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-lg transition-all shadow-inner font-black font-black" value={budget} onChange={e => setBudget(Number(e.target.value))} />
                    </div>
                    <button onClick={onClose} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-2xl hover:bg-indigo-700 active:scale-95 transition-all font-black uppercase text-[10px] tracking-widest">Ativar Inteligência</button>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
