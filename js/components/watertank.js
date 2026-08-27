// Water Tank Visualizer Component (PRD Page 10)
import { polyState } from '../state.js';

export function renderWaterTank(tankLevel, maxCapacity = 500) {
  const pct = Math.max(0, Math.min(100, Math.round((tankLevel / maxCapacity) * 100)));
  const isLow = pct < 20;

  return `
    <div class="water-tank-container">
      <div class="water-tank-wrapper">
        <div class="water-tank-level" style="height: ${pct}%; background: ${isLow ? 'linear-gradient(180deg, #F87171 0%, #DC2626 100%)' : 'linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)'};">
          <div class="water-tank-wave"></div>
        </div>
        <div class="water-tank-overlay-text">
          <span class="tank-metric-value">${tankLevel} L</span>
          <span class="tank-metric-pct">${pct}% Available</span>
        </div>
      </div>
      <div style="text-align: center;">
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-muted); text-transform: uppercase;">
          Buffer Capacity: ${maxCapacity} Liters
        </span>
      </div>
    </div>
  `;
}
