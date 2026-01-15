import React from 'react';
import { History, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const LearningView = ({ isProcessing, handleBulkUpload, uploadQueue }) => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-black">
            <header>
                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight text-xs uppercase font-black">Treino do Sistema</h2>
                <p className="text-slate-500 font-medium font-black">O Gemini aprende a ler os seus extratos e identificar entradas/saídas.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-black">
                <div className="bg-white p-12 rounded-[48px] border-4 border-dashed border-slate-200 hover:border-indigo-400 transition-all flex flex-col items-center text-center space-y-6 group font-black">
                    <div className="p-8 bg-indigo-50 rounded-3xl text-indigo-600 group-hover:scale-110 transition-transform shadow-inner font-black"><History className="w-12 h-12 font-black" /></div>
                    <label className="cursor-pointer bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-indigo-700 shadow-2xl transition-all font-black">
                        {isProcessing ? 'A TRABALHAR...' : 'CARREGAR PDFs'}
                        <input type="file" accept=".pdf" multiple className="hidden" onChange={handleBulkUpload} disabled={isProcessing} />
                    </label>
                </div>
                <div className="bg-white p-6 rounded-[32px] border border-slate-200 h-[400px] flex flex-col shadow-inner font-black">
                    <h3 className="text-[10px] font-black uppercase text-slate-400 mb-6 flex items-center gap-2 tracking-widest font-black uppercase"><Loader2 className={isProcessing ? 'animate-spin' : ''} /> Fila</h3>
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar text-[10px] font-black uppercase font-black">
                        {uploadQueue.map((item, i) => (
                            <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm font-black">
                                <span className="truncate max-w-[120px] font-black">{item.name}</span>
                                {item.status === 'success' ? <CheckCircle2 className="w-4 h-4 text-green-500 shadow-sm font-black" /> : item.status === 'error' ? <AlertCircle className="w-4 h-4 text-red-500 font-black" /> : <Loader2 className="w-4 h-4 animate-spin text-indigo-400 font-black" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LearningView;
