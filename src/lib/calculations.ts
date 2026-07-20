import type { RetirementInputs, RetirementResult } from './types';
import { validateInputs } from './validation';

const EPSILON = 1e-9;
export function effectiveMonthlyRate(annualRate: number): number { return Math.pow(1 + annualRate, 1 / 12) - 1; }
function contributionFutureValue(monthly: number, rate: number, months: number): number {
  return Math.abs(rate) < EPSILON ? monthly * months : monthly * (Math.pow(1 + rate, months) - 1) / rate;
}

export function calculateRetirementPlan(input: RetirementInputs): RetirementResult {
  if (Object.keys(validateInputs(input)).length) throw new RangeError('Retirement inputs are invalid.');
  const yearsToRetirement = input.retirementAge - input.currentAge;
  const inflationFactor = Math.pow(1 + input.inflationRate, yearsToRetirement);
  const desiredIncomeAtRetirement = input.desiredIncomeToday * inflationFactor;
  const otherIncomeAtRetirement = input.otherIncomeToday * inflationFactor;
  const incomeGapToday = Math.max(0, input.desiredIncomeToday - input.otherIncomeToday);
  const incomeGapAtRetirement = incomeGapToday * inflationFactor;
  const realRetirementReturn = (1 + input.retirementReturn) / (1 + input.inflationRate) - 1;
  let targetTodayDollars = 0;
  if (incomeGapToday > 0) {
    targetTodayDollars = Math.abs(realRetirementReturn) < EPSILON
      ? incomeGapToday * input.retirementYears
      : incomeGapToday * ((1 - Math.pow(1 + realRetirementReturn, -input.retirementYears)) / realRetirementReturn) * (1 + realRetirementReturn);
  }
  const targetAtRetirement = targetTodayDollars * inflationFactor;
  const months = yearsToRetirement * 12;
  const monthlyRate = effectiveMonthlyRate(input.preRetirementReturn);
  const futureValueOfCurrentSavings = input.currentSavings * Math.pow(1 + monthlyRate, months);
  const futureValueOfContributions = contributionFutureValue(input.currentMonthlyContribution, monthlyRate, months);
  const projectedBalanceAtRetirement = futureValueOfCurrentSavings + futureValueOfContributions;
  const remainingTarget = Math.max(0, targetAtRetirement - futureValueOfCurrentSavings);
  const requiredMonthlyContribution = remainingTarget === 0 ? 0 : Math.abs(monthlyRate) < EPSILON
    ? remainingTarget / months
    : remainingTarget * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1);
  return { yearsToRetirement, inflationFactor, desiredIncomeAtRetirement, otherIncomeAtRetirement, incomeGapToday, incomeGapAtRetirement, realRetirementReturn, targetTodayDollars, targetAtRetirement, futureValueOfCurrentSavings, futureValueOfContributions, projectedBalanceAtRetirement, requiredMonthlyContribution, monthlySavingsChange: requiredMonthlyContribution - input.currentMonthlyContribution, shortfallOrSurplus: projectedBalanceAtRetirement - targetAtRetirement };
}
