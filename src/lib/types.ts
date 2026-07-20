export interface RetirementInputs {
  currentAge: number;
  retirementAge: number;
  desiredIncomeToday: number;
  currentSavings: number;
  currentMonthlyContribution: number;
  otherIncomeToday: number;
  inflationRate: number;
  preRetirementReturn: number;
  retirementReturn: number;
  retirementYears: number;
}

export interface RetirementResult {
  yearsToRetirement: number;
  inflationFactor: number;
  desiredIncomeAtRetirement: number;
  otherIncomeAtRetirement: number;
  incomeGapToday: number;
  incomeGapAtRetirement: number;
  realRetirementReturn: number;
  targetTodayDollars: number;
  targetAtRetirement: number;
  futureValueOfCurrentSavings: number;
  futureValueOfContributions: number;
  projectedBalanceAtRetirement: number;
  requiredMonthlyContribution: number;
  monthlySavingsChange: number;
  shortfallOrSurplus: number;
}

export type RetirementInputKey = keyof RetirementInputs;
export type ValidationErrors = Partial<Record<RetirementInputKey, string>>;

export interface ProjectionPoint {
  age: number;
  phase: 'accumulation' | 'retirement';
  nominalBalance: number;
  todayBalance: number;
  nominalWithdrawal: number;
  todayWithdrawal: number;
}

export interface ProjectionResult {
  points: ProjectionPoint[];
  depletionAge: number | null;
}
