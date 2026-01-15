import React from 'react';
import { MessageSquare } from 'lucide-react';

const MobileHeader = ({ isChatOpen, setIsChatOpen }) => {
    return (
        <header className="md:hidden p-4 bg-white border-b flex justify-between items-center shrink-0 h-[64px] z-20 font-black">
            <h1 className="text-indigo-600 uppercase text-xs">FINANÇAS AI</h1>
            <button onClick={() => setIsChatOpen(!isChatOpen)} className="p-2 bg-slate-100 rounded-lg">
                <MessageSquare className="w-5 h-5 text-slate-600" />
            </button>
        </header>
    );
};

export default MobileHeader;
