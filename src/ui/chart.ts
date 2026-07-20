import type { ProjectionResult } from '../lib/types';
import { formatCurrency } from '../lib/format';

type DollarMode = 'today' | 'future';
const NS = 'http://www.w3.org/2000/svg';
function svg<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string>): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
export function renderProjection(container: HTMLElement, projection: ProjectionResult, retirementAge: number, initialMode: DollarMode = 'today'): void {
  let mode = initialMode;
  const draw = (): void => {
    container.replaceChildren();
    const controls = document.createElement('div'); controls.className = 'chart-controls';
    const label = document.createElement('strong'); label.textContent = 'Display values:'; controls.append(label);
    for (const [value, text] of [['today', "Today's dollars"], ['future', 'Future dollars']] as const) {
      const button = document.createElement('button'); button.type = 'button'; button.className = mode === value ? 'toggle active' : 'toggle'; button.textContent = text; button.setAttribute('aria-pressed', String(mode === value)); button.addEventListener('click', () => { mode = value; draw(); }); controls.append(button);
    }
    container.append(controls);
    const values = projection.points.map((point) => mode === 'today' ? point.todayBalance : point.nominalBalance);
    const max = Math.max(...values, 1), width = 900, height = 360, padX = 54, padY = 34, chartWidth = width - padX * 2, chartHeight = height - padY * 2;
    const x = (index: number): number => padX + (index / Math.max(1, values.length - 1)) * chartWidth;
    const y = (value: number): number => height - padY - (value / max) * chartHeight;
    const points = values.map((value, index) => `${x(index).toFixed(1)},${y(value).toFixed(1)}`).join(' ');
    const graphic = svg('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-labelledby': 'projection-title projection-desc' });
    const title = svg('title', { id: 'projection-title' }); title.textContent = 'Projected retirement portfolio balance';
    const desc = svg('desc', { id: 'projection-desc' }); desc.textContent = `Annual projection. Retirement begins at age ${retirementAge}.${projection.depletionAge ? ` Funds may deplete at age ${projection.depletionAge}.` : ''}`;
    graphic.append(title, desc, svg('line', { x1: String(padX), y1: String(height-padY), x2: String(width-padX), y2: String(height-padY), class: 'axis' }), svg('line', { x1: String(padX), y1: String(padY), x2: String(padX), y2: String(height-padY), class: 'axis' }));
    const retirementIndex = projection.points.findIndex((point) => point.phase === 'retirement');
    if (retirementIndex >= 0) graphic.append(svg('line', { x1: String(x(retirementIndex)), y1: String(padY), x2: String(x(retirementIndex)), y2: String(height-padY), class: 'retirement-line' }));
    graphic.append(svg('polyline', { points, fill: 'none', class: 'balance-line' })); container.append(graphic);
    const summary = document.createElement('p'); summary.className = 'chart-summary'; const final = values.at(-1) ?? 0;
    summary.textContent = projection.depletionAge ? `At the current savings rate, the modeled portfolio first runs short at age ${projection.depletionAge}.` : `The modeled ending balance is ${formatCurrency(final)} in ${mode === 'today' ? "today's" : 'future'} dollars.`; container.append(summary);
    const details = document.createElement('details'), detailsSummary = document.createElement('summary'); detailsSummary.textContent = 'View annual projection table';
    const wrapper = document.createElement('div'); wrapper.className = 'table-wrap'; const table = document.createElement('table'); table.innerHTML = '<thead><tr><th>Age</th><th>Phase</th><th>Balance</th><th>Portfolio income</th></tr></thead>'; const tbody = document.createElement('tbody');
    for (const point of projection.points) { const row = document.createElement('tr'); const balance = mode === 'today' ? point.todayBalance : point.nominalBalance; const withdrawal = mode === 'today' ? point.todayWithdrawal : point.nominalWithdrawal; for (const text of [String(point.age), point.phase === 'accumulation' ? 'Saving' : 'Retirement', formatCurrency(balance), formatCurrency(withdrawal)]) { const cell = document.createElement('td'); cell.textContent = text; row.append(cell); } tbody.append(row); }
    table.append(tbody); wrapper.append(table); details.append(detailsSummary, wrapper); container.append(details);
  };
  draw();
}
