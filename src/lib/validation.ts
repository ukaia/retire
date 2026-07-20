import type { RetirementInputs, RetirementInputKey, ValidationErrors } from './types';

const moneyFields: RetirementInputKey[] = ['desiredIncomeToday', 'currentSavings', 'currentMonthlyContribution', 'otherIncomeToday'];

export function validateInputs(input: RetirementInputs): ValidationErrors {
  const errors: ValidationErrors = {};
  const finite = (key: RetirementInputKey): boolean => {
    if (!Number.isFinite(input[key])) {
      errors[key] = 'Enter a valid number.';
      return false;
    }
    return true;
  };
  (Object.keys(input) as RetirementInputKey[]).forEach(finite);

  if (finite('currentAge') && (!Number.isInteger(input.currentAge) || input.currentAge < 18 || input.currentAge > 79)) errors.currentAge = 'Current age must be a whole number from 18 to 79.';
  if (finite('retirementAge') && (!Number.isInteger(input.retirementAge) || input.retirementAge > 85 || input.retirementAge <= input.currentAge)) errors.retirementAge = 'Retirement age must be a whole number after your current age and no greater than 85.';

  const caps: Partial<Record<RetirementInputKey, number>> = { desiredIncomeToday: 1_000_000, currentSavings: 100_000_000, currentMonthlyContribution: 100_000, otherIncomeToday: 1_000_000 };
  for (const key of moneyFields) {
    if (finite(key) && (input[key] < 0 || input[key] > (caps[key] ?? 0))) errors[key] = 'Enter a nonnegative amount within the displayed limit.';
  }
  if (input.desiredIncomeToday === 0) errors.desiredIncomeToday = 'Desired retirement income must be greater than zero.';

  const rates: Array<[RetirementInputKey, number, number, string]> = [
    ['inflationRate', -0.02, 0.15, 'Inflation must be between -2% and 15%.'],
    ['preRetirementReturn', -0.20, 0.25, 'Pre-retirement return must be between -20% and 25%.'],
    ['retirementReturn', -0.20, 0.20, 'Retirement return must be between -20% and 20%.'],
  ];
  for (const [key, min, max, message] of rates) if (finite(key) && (input[key] < min || input[key] > max)) errors[key] = message;
  if (finite('retirementYears') && (!Number.isInteger(input.retirementYears) || input.retirementYears < 1 || input.retirementYears > 50)) errors.retirementYears = 'Years in retirement must be a whole number from 1 to 50.';
  return errors;
}

export function isValid(input: RetirementInputs): boolean {
  return Object.keys(validateInputs(input)).length === 0;
}
