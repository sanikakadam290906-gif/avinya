// Page 6 — Decision Center (PRD Page 13-14)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';

let activeCategoryFilter = 'All'; // 'All' | 'Irrigation' | 'Ventilation' | 'Rain' | 'System'

export function renderDecisionCenterPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();
  const rawDecisions = state.decisionLog || [];

  // Filter decisions
  const filteredDecisions = activeCategoryFilter === 'All'
    ? rawDecisions
    : rawDecisions.filter(d => d.category.toLowerCase() === activeCategoryFilter.toLowerCase());

  const categories = ['All', 'Irrigation', 'Ventilation', 'Rain', 'System'];
  const filterButtonsHtml = categories.map(cat => {
    const isCatActive = cat.toLowerCase() === activeCategoryFilter.toLowerCase();
    const count = cat === 'All' 
      ? rawDecisions.length 
      : rawDecisions.filter(d => d.category.toLowerCase() === cat.toLowerCase()).length;

    return `
      <button class="btn btn-sm ${isCatActive ? 'btn-primary' : 'btn-secondary'} dec-filter-btn" data-category="${cat}">
        <span>${cat}</span>
        <span style="font-family: var(--font-mono); font-size: 0.72rem; opacity: 0.85;">(${count})</span>
      </button>
    `;
  }).join('');

  // Render Timeline Items
  const timelineHtml = filteredDecisions.length === 0 ? `
    <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 32px; text-align: center; color: var(--color-text-muted);">
      ${getIcon('Info')}
      <div style="font-weight: 700; margin-top: 8px;">No decisions logged under "${activeCategoryFilter}"</div>
      <p style="font-size: 0.85rem; margin-top: 4px;">Advance time or trigger a simulation scenario to produce new explainable actions.</p>
    </div>
  ` : filteredDecisions.map(item => {
    let dotClass = 'timeline-dot';
    if (item.category === 'Rain') dotClass += ' rain';
    else if (item.category === 'Ventilation') dotClass += ' ventilation';
    else if (item.category === 'Irrigation') dotClass += ' irrigation';

    return `
      <div class="timeline-item">
        <div class="${dotClass}"></div>
        <div class="timeline-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="status-badge ${item.category === 'Irrigation' ? 'active-green' : (item.category === 'Rain' ? 'info' : 'optimal')}">
              ${item.category}
            </span>
            <span class="timeline-title">${item.action}</span>
          </div>
          <span class="timeline-time">${item.timestamp}</span>
        </div>

        <div class="timeline-body-grid">
          <!-- 1. Trigger -->
          <div class="timeline-box">
            <div class="timeline-box-label" style="color: #92400E;">1. Trigger (What Happened?)</div>
            <div style="font-weight: 600; color: var(--color-dark-forest);">${item.trigger}</div>
          </div>

          <!-- 2. System Response / Action -->
          <div class="timeline-box">
            <div class="timeline-box-label" style="color: var(--color-forest);">2. System Response (What Did System Do?)</div>
            <div style="font-weight: 600; color: var(--color-dark-forest);">${item.action}</div>
          </div>

          <!-- 3. Agronomic Reason -->
          <div class="timeline-box">
            <div class="timeline-box-label" style="color: #1E40AF;">3. Agronomic Reason (Why?)</div>
            <div style="color: var(--color-text);">${item.reason}</div>
          </div>

          <!-- 4. Resource Impact -->
          <div class="timeline-box">
            <div class="timeline-box-label" style="color: #065F46;">4. Resource & Source Impact</div>
            <div style="font-family: var(--font-mono); font-weight: 600; color: var(--color-forest);">${item.resourceImpact}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 2px;">Source: <strong>${item.source || 'Automation System'}</strong></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-container">
      <!-- Top Overview Header -->
      <section style="margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <h2 style="font-family: var(--font-serif); font-size: 1.35rem; font-weight: 700; color: var(--color-dark-forest);">
              Explainable Decision Intelligence Log
            </h2>
            <span class="status-badge optimal">Observe → Understand → Decide → Act → Explain</span>
          </div>
          <p style="font-size: 0.82rem; color: var(--color-text-muted);">
            Full algorithmic audit trail showing exact causal triggers, agronomic justification, and resource allocation
          </p>
        </div>

        <!-- Filter Category Buttons (PRD Page 14) -->
        <div style="display: flex; gap: 8px; flex-wrap: wrap;" id="decision-filter-bar">
          ${filterButtonsHtml}
        </div>
      </section>

      <!-- Decision Core Principle Callout (PRD Page 25) -->
      <section style="margin-bottom: 28px;">
        <div class="decision-callout-card" style="padding: 16px 20px;">
          <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 4px;">
            Core Explainability Value:
          </div>
          <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45;">
            The application does not merely report sensor numbers. It validates each sensor shift against ${crop.name} biological tolerances, executes autonomous microclimate actuators, and generates human-readable justifications for every liter of water and ventilation shift.
          </p>
        </div>
      </section>

      <!-- Chronological Decision Timeline (PRD Page 13) -->
      <section>
        <div class="timeline-container">
          ${timelineHtml}
        </div>
      </section>
    </div>
  `;
}

export function attachDecisionCenterEvents() {
  const filterBtns = document.querySelectorAll('#decision-filter-bar .dec-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      if (cat) {
        activeCategoryFilter = cat;
        polyState.notify();
      }
    });
  });
}
