const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });
export const formatCurrency = (value: number): string => currency.format(Math.round(value));
export const formatPercent = (value: number): string => percent.format(value);
