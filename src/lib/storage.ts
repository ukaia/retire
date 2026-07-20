import type { RetirementInputs } from './types';
import { isValid } from './validation';

const STORAGE_KEY = 'retire:v1:scenario';
const SCHEMA_VERSION = 1;
interface StoredScenario { version: number; inputs: RetirementInputs }
function defaultStorage(): Storage | null { try { return window.sessionStorage; } catch { return null; } }
export function saveScenario(inputs: RetirementInputs, storage: Storage | null = defaultStorage()): boolean {
  if (!storage || !isValid(inputs)) return false;
  storage.setItem(STORAGE_KEY, JSON.stringify({ version: SCHEMA_VERSION, inputs } satisfies StoredScenario));
  return true;
}
export function loadScenario(storage: Storage | null = defaultStorage()): RetirementInputs | null {
  if (!storage) return null;
  try {
    const raw: unknown = JSON.parse(storage.getItem(STORAGE_KEY) ?? 'null');
    if (!raw || typeof raw !== 'object') return null;
    const scenario = raw as StoredScenario;
    return scenario.version === SCHEMA_VERSION && isValid(scenario.inputs) ? scenario.inputs : null;
  } catch { return null; }
}
export function clearScenario(storage: Storage | null = defaultStorage()): void { storage?.removeItem(STORAGE_KEY); }
export { STORAGE_KEY };
