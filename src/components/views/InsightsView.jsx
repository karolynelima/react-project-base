import React from 'react';
import { RefreshCw, Bot } from 'lucide-react';

const InsightsView = ({ aiAnalysis, handleBulkUpload, isProcessing }) => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10 font-black">
            <header className="flex justify-between items-center font-black">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight text-xs uppercase tracking-widest font-black">Relatórios IA</h2>
                    <p className="text-slate-500 font-medium italic italic font-black">Visão estratégica dos seus hábitos.</p>
                </div>
                <button onClick={() => handleBulkUpload({ target: { files: [] } })} disabled={isProcessing} className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg hover:bg-indigo-700 transition-all font-black">
                    <RefreshCw className={`w-5 h-5 ${isProcessing ? 'animate-spin' : ''}`} />
                </button>
            </header>
            <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-200 shadow-xl relative overflow-hidden min-h-[500px] font-black">
                <div className="absolute top-0 right-0 p-12 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-30 font-black" />
                <div className="relative z-10 space-y-6 text-slate-500 font-medium leading-relaxed font-black">
                    <div className="flex items-center gap-3 mb-8 font-black">
                        <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg font-black"><Bot className="w-6 h-6 font-black" /></div>
                        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter text-xs font-black">Análise Comportamental</h3>
                    </div>
                    <div className="prose prose-slate max-w-none whitespace-pre-wrap text-sm md:text-base font-black uppercase tracking-widest font-black">{aiAnalysis}</div>
                </div>
            </div>
        </div>
    );
};

export default InsightsView;
