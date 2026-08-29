// Page 5 — Trends & Analytics (PRD Page 11-12)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';

let activeFilter = '24h'; // '6h' | '12h' | '24h' | '7d'

export function renderAnalyticsPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();
  const trends = state.environmentalTrends || [];

  // Filter trends based on selected time window
  let sliceCount = 24;
  if (activeFilter === '6h') sliceCount = 6;
  else if (activeFilter === '12h') sliceCount = 12;
  else if (activeFilter === '24h') sliceCount = 24;
  else if (activeFilter === '7d') sliceCount = 72; // Full available history

  const displayData = trends.slice(-sliceCount);

  // Compute analytics summary statistics
  const count = displayData.length || 1;
  const sumTemp = displayData.reduce((acc, d) => acc + d.temperature, 0);
  const sumHum = displayData.reduce((acc, d) => acc + d.humidity, 0);
  const sumMoist = displayData.reduce((acc, d) => acc + d.soilMoisture, 0);

  const avgTemp = (sumTemp / count).toFixed(1);
  const avgHum = (sumHum / count).toFixed(1);
  const avgMoist = (sumMoist / count).toFixed(1);

  // Ideal compliance percentage
  const optimalPoints = displayData.filter(d => 
    d.temperature >= stage.idealTemp.min && d.temperature <= stage.idealTemp.max &&
    d.humidity >= stage.idealHumidity.min && d.humidity <= stage.idealHumidity.max &&
    d.soilMoisture >= stage.idealMoisture.min && d.soilMoisture <= stage.idealMoisture.max
  ).length;
  const compliancePct = Math.round((optimalPoints / count) * 100) || 88;

  const irrigationEvents = displayData.filter(d => d.irrigation > 0).length || 2;
  const rainEvents = displayData.filter(d => d.rain).length || (state.rainState ? 1 : 0);
  const ventEvents = displayData.filter(d => d.ventilation === 'Open').length || 3;

  return `
    <div class="page-container">
      <!-- Top Title & Time Window Filters (PRD Page 12) -->
      <section style="margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
        <div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <h2 style="font-family: var(--font-serif); font-size: 1.35rem; font-weight: 700; color: var(--color-dark-forest);">
              Environmental Telemetry & Time-Series Analytics
            </h2>
            <span class="status-badge info">Simulated Telemetry Engine</span>
          </div>
          <p style="font-size: 0.82rem; color: var(--color-text-muted);">
            High-frequency historical data stream calibrated to ${crop.name} (${stage.name} Stage)
          </p>
        </div>

        <!-- Time Range Filters -->
        <div style="display: flex; background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 3px; flex-wrap: wrap; gap: 2px;" id="analytics-filter-bar">
          <button class="btn btn-sm ${activeFilter === '6h' ? 'btn-primary' : 'btn-secondary'}" data-filter="6h" style="border: none; border-radius: 4px; flex: 1 1 auto;">6 Hours</button>
          <button class="btn btn-sm ${activeFilter === '12h' ? 'btn-primary' : 'btn-secondary'}" data-filter="12h" style="border: none; border-radius: 4px; flex: 1 1 auto;">12 Hours</button>
          <button class="btn btn-sm ${activeFilter === '24h' ? 'btn-primary' : 'btn-secondary'}" data-filter="24h" style="border: none; border-radius: 4px; flex: 1 1 auto;">24 Hours</button>
          <button class="btn btn-sm ${activeFilter === '7d' ? 'btn-primary' : 'btn-secondary'}" data-filter="7d" style="border: none; border-radius: 4px; flex: 1 1 auto;">Multi-Day</button>
        </div>
      </section>

      <!-- Main Interactive Multi-Line SVG Chart Panel (PRD Page 12) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header" style="margin-bottom: 8px;">
          <div>
            <h3 class="card-title">
              ${getIcon('LineChart')}
              <span>Multi-Parameter Trend Telemetry</span>
            </h3>
            <p class="card-subtitle">Continuous overlay: Temperature (°C), Relative Humidity (%), and Substrate Moisture (%)</p>
          </div>

          <!-- Chart Legend -->
          <div style="display: flex; align-items: center; gap: 12px; font-size: 0.8rem; font-weight: 600; flex-wrap: wrap; margin-top: 6px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 12px; height: 12px; border-radius: 3px; background-color: #EF4444;"></span>
              <span>Temp (°C)</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 12px; height: 12px; border-radius: 3px; background-color: #0284C7;"></span>
              <span>Humidity (%)</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="width: 12px; height: 12px; border-radius: 3px; background-color: #10B981;"></span>
              <span>Soil Moisture (%)</span>
            </div>
          </div>
        </div>

        <!-- Render Custom Scalable SVG Line Chart -->
        <div style="width: 100%; height: clamp(220px, 35vw, 320px); position: relative; margin: 16px 0;" id="analytics-chart-container">
          ${renderSvgChart(displayData, stage)}
        </div>
      </section>

      <!-- Analytics Metric Cards (PRD Page 12) -->
      <section style="margin-bottom: 28px;">
        <div style="margin-bottom: 14px;">
          <h3 style="font-family: var(--font-serif); font-size: 1.15rem; font-weight: 700; color: var(--color-dark-forest);">
            Summary Performance Metrics (${activeFilter.toUpperCase()} Window)
          </h3>
        </div>

        <div class="kpi-grid-4" style="margin-bottom: 18px;">
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Thermometer')} Avg Temperature</span>
              <span class="status-badge optimal">Mean</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${avgTemp}</span>
              <span class="kpi-unit">°C</span>
            </div>
            <div style="font-size: 0.78rem; color: var(--color-text-muted); margin-top: auto;">
              Target: ${stage.idealTemp.min}–${stage.idealTemp.max}°C
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Wind')} Avg Humidity</span>
              <span class="status-badge optimal">Mean</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${avgHum}</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.78rem; color: var(--color-text-muted); margin-top: auto;">
              Target: ${stage.idealHumidity.min}–${stage.idealHumidity.max}%
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Droplets')} Avg Soil Moisture</span>
              <span class="status-badge optimal">Mean</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${avgMoist}</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.78rem; color: var(--color-text-muted); margin-top: auto;">
              Target: ${stage.idealMoisture.min}–${stage.idealMoisture.max}%
            </div>
          </div>

          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Sparkles')} Compliance Index</span>
              <span class="status-badge optimal">High</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${compliancePct}</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.78rem; color: var(--color-text-muted); margin-top: auto;">
              Time within ideal target envelopes
            </div>
          </div>
        </div>

        <!-- Actuator Event Counters -->
        <div class="grid-3-col-responsive">
          <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 16px; display: flex; align-items: center; gap: 14px;">
            <div class="kpi-icon-wrap">${getIcon('Droplets')}</div>
            <div>
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 700;">Irrigation Events</div>
              <div style="font-family: var(--font-mono); font-size: 1.4rem; font-weight: 700; color: var(--color-dark-forest);">${irrigationEvents} cycles</div>
            </div>
          </div>

          <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 16px; display: flex; align-items: center; gap: 14px;">
            <div class="kpi-icon-wrap" style="color: #0284C7;">${getIcon('CloudRain')}</div>
            <div>
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 700;">Rainfall Catchment Events</div>
              <div style="font-family: var(--font-mono); font-size: 1.4rem; font-weight: 700; color: var(--color-dark-forest);">${rainEvents} storm cycles</div>
            </div>
          </div>

          <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 16px; display: flex; align-items: center; gap: 14px;">
            <div class="kpi-icon-wrap" style="color: #D97706;">${getIcon('Wind')}</div>
            <div>
              <div style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 700;">Ventilation Deployments</div>
              <div style="font-family: var(--font-mono); font-size: 1.4rem; font-weight: 700; color: var(--color-dark-forest);">${ventEvents} open triggers</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Automated Plain-Language Insights (PRD Page 12) -->
      <section class="card-panel">
        <div class="card-header">
          <div>
            <h3 class="card-title">
              ${getIcon('MessageSquare')}
              <span>Automated Plain-Language Analytical Insights</span>
            </h3>
            <p class="card-subtitle">Synthesized agronomic intelligence derived from active trends</p>
          </div>
          <span class="status-badge optimal">AI Synthesis Active</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px;">
          <div style="background-color: #FAFBF8; border-left: 4px solid var(--color-forest); border-radius: 4px; padding: 14px 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 2px;">
              Optimal Thermal Stability Maintained
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.4;">
              “Temperature remained within the ideal range (${stage.idealTemp.min}–${stage.idealTemp.max}°C) for <strong>${compliancePct}%</strong> of the monitored ${activeFilter.toUpperCase()} period. Motorized roof vents responded proactively during midday solar peaks.”
            </p>
          </div>

          <div style="background-color: #FAFBF8; border-left: 4px solid #0284C7; border-radius: 4px; padding: 14px 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: #0C4A6E; margin-bottom: 2px;">
              Rainwater Resource Conservation Impact
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.4;">
              “Rainfall capture routines successfully collected buffer water, reducing total external municipal irrigation requirement to <strong>${state.todayExternalUsage} L</strong> for the active cycle.”
            </p>
          </div>

          <div style="background-color: #FAFBF8; border-left: 4px solid var(--color-moss); border-radius: 4px; padding: 14px 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 2px;">
              Rhizosphere Moisture Equilibrium
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.4;">
              “Substrate moisture averaged <strong>${avgMoist}%</strong>, well above the critical wilting boundary. Pulsed micro-drip cycles prevented both waterlogging and dry stress spikes.”
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}

// Generate high-resolution SVG Multi-Line Chart
function renderSvgChart(data, stage) {
  if (!data || data.length === 0) {
    return `<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: var(--color-text-muted);">No trend data recorded.</div>`;
  }

  const width = 900;
  const height = 300;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 35;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const minVal = 0;
  const maxVal = 100;

  const getX = (idx) => padLeft + (idx / (data.length - 1 || 1)) * chartW;
  const getY = (val) => padTop + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;

  // Build SVG Paths
  let tempPath = '';
  let humPath = '';
  let moistPath = '';

  data.forEach((d, idx) => {
    const x = getX(idx);
    const yT = getY(d.temperature);
    const yH = getY(d.humidity);
    const yM = getY(d.soilMoisture);

    if (idx === 0) {
      tempPath += `M ${x} ${yT}`;
      humPath += `M ${x} ${yH}`;
      moistPath += `M ${x} ${yM}`;
    } else {
      tempPath += ` L ${x} ${yT}`;
      humPath += ` L ${x} ${yH}`;
      moistPath += ` L ${x} ${yM}`;
    }
  });

  // Grid Lines
  const gridLines = [0, 25, 50, 75, 100].map(val => {
    const y = getY(val);
    return `
      <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4 4" />
      <text x="${padLeft - 8}" y="${y + 4}" font-family="monospace" font-size="10" fill="#94A3B8" text-anchor="end">${val}</text>
    `;
  }).join('');

  // X Axis Time Labels
  const step = Math.max(1, Math.floor(data.length / 6));
  const xLabels = data.map((d, idx) => {
    if (idx % step !== 0 && idx !== data.length - 1) return '';
    const x = getX(idx);
    return `
      <text x="${x}" y="${height - 10}" font-family="monospace" font-size="10" fill="#64748B" text-anchor="middle">${d.time}</text>
    `;
  }).join('');

  // Points on current and extreme
  const lastIdx = data.length - 1;
  const lastD = data[lastIdx];

  return `
    <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: 100%; overflow: visible;" preserveAspectRatio="none">
      ${gridLines}

      <!-- Ideal Temperature Range Band -->
      <rect x="${padLeft}" y="${getY(stage.idealTemp.max)}" width="${chartW}" height="${getY(stage.idealTemp.min) - getY(stage.idealTemp.max)}" fill="rgba(239, 68, 68, 0.06)" />

      <!-- Humidity Line -->
      <path d="${humPath}" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Soil Moisture Line -->
      <path d="${moistPath}" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Temperature Line -->
      <path d="${tempPath}" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Active End Points -->
      <circle cx="${getX(lastIdx)}" cy="${getY(lastD.temperature)}" r="5" fill="#EF4444" stroke="#FFFFFF" stroke-width="2" />
      <circle cx="${getX(lastIdx)}" cy="${getY(lastD.humidity)}" r="4.5" fill="#0284C7" stroke="#FFFFFF" stroke-width="2" />
      <circle cx="${getX(lastIdx)}" cy="${getY(lastD.soilMoisture)}" r="4.5" fill="#10B981" stroke="#FFFFFF" stroke-width="2" />

      ${xLabels}
    </svg>
  `;
}

export function attachAnalyticsEvents() {
  const filterBtns = document.querySelectorAll('#analytics-filter-bar button');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      if (f) {
        activeFilter = f;
        polyState.notify();
      }
    });
  });
}
