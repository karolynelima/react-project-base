export const parseCurrency = (val) => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    const cleaned = val.toString().replace(/[^\d,.-]/g, '').replace(',', '.');
    return parseFloat(cleaned) || 0;
};
