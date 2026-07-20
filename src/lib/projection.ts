import { calculateRetirementPlan, effectiveMonthlyRate } from './calculations';
import type { ProjectionResult, RetirementInputs } from './types';

const EPSILON = 1e-9;
function futureContributions(monthly: number, rate: number, months: number): number { return Math.abs(rate) < EPSILON ? monthly * months : monthly * (Math.pow(1 + rate, months) - 1) / rate; }

export function buildProjection(input: RetirementInputs): ProjectionResult {
  const result = calculateRetirementPlan(input);
  const points: ProjectionResult['points'] = [];
  const monthlyRate = effectiveMonthlyRate(input.preRetirementReturn);
  for (let year = 0; year < result.yearsToRetirement; year += 1) {
    const months = year * 12;
    const nominalBalance = input.currentSavings * Math.pow(1 + monthlyRate, months) + futureContributions(input.currentMonthlyContribution, monthlyRate, months);
    const inflationFactor = Math.pow(1 + input.inflationRate, year);
    points.push({ age: input.currentAge + year, phase: 'accumulation', nominalBalance, todayBalance: nominalBalance / inflationFactor, nominalWithdrawal: 0, todayWithdrawal: 0 });
  }
  let balance = result.projectedBalanceAtRetirement;
  let depletionAge: number | null = null;
  for (let year = 0; year < input.retirementYears; year += 1) {
    const age = input.retirementAge + year;
    const withdrawal = result.incomeGapAtRetirement * Math.pow(1 + input.inflationRate, year);
    const available = balance;
    balance = Math.max(0, available - withdrawal);
    if (depletionAge === null && withdrawal > available + EPSILON) depletionAge = age;
    const inflationFactor = Math.pow(1 + input.inflationRate, result.yearsToRetirement + year);
    points.push({ age, phase: 'retirement', nominalBalance: balance, todayBalance: balance / inflationFactor, nominalWithdrawal: Math.min(withdrawal, available), todayWithdrawal: Math.min(withdrawal, available) / inflationFactor });
    balance *= 1 + input.retirementReturn;
  }
  return { points, depletionAge };
}
