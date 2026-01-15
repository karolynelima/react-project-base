import React from 'react';
import { Wallet, LayoutDashboard, Target, Lightbulb, BrainCircuit, MessageSquare, Settings } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, isChatOpen, setIsChatOpen, onOpenSettings }) => {
    return (
        <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col shadow-2xl shrink-0">
            <div className="p-8">
                <h1 className="text-xl font-black text-indigo-400 flex items-center gap-2 tracking-tight">
                    <Wallet className="w-6 h-6" /> FINANÇAS AI
                </h1>
            </div>
            <nav className="flex-1 px-4 space-y-1">
                <MenuButton
                    active={currentView === 'dashboard'}
                    onClick={() => setCurrentView('dashboard')}
                    icon={LayoutDashboard}
                    label="Dashboard"
                />
                <MenuButton
                    active={currentView === 'goals'}
                    onClick={() => setCurrentView('goals')}
                    icon={Target}
                    label="Metas de Poupança"
                />
                <MenuButton
                    active={currentView === 'insights'}
                    onClick={() => setCurrentView('insights')}
                    icon={Lightbulb}
                    label="Insights IA"
                />
                <MenuButton
                    active={currentView === 'learning'}
                    onClick={() => setCurrentView('learning')}
                    icon={BrainCircuit}
                    label="Treino & IA"
                />

                <button onClick={() => setIsChatOpen(!isChatOpen)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mt-4 ${isChatOpen ? 'bg-white/10 text-indigo-400' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <MessageSquare className="w-5 h-5" /> {isChatOpen ? 'Fechar Chat' : 'Abrir Chat'}
                </button>
            </nav>
            <div className="p-6 border-t border-white/5">
                <button onClick={onOpenSettings} className="flex items-center gap-2 text-slate-500 text-sm hover:text-white transition-colors font-black uppercase text-[10px]">
                    <Settings className="w-4 h-4" /> Definições
                </button>
            </div>
        </aside>
    );
};

const MenuButton = ({ active, onClick, icon: Icon, label }) => (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}>
        <Icon className="w-5 h-5" /> {label}
    </button>
);

export default Sidebar;
