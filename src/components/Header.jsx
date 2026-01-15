import React from 'react';
import { Wallet, Settings } from 'lucide-react';
import { CONFIG } from '../config/constants';

const Header = ({ onOpenSettings }) => {
    return (
        <header className="max-w-6xl mx-auto flex justify-between items-center mb-8">
            <div>
                <h1 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
                    <Wallet className="w-8 h-8" /> {CONFIG.APP_TITLE}
                </h1>
                <p className="text-slate-500 text-sm">IA Financeira Integrada</p>
            </div>
            <button onClick={onOpenSettings} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <Settings className="w-6 h-6 text-slate-600" />
            </button>
        </header>
    );
};

export default Header;
