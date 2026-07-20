import { describe, expect, it } from 'vitest';
import { calculateRetirementPlan } from '../src/lib/calculations';
import { fixture } from './fixtures';
describe('calculateRetirementPlan', () => {
  it('matches the canonical retirement calculation', () => { const r = calculateRetirementPlan(fixture); expect(r.yearsToRetirement).toBe(27); expect(r.inflationFactor).toBeCloseTo(2.221289005570158,10); expect(r.desiredIncomeAtRetirement).toBeCloseTo(177703.12044561264,6); expect(r.incomeGapAtRetirement).toBeCloseTo(111064.45027850791,6); expect(r.realRetirementReturn).toBeCloseTo(.01941747572815533,12); expect(r.targetTodayDollars).toBeCloseTo(1150763.7807698105,5); expect(r.targetAtRetirement).toBeCloseTo(2556178.934232328,5); expect(r.futureValueOfCurrentSavings).toBeCloseTo(1553466.9074191765,5); expect(r.requiredMonthlyContribution).toBeCloseTo(1087.3846411119832,5); expect(r.projectedBalanceAtRetirement).toBeCloseTo(2475598.7721729,5); });
  it('uses linear math when returns are zero', () => { const r = calculateRetirementPlan({...fixture,inflationRate:0,preRetirementReturn:0,retirementReturn:0}); expect(r.targetTodayDollars).toBe(1_500_000); expect(r.futureValueOfContributions).toBe(324_000); expect(Number.isFinite(r.requiredMonthlyContribution)).toBe(true); });
  it('handles a negative real return', () => { const r=calculateRetirementPlan({...fixture,inflationRate:.05,retirementReturn:.02}); expect(r.realRetirementReturn).toBeLessThan(0); expect(r.targetAtRetirement).toBeGreaterThan(0); });
  it('returns no target when other income covers the goal', () => { const r=calculateRetirementPlan({...fixture,otherIncomeToday:80_000}); expect(r.targetAtRetirement).toBe(0); expect(r.requiredMonthlyContribution).toBe(0); });
  it('returns no required contribution when current savings suffice', () => expect(calculateRetirementPlan({...fixture,currentSavings:10_000_000}).requiredMonthlyContribution).toBe(0));
});
