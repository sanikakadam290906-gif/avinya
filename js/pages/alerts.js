// Page 7 — Alerts (PRD Page 14-15)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';

let alertTab = 'active'; // 'active' | 'all' | 'history'

export function renderAlertsPage() {
  const state = polyState.getState();
  const allAlerts = state.alerts || [];

  const activeAlerts = allAlerts.filter(a => !a.resolved);
  const resolvedAlerts = allAlerts.filter(a => a.resolved);

  const displayList = alertTab === 'active' 
    ? activeAlerts 
    : (alertTab === 'history' ? resolvedAlerts : allAlerts);

  const alertCardsHtml = displayList.length === 0 ? `
    <div class="card-panel" style="text-align: center; padding: 48px; color: var(--color-text-muted);">
      ${getIcon('CheckCircle')}
      <div style="font-family: var(--font-serif); font-size: 1.2rem; font-weight: 700; color: var(--color-dark-forest); margin-top: 10px;">
        No ${alertTab === 'active' ? 'Active' : ''} Alerts Detected
      </div>
      <p style="font-size: 0.85rem; margin-top: 4px;">Polyhouse environment is operating within safety thresholds.</p>
    </div>
  ` : displayList.map(alert => {
    let badgeClass = 'info';
    let borderAccent = 'var(--color-info)';
    if (alert.severity === 'Critical') {
      badgeClass = 'critical';
      borderAccent = 'var(--color-warning)';
    } else if (alert.severity === 'Warning') {
      badgeClass = 'warning';
      borderAccent = '#F59E0B';
    }

    return `
      <div class="card-panel" style="border-left: 5px solid ${borderAccent}; margin-bottom: 16px; opacity: ${alert.resolved ? '0.75' : '1'};">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; flex-wrap: wrap; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <span class="status-badge ${badgeClass}">${alert.severity}</span>
            <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest);">${alert.title}</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
            <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--color-text-muted);">${alert.timestamp}</span>
            ${alert.resolved ? `
              <span class="status-badge optimal">${getIcon('CheckCircle', 'w-3 h-3')} Resolved</span>
            ` : `
              <button class="btn btn-secondary btn-sm resolve-alert-btn" data-alert-id="${alert.id}">
                ${getIcon('CheckCircle', 'w-3 h-3')}
                <span>Mark Resolved</span>
              </button>
            `}
          </div>
        </div>

        <p style="font-size: 0.88rem; color: var(--color-text); line-height: 1.45; margin-bottom: 14px;">
          ${alert.description}
        </p>

        <div class="alert-details-grid" style="background: #FAFBF8; padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); font-size: 0.82rem;">
          <div>
            <span style="color: var(--color-text-muted); font-size: 0.72rem; text-transform: uppercase; font-weight: 700;">Related Parameter</span>
            <div style="font-family: var(--font-mono); font-weight: 600; color: var(--color-dark-forest); margin-top: 2px;">
              ${alert.relatedParameter}
            </div>
          </div>
          <div>
            <span style="color: var(--color-text-muted); font-size: 0.72rem; text-transform: uppercase; font-weight: 700;">Recommended Corrective Action</span>
            <div style="color: var(--color-dark-forest); margin-top: 2px; font-weight: 500;">
              ${alert.recommendedAction}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-container">
      <!-- Top Title & Filter Tabs -->
      <section style="margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <h2 style="font-family: var(--font-serif); font-size: 1.35rem; font-weight: 700; color: var(--color-dark-forest);">
              Abnormal Conditions & Incident Management
            </h2>
            ${activeAlerts.length > 0 ? `<span class="status-badge critical">${activeAlerts.length} Open Incidents</span>` : `<span class="status-badge optimal">All Systems Nominal</span>`}
          </div>
          <p style="font-size: 0.82rem; color: var(--color-text-muted);">
            Proactive threshold monitoring, fault mitigation routines, and operator action items
          </p>
        </div>

        <!-- Alert Tabs (PRD Page 15) -->
        <div style="display: flex; background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 3px; flex-wrap: wrap; gap: 2px;" id="alerts-tab-bar">
          <button class="btn btn-sm ${alertTab === 'active' ? 'btn-primary' : 'btn-secondary'}" data-tab="active" style="border: none; border-radius: 4px; flex: 1 1 auto;">
            <span>Active Alerts</span>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; margin-left: 4px;">(${activeAlerts.length})</span>
          </button>
          <button class="btn btn-sm ${alertTab === 'history' ? 'btn-primary' : 'btn-secondary'}" data-tab="history" style="border: none; border-radius: 4px; flex: 1 1 auto;">
            <span>Resolved History</span>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; margin-left: 4px;">(${resolvedAlerts.length})</span>
          </button>
          <button class="btn btn-sm ${alertTab === 'all' ? 'btn-primary' : 'btn-secondary'}" data-tab="all" style="border: none; border-radius: 4px; flex: 1 1 auto;">
            <span>All Alerts</span>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; margin-left: 4px;">(${allAlerts.length})</span>
          </button>
        </div>
      </section>

      <!-- Alert Severity Guide -->
      <section class="grid-3-col-responsive" style="margin-bottom: 24px;">
        <div style="background: #FEF2F2; border: 1px solid #FECACA; border-radius: var(--radius-sm); padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
          <span class="status-badge critical">Critical</span>
          <span style="font-size: 0.8rem; color: #991B1B;">Severe biological boundary breach (Frost/Heat Stress). Immediate automated actuator intervention.</span>
        </div>

        <div style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: var(--radius-sm); padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
          <span class="status-badge warning">Warning</span>
          <span style="font-size: 0.8rem; color: #92400E;">Resource constraint advisory (Buffer tank depleted, low humidity, high transpiration).</span>
        </div>

        <div style="background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: var(--radius-sm); padding: 12px 16px; display: flex; align-items: center; gap: 12px;">
          <span class="status-badge info">Information</span>
          <span style="font-size: 0.8rem; color: #1E40AF;">Operational routine notices (Rainfall capture diverter engaged, stage recipe initialized).</span>
        </div>
      </section>

      <!-- Alert Cards Stream -->
      <section>
        ${alertCardsHtml}
      </section>
    </div>
  `;
}

export function attachAlertsEvents() {
  const tabBtns = document.querySelectorAll('#alerts-tab-bar button');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.getAttribute('data-tab');
      if (t) {
        alertTab = t;
        polyState.notify();
      }
    });
  });

  const resolveBtns = document.querySelectorAll('.resolve-alert-btn');
  resolveBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-alert-id');
      if (id) {
        polyState.resolveAlert(id);
      }
    });
  });
}
