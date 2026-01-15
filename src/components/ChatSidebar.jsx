import React from 'react';
import { Bot, X, Loader2, Send } from 'lucide-react';

const ChatSidebar = ({ isChatOpen, setIsChatOpen, chatHistory, isProcessing, chatInput, setChatInput, onAskAdvisor }) => {
    return (
        <aside className={`fixed inset-y-0 right-0 z-[60] bg-white border-l border-slate-200 flex flex-col shadow-2xl transition-all duration-300 ease-in-out ${isChatOpen ? 'translate-x-0 w-80 lg:w-[400px] lg:static lg:shadow-none font-black' : 'translate-x-full w-0 lg:hidden'}`}>
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between h-[72px] shrink-0 font-black">
                <div className="flex items-center gap-3 font-black">
                    <Bot className="w-5 h-5 text-indigo-400 font-black" />
                    <p className="font-black text-xs uppercase tracking-tighter italic font-black">Mentor Financeiro</p>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="p-1 hover:bg-white/10 rounded transition-colors shadow-sm font-black">
                    <X className="w-5 h-5 font-black font-black" />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50 custom-scrollbar font-black uppercase text-xs font-black">
                {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} font-black`}>
                        <div className={`max-w-[85%] p-3 rounded-2xl text-[10px] leading-relaxed font-bold ${msg.role === 'user' ? 'bg-indigo-600 text-white shadow-lg font-black' : 'bg-white text-slate-700 border border-slate-200 shadow-sm font-black'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isProcessing && <div className="p-2 flex justify-center font-black"><Loader2 className="w-4 h-4 animate-spin text-indigo-600 shadow-sm font-black" /></div>}
            </div>
            <div className="p-4 bg-white border-t border-slate-100 flex gap-2 shrink-0 font-black">
                <input
                    type="text"
                    placeholder="Pergunta financeira..."
                    className="flex-1 p-3 bg-slate-100 rounded-xl text-[11px] font-black outline-none border-2 border-transparent focus:border-indigo-500 shadow-inner font-black"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && onAskAdvisor()}
                />
                <button onClick={onAskAdvisor} disabled={isProcessing} className="bg-indigo-600 text-white p-3 rounded-xl shadow-lg hover:bg-indigo-700 active:scale-95 transition-all font-black">
                    <Send className="w-4 h-4 font-black font-black" />
                </button>
            </div>
        </aside>
    );
};

export default ChatSidebar;
