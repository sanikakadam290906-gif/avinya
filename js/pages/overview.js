// Page 1 — Overview (PRD Page 4-6)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';
import { renderWaterTank } from '../components/watertank.js';

export function renderOverviewPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();

  // Evaluate KPI statuses
  const tempOptimal = state.temperature >= stage.idealTemp.min && state.temperature <= stage.idealTemp.max;
  const tempStatus = tempOptimal ? 'Optimal' : (state.temperature > stage.idealTemp.max ? 'High' : 'Low');
  const tempBadgeClass = tempOptimal ? 'optimal' : (Math.abs(state.temperature - stage.idealTemp.optimal) > 5 ? 'critical' : 'warning');

  const humidityOptimal = state.humidity >= stage.idealHumidity.min && state.humidity <= stage.idealHumidity.max;
  const humidityStatus = humidityOptimal ? 'Optimal' : (state.humidity > stage.idealHumidity.max ? 'High' : 'Low');
  const humBadgeClass = humidityOptimal ? 'optimal' : 'warning';

  const moistureOptimal = state.soilMoisture >= stage.idealMoisture.min && state.soilMoisture <= stage.idealMoisture.max;
  const moistureStatus = moistureOptimal ? 'Optimal' : (state.soilMoisture < stage.idealMoisture.min ? 'Deficit' : 'High');
  const moistBadgeClass = moistureOptimal ? 'optimal' : (state.soilMoisture < 40 ? 'critical' : 'warning');

  const tankPct = Math.round((state.tankLevel / state.tankCapacity) * 100);
  const tankBadgeClass = tankPct > 30 ? 'optimal' : (tankPct > 15 ? 'warning' : 'critical');

  const waterSourceLabel = state.todayExternalUsage > 0 
    ? 'Mixed (Rainwater + Ext)' 
    : (state.todayRainwaterUsage > 0 ? 'Harvested Rainwater' : 'Rainwater Standby');

  return `
    <div class="page-container">
      <!-- 4 Prominent KPI Cards -->
      <section class="kpi-grid-4">
        <!-- KPI 1: Temperature -->
        <div class="kpi-card">
          <div class="kpi-top-row">
            <span class="kpi-label">
              ${getIcon('Thermometer')}
              <span>Temperature</span>
            </span>
            <span class="status-badge ${tempBadgeClass}">${tempStatus}</span>
          </div>
          <div class="kpi-value-row">
            <span class="kpi-value">${state.temperature}</span>
            <span class="kpi-unit">°C</span>
          </div>
          <div class="gauge-bar-container">
            <div class="gauge-bar-fill ${tempBadgeClass}" style="width: ${Math.min(100, Math.max(10, (state.temperature / 40) * 100))}%;"></div>
          </div>
          <div class="kpi-footer-row">
            <span class="kpi-ideal-range">Ideal: ${stage.idealTemp.min}–${stage.idealTemp.max}°C</span>
            <span style="font-size: 0.75rem; color: var(--color-forest); font-weight: 600;">Target: ${stage.idealTemp.optimal}°C</span>
          </div>
        </div>

        <!-- KPI 2: Humidity -->
        <div class="kpi-card">
          <div class="kpi-top-row">
            <span class="kpi-label">
              ${getIcon('Wind')}
              <span>Humidity</span>
            </span>
            <span class="status-badge ${humBadgeClass}">${humidityStatus}</span>
          </div>
          <div class="kpi-value-row">
            <span class="kpi-value">${state.humidity}</span>
            <span class="kpi-unit">%</span>
          </div>
          <div class="gauge-bar-container">
            <div class="gauge-bar-fill ${humBadgeClass}" style="width: ${state.humidity}%;"></div>
          </div>
          <div class="kpi-footer-row">
            <span class="kpi-ideal-range">Ideal: ${stage.idealHumidity.min}–${stage.idealHumidity.max}%</span>
            <span style="font-size: 0.75rem; color: var(--color-forest); font-weight: 600;">VPD: ${state.vpd} kPa</span>
          </div>
        </div>

        <!-- KPI 3: Soil Moisture -->
        <div class="kpi-card">
          <div class="kpi-top-row">
            <span class="kpi-label">
              ${getIcon('Droplets')}
              <span>Soil Moisture</span>
            </span>
            <span class="status-badge ${moistBadgeClass}">${moistureStatus}</span>
          </div>
          <div class="kpi-value-row">
            <span class="kpi-value">${state.soilMoisture}</span>
            <span class="kpi-unit">%</span>
          </div>
          <div class="gauge-bar-container">
            <div class="gauge-bar-fill ${moistBadgeClass}" style="width: ${state.soilMoisture}%;"></div>
          </div>
          <div class="kpi-footer-row">
            <span class="kpi-ideal-range">Ideal: ${stage.idealMoisture.min}–${stage.idealMoisture.max}%</span>
            <span style="font-size: 0.75rem; color: var(--color-forest); font-weight: 600;">Target: ${stage.idealMoisture.optimal}%</span>
          </div>
        </div>

        <!-- KPI 4: Rainwater Tank -->
        <div class="kpi-card">
          <div class="kpi-top-row">
            <span class="kpi-label">
              ${getIcon('Droplets')}
              <span>Rainwater Tank</span>
            </span>
            <span class="status-badge ${tankBadgeClass}">${tankPct}% Available</span>
          </div>
          <div class="kpi-value-row">
            <span class="kpi-value">${state.tankLevel}</span>
            <span class="kpi-unit">/ ${state.tankCapacity} L</span>
          </div>
          <div class="gauge-bar-container">
            <div class="gauge-bar-fill" style="width: ${tankPct}%; background: linear-gradient(90deg, #38BDF8, #0284C7);"></div>
          </div>
          <div class="kpi-footer-row">
            <span class="kpi-ideal-range">Used Today: ${state.todayRainwaterUsage} L</span>
            <span style="font-size: 0.75rem; color: #0284C7; font-weight: 600;">Reserve OK</span>
          </div>
        </div>
      </section>

      <!-- Middle Section: Crop Summary & System Actuators -->
      <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px; margin-bottom: 28px;">
        
        <!-- Crop Summary Card (PRD Page 5) -->
        <div class="card-panel">
          <div class="card-header">
            <div>
              <h2 class="card-title">
                ${getIcon('Sprout')}
                <span>Active Crop Profile</span>
              </h2>
              <p class="card-subtitle">Phenology stage & calibrated ideal microclimate bounds</p>
            </div>
            <a href="#/crop-intelligence" class="btn btn-secondary btn-sm">
              <span>Change Crop</span>
              ${getIcon('ChevronRight')}
            </a>
          </div>

          <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 20px; padding: 14px 18px; background-color: var(--color-light-sage); border-radius: var(--radius-md); border: 1px solid var(--color-soft-moss);">
            <div style="font-size: 2.2rem; line-height: 1;">${crop.icon}</div>
            <div>
              <div style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
                ${crop.name} <span style="font-size: 0.95rem; font-weight: 600; color: var(--color-forest); font-family: var(--font-sans);">• ${stage.name} Stage</span>
              </div>
              <div style="font-size: 0.8rem; color: var(--color-text-muted); font-style: italic;">
                ${crop.botanicalName} (${crop.category})
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 12px; text-align: center;">
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 600;">Ideal Temp</div>
              <div style="font-family: var(--font-mono); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest); margin-top: 4px;">
                ${stage.idealTemp.min}–${stage.idealTemp.max}°C
              </div>
            </div>

            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 12px; text-align: center;">
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 600;">Ideal Humidity</div>
              <div style="font-family: var(--font-mono); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest); margin-top: 4px;">
                ${stage.idealHumidity.min}–${stage.idealHumidity.max}%
              </div>
            </div>

            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 12px; text-align: center;">
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 600;">Ideal Moisture</div>
              <div style="font-family: var(--font-mono); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest); margin-top: 4px;">
                ${stage.idealMoisture.min}–${stage.idealMoisture.max}%
              </div>
            </div>
          </div>
        </div>

        <!-- System Status Card (PRD Page 6) -->
        <div class="card-panel">
          <div class="card-header">
            <div>
              <h2 class="card-title">
                ${getIcon('Activity')}
                <span>Actuator & System Status</span>
              </h2>
              <p class="card-subtitle">Real-time cyber-physical state machine</p>
            </div>
            <a href="#/environment" class="btn btn-secondary btn-sm">
              <span>Inspect</span>
              ${getIcon('ChevronRight')}
            </a>
          </div>

          <div style="display: flex; flex-direction: column; gap: 12px;">
            <!-- Ventilation -->
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #FAFBF8; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <div style="display: flex; align-items: center; gap: 10px;">
                ${getIcon('Wind')}
                <span style="font-weight: 600; font-size: 0.9rem;">Ventilation</span>
              </div>
              <span class="status-badge ${state.ventilationState === 'Open' ? 'active-green' : 'inactive-gray'}">
                ${state.ventilationState === 'Open' ? 'OPEN (Cooling)' : 'CLOSED (Retaining)'}
              </span>
            </div>

            <!-- Rain -->
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #FAFBF8; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <div style="display: flex; align-items: center; gap: 10px;">
                ${getIcon('CloudRain')}
                <span style="font-weight: 600; font-size: 0.9rem;">Rain Detection</span>
              </div>
              <span class="status-badge ${state.rainState ? 'active-green' : 'optimal'}">
                ${state.rainState ? 'DETECTED (Harvesting)' : 'CLEAR'}
              </span>
            </div>

            <!-- Irrigation -->
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #FAFBF8; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <div style="display: flex; align-items: center; gap: 10px;">
                ${getIcon('Droplets')}
                <span style="font-weight: 600; font-size: 0.9rem;">Irrigation Drip Line</span>
              </div>
              <span class="status-badge ${state.irrigationActive ? 'active-green' : 'inactive-gray'}">
                ${state.irrigationActive ? 'ACTIVE (Pumping)' : 'INACTIVE (Standby)'}
              </span>
            </div>

            <!-- Water Source -->
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: #FAFBF8; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
              <div style="display: flex; align-items: center; gap: 10px;">
                ${getIcon('CheckCircle')}
                <span style="font-weight: 600; font-size: 0.9rem;">Water Source</span>
              </div>
              <span class="status-badge optimal">
                ${waterSourceLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Latest Decision Plain-Language Callout (PRD Page 6) -->
      <section style="margin-bottom: 28px;">
        <div class="decision-callout-card">
          <div class="decision-top-meta">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="status-badge info">${state.lastDecision.category} Event</span>
              <span style="font-size: 0.8rem; color: var(--color-text-muted); font-family: var(--font-mono);">
                ${state.lastDecision.timestamp}
              </span>
            </div>
            <a href="#/decisions" class="btn btn-primary btn-sm">
              <span>View Decision Center</span>
              ${getIcon('ChevronRight')}
            </a>
          </div>

          <div class="decision-quote-text">
            “${state.lastDecision.summary}”
          </div>

          <div class="decision-meta-pill-group">
            <div class="decision-meta-item">
              <span>Action:</span>
              <strong>${state.lastDecision.action}</strong>
            </div>
            <div class="decision-meta-item">
              <span>Source:</span>
              <strong>${state.lastDecision.source}</strong>
            </div>
            <div class="decision-meta-item">
              <span>Agronomic Reason:</span>
              <span>${state.lastDecision.reason}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Quick Navigation Grid (PRD Page 6) -->
      <section>
        <div style="margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between;">
          <h3 style="font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-dark-forest);">
            Quick Operations
          </h3>
          <span style="font-size: 0.8rem; color: var(--color-text-muted);">Navigate directly to dedicated modules</span>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;">
          <a href="#/crop-intelligence" class="card-panel" style="text-decoration: none; padding: 18px; display: flex; align-items: center; gap: 14px; cursor: pointer;">
            <div class="kpi-icon-wrap">${getIcon('Sprout')}</div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest);">Crop Intelligence</div>
              <div style="font-size: 0.78rem; color: var(--color-text-muted);">Target envelopes & agronomy</div>
            </div>
          </a>

          <a href="#/environment" class="card-panel" style="text-decoration: none; padding: 18px; display: flex; align-items: center; gap: 14px; cursor: pointer;">
            <div class="kpi-icon-wrap">${getIcon('Thermometer')}</div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest);">Live Environment</div>
              <div style="font-size: 0.78rem; color: var(--color-text-muted);">Gauges & actuator triggers</div>
            </div>
          </a>

          <a href="#/water" class="card-panel" style="text-decoration: none; padding: 18px; display: flex; align-items: center; gap: 14px; cursor: pointer;">
            <div class="kpi-icon-wrap">${getIcon('Droplets')}</div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest);">Water Management</div>
              <div style="font-size: 0.78rem; color: var(--color-text-muted);">Tank level & dual-source mix</div>
            </div>
          </a>

          <a href="#/analytics" class="card-panel" style="text-decoration: none; padding: 18px; display: flex; align-items: center; gap: 14px; cursor: pointer;">
            <div class="kpi-icon-wrap">${getIcon('LineChart')}</div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest);">Trends & Analytics</div>
              <div style="font-size: 0.78rem; color: var(--color-text-muted);">Historical time-series charts</div>
            </div>
          </a>
        </div>
      </section>
    </div>
  `;
}
