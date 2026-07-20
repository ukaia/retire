import './styles.css';
import { clearScenario, loadScenario } from './lib/storage';
import { renderResults } from './ui/results';
const inputs = loadScenario();
const results = document.querySelector<HTMLElement>('#results-content');
const empty = document.querySelector<HTMLElement>('#empty-state');
if (inputs && results) { results.hidden = false; if (empty) empty.hidden = true; renderResults(inputs); } else { if (results) results.hidden = true; if (empty) empty.hidden = false; }
document.querySelector('#start-over')?.addEventListener('click', () => { clearScenario(); window.location.assign(new URL('index.html', window.location.href).href); });
