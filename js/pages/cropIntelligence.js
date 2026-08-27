// Page 2 — Crop Intelligence (PRD Page 6-8)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';
import { CROPS } from '../data/crops.js';

export function renderCropIntelligencePage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();

  // Helper to calculate delta and status badge
  function evaluateParam(current, min, max, optimal, unit) {
    if (current >= min && current <= max) {
      return {
        status: 'Optimal',
        badgeClass: 'optimal',
        deltaText: `${(current - optimal).toFixed(1)} ${unit} from target`
      };
    } else if (current > max) {
      return {
        status: 'Above Range',
        badgeClass: (current - max > 5) ? 'critical' : 'warning',
        deltaText: `+${(current - max).toFixed(1)} ${unit} excess`
      };
    } else {
      return {
        status: 'Below Range',
        badgeClass: (min - current > 5) ? 'critical' : 'warning',
        deltaText: `-${(min - current).toFixed(1)} ${unit} deficit`
      };
    }
  }

  const tempEval = evaluateParam(state.temperature, stage.idealTemp.min, stage.idealTemp.max, stage.idealTemp.optimal, '°C');
  const humEval = evaluateParam(state.humidity, stage.idealHumidity.min, stage.idealHumidity.max, stage.idealHumidity.optimal, '%');
  const moistEval = evaluateParam(state.soilMoisture, stage.idealMoisture.min, stage.idealMoisture.max, stage.idealMoisture.optimal, '%');

  // Crop Selector Cards
  const cropList = Object.values(CROPS);
  const cropSelectorHtml = cropList.map(c => {
    const isSelected = c.id === state.selectedCrop;
    return `
      <div class="crop-select-card card-panel ${isSelected ? 'active-crop-card' : ''}" data-crop-id="${c.id}" style="cursor: pointer; border-width: 2px; border-color: ${isSelected ? 'var(--color-forest)' : 'var(--color-border)'}; background-color: ${isSelected ? 'var(--color-light-sage)' : '#FFFFFF'}; padding: 18px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
          <span style="font-size: 2rem;">${c.icon}</span>
          ${isSelected ? `<span class="status-badge optimal">Active Profile</span>` : `<span style="font-size: 0.75rem; color: var(--color-text-muted);">Select</span>`}
        </div>
        <div style="font-family: var(--font-serif); font-size: 1.15rem; font-weight: 700; color: var(--color-dark-forest);">${c.name}</div>
        <div style="font-size: 0.78rem; color: var(--color-text-muted); font-style: italic; margin-bottom: 6px;">${c.botanicalName}</div>
        <p style="font-size: 0.8rem; color: var(--color-text); line-height: 1.35;">${c.description}</p>
      </div>
    `;
  }).join('');

  // Stage Selector Buttons
  const stageList = Object.keys(crop.stages);
  const stageSelectorHtml = stageList.map(stKey => {
    const isStageActive = stKey === state.growthStage;
    const stObj = crop.stages[stKey];
    return `
      <button class="btn ${isStageActive ? 'btn-primary' : 'btn-secondary'} stage-select-btn" data-stage-id="${stKey}" style="flex: 1; padding: 12px 14px; text-align: left; display: flex; flex-direction: column; gap: 4px;">
        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
          <span style="font-weight: 700; font-size: 0.95rem;">${stObj.name}</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; opacity: 0.85;">${stObj.durationDays} Days</span>
        </div>
        <span style="font-size: 0.75rem; opacity: 0.85;">Water: ${stObj.dailyWaterRequirement}</span>
      </button>
    `;
  }).join('');

  return `
    <div class="page-container">
      <!-- Top Section: Crop Selector -->
      <section style="margin-bottom: 28px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
          <div>
            <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
              1. Select Agricultural Crop Variety
            </h2>
            <p style="font-size: 0.82rem; color: var(--color-text-muted);">Calibrates botanical parameters, transpiration physics, and stress thresholds</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;" id="crop-selector-container">
          ${cropSelectorHtml}
        </div>
      </section>

      <!-- Stage Selector (PRD Page 7) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Clock')}
              <span>2. Phenological Growth Stage Selector</span>
            </h2>
            <p class="card-subtitle">Changing growth stage dynamically recalibrates ideal environmental envelopes</p>
          </div>
          <span class="status-badge info">Active Stage: ${stage.name}</span>
        </div>

        <div style="display: flex; gap: 12px; flex-wrap: wrap;" id="stage-selector-container">
          ${stageSelectorHtml}
        </div>
      </section>

      <!-- Dynamic Ideal Conditions Cards (PRD Page 7-8) -->
      <section style="margin-bottom: 28px;">
        <div style="margin-bottom: 14px;">
          <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
            3. Dynamic Ideal Microclimate Boundaries (${crop.name} • ${stage.name})
          </h2>
        </div>

        <div class="kpi-grid-4">
          <!-- Temp Band -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Thermometer')} Ideal Temperature</span>
              <span class="status-badge optimal">Target: ${stage.idealTemp.optimal}°C</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${stage.idealTemp.min}–${stage.idealTemp.max}</span>
              <span class="kpi-unit">°C</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Ventilation triggers automatically above ${stage.idealTemp.max}°C.
            </div>
          </div>

          <!-- Humidity Band -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Wind')} Ideal Humidity</span>
              <span class="status-badge optimal">Target: ${stage.idealHumidity.optimal}%</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${stage.idealHumidity.min}–${stage.idealHumidity.max}</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Target VPD envelope: ${stage.vpdRange.min}–${stage.vpdRange.max} kPa.
            </div>
          </div>

          <!-- Moisture Band -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Droplets')} Ideal Soil Moisture</span>
              <span class="status-badge optimal">Target: ${stage.idealMoisture.optimal}%</span>
            </div>
            <div class="kpi-value-row">
              <span class="kpi-value">${stage.idealMoisture.min}–${stage.idealMoisture.max}</span>
              <span class="kpi-unit">%</span>
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Precision drip triggers below ${stage.idealMoisture.min}%.
            </div>
          </div>

          <!-- Water & Light Specs -->
          <div class="kpi-card">
            <div class="kpi-top-row">
              <span class="kpi-label">${getIcon('Sun')} Light & Photoperiod</span>
              <span class="status-badge info">Active Stage</span>
            </div>
            <div style="font-family: var(--font-mono); font-size: 0.95rem; font-weight: 700; color: var(--color-dark-forest); margin-bottom: 6px;">
              ${stage.lightRequirement}
            </div>
            <div style="font-size: 0.8rem; color: var(--color-text-muted); margin-top: auto;">
              Daily Water envelope: <strong>${stage.dailyWaterRequirement}</strong>
            </div>
          </div>
        </div>
      </section>

      <!-- Current vs Ideal Comparison Matrix (PRD Page 8) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('LineChart')}
              <span>4. Live Sensor Readings vs Ideal Threshold Matrix</span>
            </h2>
            <p class="card-subtitle">Real-time discrepancy evaluation triggering automated actuator state machines</p>
          </div>
        </div>

        <div class="table-wrapper">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Environmental Parameter</th>
                <th>Live Sensor Value</th>
                <th>Calibrated Ideal Range</th>
                <th>Optimal Target</th>
                <th>Variance / Delta</th>
                <th>Evaluation Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
                    ${getIcon('Thermometer')}
                    <span>Ambient Air Temperature</span>
                  </div>
                </td>
                <td class="mono-cell">${state.temperature} °C</td>
                <td class="mono-cell">${stage.idealTemp.min} – ${stage.idealTemp.max} °C</td>
                <td class="mono-cell">${stage.idealTemp.optimal} °C</td>
                <td class="mono-cell" style="color: var(--color-forest);">${tempEval.deltaText}</td>
                <td><span class="status-badge ${tempEval.badgeClass}">${tempEval.status}</span></td>
              </tr>

              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
                    ${getIcon('Wind')}
                    <span>Relative Humidity</span>
                  </div>
                </td>
                <td class="mono-cell">${state.humidity} %</td>
                <td class="mono-cell">${stage.idealHumidity.min} – ${stage.idealHumidity.max} %</td>
                <td class="mono-cell">${stage.idealHumidity.optimal} %</td>
                <td class="mono-cell" style="color: var(--color-forest);">${humEval.deltaText}</td>
                <td><span class="status-badge ${humEval.badgeClass}">${humEval.status}</span></td>
              </tr>

              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
                    ${getIcon('Droplets')}
                    <span>Substrate Soil Moisture</span>
                  </div>
                </td>
                <td class="mono-cell">${state.soilMoisture} %</td>
                <td class="mono-cell">${stage.idealMoisture.min} – ${stage.idealMoisture.max} %</td>
                <td class="mono-cell">${stage.idealMoisture.optimal} %</td>
                <td class="mono-cell" style="color: var(--color-forest);">${moistEval.deltaText}</td>
                <td><span class="status-badge ${moistEval.badgeClass}">${moistEval.status}</span></td>
              </tr>

              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px; font-weight: 600;">
                    ${getIcon('Activity')}
                    <span>Vapor Pressure Deficit (VPD)</span>
                  </div>
                </td>
                <td class="mono-cell">${state.vpd} kPa</td>
                <td class="mono-cell">${stage.vpdRange.min} – ${stage.vpdRange.max} kPa</td>
                <td class="mono-cell">1.0 kPa</td>
                <td class="mono-cell" style="color: var(--color-forest);">Optimal transpirational pull</td>
                <td><span class="status-badge optimal">Optimal</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- In-Depth Agronomic Crop Knowledge (PRD Page 8) -->
      <section class="card-panel">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('BookOpen')}
              <span>5. Agronomic Intelligence & Stress Knowledge Base</span>
            </h2>
            <p class="card-subtitle">Comprehensive biological specifications for ${crop.name} (${crop.botanicalName})</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
          <div style="background-color: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
              ${getIcon('Sprout')}
              <span>Crop Agronomic Requirements</span>
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45;">${crop.knowledge.requirements}</p>
          </div>

          <div style="background-color: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
              ${getIcon('Clock')}
              <span>${stage.name} Stage Considerations</span>
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45;">${crop.knowledge.stageRequirements}</p>
          </div>

          <div style="background-color: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
              ${getIcon('Droplets')}
              <span>Precision Irrigation Strategy</span>
            </div>
            <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45;">${crop.knowledge.irrigationConsiderations}</p>
          </div>

          <div style="background-color: #FDF2F2; border: 1px solid #FECACA; border-radius: var(--radius-sm); padding: 18px;">
            <div style="font-weight: 700; font-size: 0.95rem; color: #991B1B; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
              ${getIcon('ShieldAlert')}
              <span>Anomalous Boundary Deviations</span>
            </div>
            <p style="font-size: 0.85rem; color: #7F1D1D; line-height: 1.45;">${crop.knowledge.stressResponses}</p>
          </div>
        </div>
      </section>
    </div>
  `;
}

// Attach event listeners for crop and stage selectors
export function attachCropIntelligenceEvents() {
  const cropCards = document.querySelectorAll('.crop-select-card');
  cropCards.forEach(card => {
    card.addEventListener('click', () => {
      const cropId = card.getAttribute('data-crop-id');
      if (cropId) {
        polyState.setCrop(cropId);
      }
    });
  });

  const stageBtns = document.querySelectorAll('.stage-select-btn');
  stageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const stageId = btn.getAttribute('data-stage-id');
      if (stageId) {
        polyState.setGrowthStage(stageId);
      }
    });
  });
}
