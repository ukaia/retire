import { describe, expect, it } from 'vitest';
import { isValid, validateInputs } from '../src/lib/validation';
import { fixture } from './fixtures';
describe('validateInputs',()=>{it('accepts the canonical scenario',()=>expect(isValid(fixture)).toBe(true));it('requires retirement after current age',()=>expect(validateInputs({...fixture,retirementAge:40}).retirementAge).toBeTruthy());it('rejects nonfinite money',()=>expect(validateInputs({...fixture,currentSavings:Number.NaN}).currentSavings).toBeTruthy());it('rejects unsafe rates',()=>expect(validateInputs({...fixture,inflationRate:.2}).inflationRate).toBeTruthy());it('requires positive desired income',()=>expect(validateInputs({...fixture,desiredIncomeToday:0}).desiredIncomeToday).toBeTruthy());});
