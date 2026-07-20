import { calculateRetirementPlan } from '../lib/calculations';
import { formatCurrency, formatPercent } from '../lib/format';
import { buildProjection } from '../lib/projection';
import type { RetirementInputs } from '../lib/types';
import { renderProjection } from './chart';

function setText(id: string, value: string): void { const node = document.querySelector<HTMLElement>(`#${id}`); if (node) node.textContent = value; }
export function renderResults(inputs: RetirementInputs): void {
  const result = calculateRetirementPlan(inputs);
  setText('target-at-retirement', formatCurrency(result.targetAtRetirement)); setText('target-today', formatCurrency(result.targetTodayDollars)); setText('required-monthly', formatCurrency(result.requiredMonthlyContribution)); setText('desired-income-future', formatCurrency(result.desiredIncomeAtRetirement)); setText('desired-income-today', formatCurrency(inputs.desiredIncomeToday)); setText('income-gap-future', formatCurrency(result.incomeGapAtRetirement)); setText('projected-balance', formatCurrency(result.projectedBalanceAtRetirement)); setText('current-contribution', formatCurrency(inputs.currentMonthlyContribution)); setText('retirement-age', String(inputs.retirementAge));
  setText('difference-label', result.shortfallOrSurplus >= 0 ? 'Projected surplus' : 'Projected shortfall'); setText('difference-value', formatCurrency(Math.abs(result.shortfallOrSurplus)));
  setText('savings-guidance', result.monthlySavingsChange > 0 ? `That is about ${formatCurrency(result.monthlySavingsChange)} more than your current monthly contribution.` : result.requiredMonthlyContribution === 0 ? 'Your current savings alone are modeled to reach this target.' : `Your current contribution is ${formatCurrency(Math.abs(result.monthlySavingsChange))} above the modeled requirement.`);
  setText('assumption-copy', `Assumes ${formatPercent(inputs.inflationRate)} inflation, ${formatPercent(inputs.preRetirementReturn)} before retirement, ${formatPercent(inputs.retirementReturn)} during retirement, and ${inputs.retirementYears} years in retirement.`);
  const chart = document.querySelector<HTMLElement>('#projection-chart'); if (chart) renderProjection(chart, buildProjection(inputs), inputs.retirementAge);
}
