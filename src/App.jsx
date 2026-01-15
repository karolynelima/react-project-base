import React, { useState, useEffect, useMemo } from 'react';
import './index.css';
import Sidebar from './components/layout/Sidebar';
import MobileHeader from './components/layout/MobileHeader';
import ChatSidebar from './components/ChatSidebar';
import SettingsModal from './components/SettingsModal';
import DashboardView from './components/views/DashboardView';
import GoalsView from './components/views/GoalsView';
import InsightsView from './components/views/InsightsView';
import LearningView from './components/views/LearningView';
import { CONFIG } from './config/constants';
import { callGemini } from './services/geminiService';
import { parseCurrency } from './utils/formatters';

const App = () => {
    const [currentView, setCurrentView] = useState('dashboard');
    const [isChatOpen, setIsChatOpen] = useState(true);
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [showSettings, setShowSettings] = useState(!localStorage.getItem('gemini_api_key'));
    const [transactions, setTransactions] = useState(JSON.parse(localStorage.getItem('transactions')) || []);
    const [goals, setGoals] = useState(JSON.parse(localStorage.getItem('finance_goals')) || []);

    const savedBudget = localStorage.getItem('monthly_budget');
    const [budget, setBudget] = useState(savedBudget && savedBudget !== 'NaN' ? Number(savedBudget) : 1500);

    const [isProcessing, setIsProcessing] = useState(false);
    const [uploadQueue, setUploadQueue] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().substring(0, 7));

    const [manualEntry, setManualEntry] = useState({
        description: '', amount: '', category: 'Outros', date: new Date().toISOString().substring(0, 10), type: 'expense', cobranca: 'unica'
    });

    const [newGoal, setNewGoal] = useState({
        title: '', target: '', deadline: '', current: '', bank: '', investmentType: '', cdbPercentage: ''
    });

    const [aiAnalysis, setAiAnalysis] = useState(String(localStorage.getItem('ai_patterns') || "Efetue uma importação para análise histórica."));

    const [chatHistory, setChatHistory] = useState([
        { role: 'assistant', text: 'Mentor Ativo. Lógica de projeção de CDB integrada nas Metas.' }
    ]);

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
        localStorage.setItem('finance_goals', JSON.stringify(goals));
        localStorage.setItem('monthly_budget', budget.toString());
        localStorage.setItem('ai_patterns', aiAnalysis);
    }, [transactions, goals, budget, aiAnalysis]);

    const filteredTransactions = useMemo(() => {
        return transactions
            .filter(t => t.date && t.date.startsWith(selectedMonth))
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [transactions, selectedMonth]);

    const stats = useMemo(() => {
        const totalIncome = filteredTransactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + parseCurrency(curr.amount), 0);
        const totalExpense = filteredTransactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + parseCurrency(curr.amount), 0);
        const subscriptionTotal = filteredTransactions.filter(t => t.isSubscription || t.category === 'Subscrições').reduce((acc, curr) => acc + parseCurrency(curr.amount), 0);
        const byCategory = filteredTransactions.filter(t => t.type === 'expense').reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + parseCurrency(curr.amount);
            return acc;
        }, {});
        const sortedCats = Object.entries(byCategory).sort(([, a], [, b]) => b - a).slice(0, 5);
        return { totalIncome, totalExpense, subscriptionTotal, byCategory: sortedCats, balance: totalIncome - totalExpense };
    }, [filteredTransactions]);

    const askAdvisor = async () => {
        if (!chatInput.trim() || isProcessing) return;
        const userMsg = chatInput;
        setChatInput('');
        setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsProcessing(true);
        const contextData = {
            balance: stats.balance,
            totalIncome: stats.totalIncome,
            totalExpense: stats.totalExpense,
            subscriptionTotal: stats.subscriptionTotal,
            selectedMonth,
            recentTransactions: filteredTransactions.slice(0, 20),
            userQuestion: userMsg
        };
        const response = await callGemini(apiKey, CONFIG.PROMPTS.ADVISOR_PROMPT(contextData));
        setChatHistory(prev => [...prev, { role: 'assistant', text: String(response) }]);
        setIsProcessing(false);
    };

    const handleBulkUpload = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;
        setIsProcessing(true);
        setUploadQueue(files.map(f => ({ name: f.name, status: 'pending' })));
        let allNewEntries = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            setUploadQueue(prev => prev.map((item, idx) => idx === i ? { ...item, status: 'processing' } : item));
            const reader = new FileReader();
            const fileResult = await new Promise((resolve) => {
                reader.onloadend = () => resolve(reader.result.split(',')[1]);
                reader.readAsDataURL(file);
            });
            const aiResponse = await callGemini(apiKey, CONFIG.PROMPTS.EXTRACT_PDF(CONFIG.CATEGORIES), fileResult);
            try {
                const jsonMatch = aiResponse.match(/\[.*\]/s);
                if (jsonMatch) {
                    const newEntries = JSON.parse(jsonMatch[0]).map(entry => ({
                        ...entry, id: `${Date.now()}-${Math.random()}`, amount: parseCurrency(entry.amount)
                    }));
                    allNewEntries = [...allNewEntries, ...newEntries];
                    setUploadQueue(prev => prev.map((item, idx) => idx === i ? { ...item, status: 'success' } : item));
                }
            } catch (err) {
                setUploadQueue(prev => prev.map((item, idx) => idx === i ? { ...item, status: 'error' } : item));
            }
        }
        if (allNewEntries.length > 0) {
            setTransactions(prev => [...allNewEntries, ...prev]);
            const analysis = await callGemini(apiKey, CONFIG.PROMPTS.ANALYZE_PATTERNS([...transactions, ...allNewEntries]));
            if (analysis) setAiAnalysis(String(analysis));
        }
        setIsProcessing(false);
    };

    const addManualEntry = (e) => {
        e.preventDefault();
        if (!manualEntry.description || !manualEntry.amount) return;

        const finalAmount = parseCurrency(manualEntry.amount);

        // Ensure date corresponds to the selected month (Start Date)
        const today = new Date();
        const currentYearMonth = today.toISOString().substring(0, 7);
        let startDateStr = today.toISOString().substring(0, 10);

        if (selectedMonth !== currentYearMonth) {
            startDateStr = `${selectedMonth}-01`;
        }

        const newTransactions = [];

        if (manualEntry.cobranca === 'fixa' && manualEntry.recurrenceEnd) {
            // Parse start date string manually to create a Local Date object
            const [startYear, startMonth, startDay] = startDateStr.split('-').map(Number);
            let currentDate = new Date(startYear, startMonth - 1, startDay);

            // Force strict parsing for recurrenceEnd (YYYY-MM)
            const [endYear, endMonth] = manualEntry.recurrenceEnd.split('-').map(Number);
            const endDate = new Date(endYear, endMonth - 1, 1); // 1st day of end month

            // Loop while currentDate year/month <= endDate year/month
            while (
                currentDate.getFullYear() < endDate.getFullYear() ||
                (currentDate.getFullYear() === endDate.getFullYear() && currentDate.getMonth() <= endDate.getMonth())
            ) {
                // Format date manually: YYYY-MM-DD
                const y = currentDate.getFullYear();
                const m = String(currentDate.getMonth() + 1).padStart(2, '0');
                const d = String(currentDate.getDate()).padStart(2, '0');
                const dateStr = `${y}-${m}-${d}`;

                newTransactions.push({
                    ...manualEntry,
                    date: dateStr,
                    id: `${Date.now()}-${Math.random()}`,
                    amount: finalAmount
                });

                // Increment month
                currentDate.setMonth(currentDate.getMonth() + 1);
            }
        } else {
            // Single transaction
            newTransactions.push({
                ...manualEntry,
                date: startDateStr,
                id: Date.now(),
                amount: finalAmount
            });
        }

        setTransactions([...newTransactions, ...transactions]);
        setManualEntry({ ...manualEntry, description: '', amount: '', recurrenceEnd: '' });
    };

    const addGoal = (e) => {
        e.preventDefault();
        if (!newGoal.title || !newGoal.target) return;
        setGoals([{
            ...newGoal,
            id: Date.now(),
            target: parseCurrency(newGoal.target),
            current: parseCurrency(newGoal.current),
            bank: newGoal.bank || 'Não definido',
            investmentType: newGoal.investmentType || 'Não definido',
            cdbPercentage: newGoal.cdbPercentage || '0'
        }, ...goals]);
        setNewGoal({ title: '', target: '', deadline: '', current: '', bank: '', investmentType: '', cdbPercentage: '' });
    };

    const getGoalAdvice = async (goal) => {
        setIsProcessing(true);
        setChatHistory(prev => [...prev, { role: 'user', text: `Análise técnica de investimento: ${goal.title}` }]);
        const response = await callGemini(apiKey, CONFIG.PROMPTS.GOAL_ADVICE(goal, stats));
        setChatHistory(prev => [...prev, { role: 'assistant', text: String(response) }]);
        setIsProcessing(false);
        setIsChatOpen(true);
    };

    const changeMonth = (offset) => {
        const [year, month] = selectedMonth.split('-').map(Number);
        const date = new Date(year, month - 1 + offset, 1);
        setSelectedMonth(date.toISOString().substring(0, 7));
    };

    const monthName = new Intl.DateTimeFormat('pt-PT', { month: 'long', year: 'numeric' }).format(new Date(selectedMonth + "-01"));

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 font-sans overflow-hidden">
            <Sidebar
                currentView={currentView}
                setCurrentView={setCurrentView}
                isChatOpen={isChatOpen}
                setIsChatOpen={setIsChatOpen}
                onOpenSettings={() => setShowSettings(true)}
            />

            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                <MobileHeader isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />

                <div className="flex-1 overflow-y-auto p-4 md:p-10 bg-slate-50">
                    <div className="max-w-5xl mx-auto pb-10">
                        {currentView === 'dashboard' && (
                            <DashboardView
                                selectedMonth={selectedMonth}
                                monthName={monthName}
                                changeMonth={changeMonth}
                                stats={stats}
                                manualEntry={manualEntry}
                                setManualEntry={setManualEntry}
                                addManualEntry={addManualEntry}
                                goals={goals}
                                filteredTransactions={filteredTransactions}
                                setTransactions={setTransactions}
                                transactions={transactions}
                            />
                        )}
                        {currentView === 'goals' && (
                            <GoalsView
                                goals={goals}
                                setGoals={setGoals}
                                newGoal={newGoal}
                                setNewGoal={setNewGoal}
                                addGoal={addGoal}
                                getGoalAdvice={getGoalAdvice}
                            />
                        )}
                        {currentView === 'insights' && (
                            <InsightsView
                                aiAnalysis={aiAnalysis}
                                handleBulkUpload={handleBulkUpload}
                                isProcessing={isProcessing}
                            />
                        )}
                        {currentView === 'learning' && (
                            <LearningView
                                isProcessing={isProcessing}
                                handleBulkUpload={handleBulkUpload}
                                uploadQueue={uploadQueue}
                            />
                        )}
                    </div>
                </div>
            </main>

            <ChatSidebar
                isChatOpen={isChatOpen}
                setIsChatOpen={setIsChatOpen}
                chatHistory={chatHistory}
                isProcessing={isProcessing}
                chatInput={chatInput}
                setChatInput={setChatInput}
                onAskAdvisor={askAdvisor}
            />

            {showSettings && (
                <SettingsModal
                    onClose={() => setShowSettings(false)}
                    apiKey={apiKey}
                    setApiKey={setApiKey}
                    budget={budget}
                    setBudget={setBudget}
                />
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
      `}} />
        </div>
    );
};

export default App;