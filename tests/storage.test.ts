import { beforeEach, describe, expect, it } from 'vitest';
import { clearScenario, loadScenario, saveScenario, STORAGE_KEY } from '../src/lib/storage';
import { fixture } from './fixtures';
beforeEach(()=>sessionStorage.clear());describe('scenario storage',()=>{it('round trips a valid versioned scenario',()=>{expect(saveScenario(fixture)).toBe(true);expect(loadScenario()).toEqual(fixture);});it('rejects malformed JSON',()=>{sessionStorage.setItem(STORAGE_KEY,'{bad');expect(loadScenario()).toBeNull();});it('rejects unknown versions',()=>{sessionStorage.setItem(STORAGE_KEY,JSON.stringify({version:2,inputs:fixture}));expect(loadScenario()).toBeNull();});it('clears the scenario',()=>{saveScenario(fixture);clearScenario();expect(loadScenario()).toBeNull();});});
