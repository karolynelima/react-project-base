import React from 'react';
import { Bot, Loader2, Send } from 'lucide-react';

const ChatAssistant = ({ chatHistory, isProcessing, chatInput, setChatInput, onAskAdvisor }) => {
    return (
        <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 h-[600px] flex flex-col overflow-hidden sticky top-8">
                <div className="bg-indigo-600 p-4 text-white flex items-center gap-3">
                    <Bot className="w-6 h-6" />
                    <p className="font-bold">Assistente Pro</p>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {chatHistory.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 shadow-sm border border-slate-100'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isProcessing && <div className="flex justify-start"><Loader2 className="w-4 h-4 animate-spin text-indigo-600" /></div>}
                </div>
                <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
                    <input
                        type="text"
                        placeholder="Pergunte à IA..."
                        className="flex-1 p-2 bg-slate-100 rounded-lg text-sm outline-none"
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && onAskAdvisor()}
                    />
                    <button onClick={onAskAdvisor} disabled={isProcessing} className="bg-indigo-600 text-white p-2 rounded-lg">
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default ChatAssistant;
