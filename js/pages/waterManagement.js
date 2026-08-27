// Page 4 — Water Management (PRD Page 10-11)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';
import { renderWaterTank } from '../components/watertank.js';

export function renderWaterManagementPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();

  const totalUsedToday = state.todayRainwaterUsage + state.todayExternalUsage;
  const rainPct = totalUsedToday > 0 
    ? Math.round((state.todayRainwaterUsage / totalUsedToday) * 100) 
    : 100;
  const extPct = totalUsedToday > 0 
    ? Math.round((state.todayExternalUsage / totalUsedToday) * 100) 
    : 0;

  const budgetPct = Math.min(100, Math.round((totalUsedToday / state.dailyBudget) * 100));
  const tankAvailablePct = Math.round((state.tankLevel / state.tankCapacity) * 100);

  // Calculate cumulative lifetime savings estimates
  const cumulativeRainSaved = 120 + state.todayRainwaterUsage;
  const cumulativeExtAvoided = cumulativeRainSaved;
  const financialSavings = (cumulativeExtAvoided * 0.045).toFixed(2); // $0.045 / Liter tariff equivalent

  return `
    <div class="page-container">
      <!-- Top Overview Grid: Visual Tank + Water Sources Breakdown -->
      <div style="display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; margin-bottom: 28px;">
        
        <!-- Rainwater Tank Large Visualizer (PRD Page 10) -->
        <div class="card-panel" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">
          <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <h2 class="card-title">
              ${getIcon('Droplets')}
              <span>Rainwater Storage Tank</span>
            </h2>
            <span class="status-badge ${tankAvailablePct > 25 ? 'optimal' : 'warning'}">
              ${tankAvailablePct}% Filled
            </span>
          </div>

          ${renderWaterTank(state.tankLevel, state.tankCapacity)}

          <div style="margin-top: 14px; width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.85rem;">
            <div style="background: #FAFBF8; padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <span style="color: var(--color-text-muted); font-size: 0.75rem;">Current Volume</span>
              <div style="font-family: var(--font-mono); font-weight: 700; color: var(--color-dark-forest); font-size: 1.1rem;">
                ${state.tankLevel} L
              </div>
            </div>
            <div style="background: #FAFBF8; padding: 8px 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <span style="color: var(--color-text-muted); font-size: 0.75rem;">Maximum Buffer</span>
              <div style="font-family: var(--font-mono); font-weight: 700; color: var(--color-dark-forest); font-size: 1.1rem;">
                ${state.tankCapacity} L
              </div>
            </div>
          </div>
        </div>

        <!-- Water Sources & Distribution (PRD Page 10) -->
        <div class="card-panel">
          <div class="card-header">
            <div>
              <h2 class="card-title">
                ${getIcon('Activity')}
                <span>Dual Water Source Distribution</span>
              </h2>
              <p class="card-subtitle">Real-time allocation between harvested rain and external municipal backup</p>
            </div>
            <span class="status-badge optimal">Priority: Rainwater First</span>
          </div>

          <!-- Visual Percentage Split Bar -->
          <div style="margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">
              <span style="color: #0284C7;">Harvested Rainwater (${rainPct}%)</span>
              <span style="color: #64748B;">External Municipal Supply (${extPct}%)</span>
            </div>
            <div style="height: 18px; border-radius: 9px; overflow: hidden; display: flex; background: #E2E8F0; box-shadow: inset 0 1px 3px rgba(0,0,0,0.1);">
              <div style="width: ${rainPct}%; background: linear-gradient(90deg, #38BDF8, #0284C7); transition: width var(--transition-normal);"></div>
              <div style="width: ${extPct}%; background: linear-gradient(90deg, #94A3B8, #64748B); transition: width var(--transition-normal);"></div>
            </div>
          </div>

          <!-- Source Breakdown Cards -->
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px;">
            <div style="background: #F0F9FF; border: 1px solid #BAE6FD; border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.75rem; font-weight: 700; color: #0369A1; text-transform: uppercase;">Rainwater Used</div>
              <div style="font-family: var(--font-mono); font-size: 1.5rem; font-weight: 700; color: #0C4A6E; margin-top: 4px;">
                ${state.todayRainwaterUsage} L
              </div>
              <div style="font-size: 0.75rem; color: #0284C7; margin-top: 2px;">Cost: $0.00 (Zero Tariff)</div>
            </div>

            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.75rem; font-weight: 700; color: #475569; text-transform: uppercase;">External Used</div>
              <div style="font-family: var(--font-mono); font-size: 1.5rem; font-weight: 700; color: #1E293B; margin-top: 4px;">
                ${state.todayExternalUsage} L
              </div>
              <div style="font-size: 0.75rem; color: #64748B; margin-top: 2px;">Backup Solenoid</div>
            </div>

            <div style="background: var(--color-light-sage); border: 1px solid var(--color-soft-moss); border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.75rem; font-weight: 700; color: var(--color-dark-forest); text-transform: uppercase;">Total Consumed</div>
              <div style="font-family: var(--font-mono); font-size: 1.5rem; font-weight: 700; color: var(--color-forest); margin-top: 4px;">
                ${totalUsedToday} L
              </div>
              <div style="font-size: 0.75rem; color: var(--color-forest); margin-top: 2px;">Today's Cycles</div>
            </div>
          </div>

          <div style="background-color: #FAFBF8; padding: 12px 16px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); font-size: 0.85rem; color: var(--color-text-muted);">
            <strong>Autonomous Routing Architecture:</strong> The controller always pumps 100% available water from the harvested rainwater reservoir first. Only when buffer volume is depleted does the secondary solenoid valve draw the required deficit from external supply.
          </div>
        </div>
      </div>

      <!-- Today's Water Budget (PRD Page 11) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Droplets')}
              <span>Today's Irrigation Water Budget</span>
            </h2>
            <p class="card-subtitle">Phenology envelope: ${crop.name} (${stage.name} Stage, ${stage.dailyWaterRequirement})</p>
          </div>
          <span class="status-badge ${budgetPct <= 100 ? 'optimal' : 'warning'}">
            ${totalUsedToday} L / ${state.dailyBudget} L (${budgetPct}%)
          </span>
        </div>

        <div style="margin-bottom: 16px;">
          <div class="gauge-bar-container" style="height: 12px; background: #E2E8F0;">
            <div class="gauge-bar-fill" style="width: ${budgetPct}%; background: ${budgetPct <= 80 ? 'linear-gradient(90deg, #10B981, #059669)' : (budgetPct <= 100 ? '#F59E0B' : '#EF4444')};"></div>
          </div>
        </div>

        <div class="decision-callout-card" style="margin-top: 14px; padding: 16px 20px;">
          <div style="font-size: 0.92rem; color: var(--color-dark-forest); font-weight: 600; margin-bottom: 4px;">
            Resource Policy & Prioritization:
          </div>
          <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45;">
            The system prioritizes harvested rainwater and uses external supply only when the tank cannot meet irrigation requirements. Drip pulses are metered in short 12–16 L cycles to avoid root leaching and runoff loss.
          </p>
        </div>
      </section>

      <!-- Water Conservation Insights Cards (PRD Page 11) -->
      <section>
        <div style="margin-bottom: 14px;">
          <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
            Water Conservation & Sustainability Insights
          </h2>
        </div>

        <div class="kpi-grid-4">
          <!-- Card 1: Rainwater Saved -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Droplets')} Rainwater Saved</span>
              <span class="status-badge optimal">Cumulative</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${cumulativeRainSaved}</span>
              <span class="kpi-unit">L</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Captured from polyhouse roof catchment gutters.
            </div>
          </div>

          <!-- Card 2: External Water Avoided -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('CheckCircle')} External Avoided</span>
              <span class="status-badge optimal">Saved</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${cumulativeExtAvoided}</span>
              <span class="kpi-unit">L</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Zero municipal drawdown achieved on primary cycles.
            </div>
          </div>

          <!-- Card 3: Tank Utilization -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('LineChart')} Tank Utilization</span>
              <span class="status-badge info">Cycle Eff.</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">64</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Buffer turnover rate preventing stagnant water.
            </div>
          </div>

          <!-- Card 4: Financial ROI -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Sparkles')} Financial Savings</span>
              <span class="status-badge optimal">ROI</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">$${financialSavings}</span>
              <span class="kpi-unit">USD</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Direct tariff and pumping energy avoided.
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
