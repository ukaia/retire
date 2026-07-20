import type { RetirementInputKey, RetirementInputs, ValidationErrors } from '../lib/types';
import { loadScenario, saveScenario } from '../lib/storage';
import { validateInputs } from '../lib/validation';

const rateKeys: RetirementInputKey[] = ['inflationRate', 'preRetirementReturn', 'retirementReturn'];
function inputElement(key: RetirementInputKey): HTMLInputElement {
  const element = document.querySelector<HTMLInputElement>(`#${key}`);
  if (!element) throw new Error(`Missing questionnaire field: ${key}`);
  return element;
}
function readNumber(key: RetirementInputKey): number {
  const value = inputElement(key).value.trim().replace(/[$,]/g, '');
  const number = value === '' ? Number.NaN : Number(value);
  return rateKeys.includes(key) ? number / 100 : number;
}
function readInputs(): RetirementInputs {
  return { currentAge: readNumber('currentAge'), retirementAge: readNumber('retirementAge'), desiredIncomeToday: readNumber('desiredIncomeToday'), currentSavings: readNumber('currentSavings'), currentMonthlyContribution: readNumber('currentMonthlyContribution'), otherIncomeToday: readNumber('otherIncomeToday'), inflationRate: readNumber('inflationRate'), preRetirementReturn: readNumber('preRetirementReturn'), retirementReturn: readNumber('retirementReturn'), retirementYears: readNumber('retirementYears') };
}
function renderErrors(errors: ValidationErrors): void {
  document.querySelectorAll<HTMLElement>('[data-error-for]').forEach((node) => { node.textContent = ''; });
  document.querySelectorAll<HTMLInputElement>('input[aria-invalid]').forEach((node) => node.removeAttribute('aria-invalid'));
  for (const [key, message] of Object.entries(errors)) {
    inputElement(key as RetirementInputKey).setAttribute('aria-invalid', 'true');
    const error = document.querySelector<HTMLElement>(`[data-error-for="${key}"]`);
    if (error) error.textContent = message ?? '';
  }
}
function populate(inputs: RetirementInputs): void {
  for (const key of Object.keys(inputs) as RetirementInputKey[]) {
    const value = rateKeys.includes(key) ? Number((inputs[key] * 100).toFixed(10)) : inputs[key];
    inputElement(key).value = String(value);
  }
}
export function initializeQuestionnaire(): void {
  const form = document.querySelector<HTMLFormElement>('#retirement-form');
  if (!form) return;
  const stored = loadScenario();
  if (stored) populate(stored);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const inputs = readInputs();
    const errors = validateInputs(inputs);
    renderErrors(errors);
    const firstError = Object.keys(errors)[0] as RetirementInputKey | undefined;
    if (firstError) return inputElement(firstError).focus();
    if (saveScenario(inputs)) window.location.assign(new URL('results.html', window.location.href).href);
  });
}
