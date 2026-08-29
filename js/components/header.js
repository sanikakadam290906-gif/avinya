// Top Header Component (PRD Page 21)
import { getIcon } from './icons.js';
import { polyState } from '../state.js';

export function renderHeader(pageTitle, pageSubtitle) {
  const state = polyState.getState();
  const timeFormatted = `${String(state.currentHour).padStart(2, '0')}:00`;
  const autoRunActive = state.autoRun;

  return `
    <header class="app-top-header">
      <div style="display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1 1 auto;">
        <button id="mobile-sidebar-toggle" class="mobile-menu-btn" aria-label="Toggle navigation">
          ${getIcon('Menu')}
        </button>
        <div class="header-title-block">
          <h1 class="header-page-title">${pageTitle}</h1>
          <p class="header-page-subtitle">${pageSubtitle}</p>
        </div>
      </div>

      <div class="header-status-block">
        ${autoRunActive ? `
          <div style="display: flex; align-items: center; gap: 6px; background-color: #FEF3C7; border: 1px solid #FCD34D; color: #92400E; padding: 5px 12px; border-radius: 20px; font-size: 0.78rem; font-weight: 700;">
            <span class="live-indicator-dot" style="background-color: #F59E0B; box-shadow: 0 0 8px #F59E0B;"></span>
            AUTO-RUN ACTIVE (${state.autoRunSpeed / 1000}s/hr)
          </div>
        ` : ''}

        <div class="header-telemetry-badge">
          ${getIcon('Clock', 'w-4 h-4')}
          <span>DAY ${state.currentDay} | ${timeFormatted}</span>
        </div>

        <div class="header-system-badge">
          <span class="live-indicator-dot"></span>
          <span>System Online</span>
        </div>
      </div>
    </header>
  `;
}
