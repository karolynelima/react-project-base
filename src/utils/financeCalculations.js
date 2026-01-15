import { CONFIG } from '../config/constants';
import { parseCurrency } from './formatters';

export const calculateProjection = (goal) => {
    if (!goal.deadline) return null;
    const months = Math.max(1, Math.floor((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24 * 30)));
    const monthlyRate = (CONFIG.CDI_ANUAL / 100) * (parseCurrency(goal.cdbPercentage) / 100) / 12;
    const projected = parseCurrency(goal.current) * Math.pow(1 + monthlyRate, months);
    return projected;
};
