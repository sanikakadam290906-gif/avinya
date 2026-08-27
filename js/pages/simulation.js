// Page 8 — Simulation Lab & Judge Demonstration (PRD Page 15-17)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';
import { CROPS } from '../data/crops.js';

export function renderSimulationPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();
  const autoRunActive = state.autoRun;
  const liveExp = state.liveExplanation;

  return `
    <div class="page-container">
      <!-- Top Demo Banner & Primary Clock Controls (PRD Page 16) -->
      <section class="card-panel" style="background: linear-gradient(135deg, #FAFBF8 0%, #EFF6EA 100%); border-left: 5px solid var(--color-forest); margin-bottom: 24px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="status-badge optimal">Judge & Evaluator Interactive Sandbox</span>
            </div>
            <h2 style="font-family: var(--font-serif); font-size: 1.4rem; font-weight: 700; color: var(--color-dark-forest); margin-top: 4px;">
              Simulation & Actuation Control Center
            </h2>
            <p style="font-size: 0.85rem; color: var(--color-text-muted); max-width: 680px;">
              Directly manipulate virtual sensor telemetry, advance time, or launch pre-configured stress scenarios to verify autonomous decisions.
            </p>
          </div>

          <!-- Time Progression Controls -->
          <div style="display: flex; align-items: center; gap: 12px;">
            <button id="sim-autorun-btn" class="btn ${autoRunActive ? 'btn-danger' : 'btn-primary'} btn-lg" style="gap: 10px;">
              ${getIcon(autoRunActive ? 'Pause' : 'Play')}
              <span>${autoRunActive ? 'Pause Auto-Run' : 'Start Auto-Run'}</span>
            </button>

            <button id="sim-step-hour-btn" class="btn btn-secondary btn-lg">
              ${getIcon('Clock')}
              <span>+1 Hour</span>
            </button>

            <button id="sim-toggle-rain-btn" class="btn ${state.rainState ? 'btn-primary' : 'btn-secondary'} btn-lg" style="${state.rainState ? 'background: #0284C7; border-color: #0284C7;' : ''}">
              ${getIcon('CloudRain')}
              <span>${state.rainState ? 'Stop Rain' : 'Trigger Rain'}</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Live Causality Explanation Callout (PRD Page 17) -->
      <section style="margin-bottom: 28px;">
        <div class="decision-callout-card" style="box-shadow: var(--shadow-md); border-width: 2px;">
          <div class="decision-top-meta">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="live-indicator-dot" style="background-color: var(--color-forest);"></span>
              <span style="font-family: var(--font-serif); font-size: 1.15rem; font-weight: 700; color: var(--color-dark-forest);">
                Live System Explanation Box
              </span>
            </div>
            <span class="status-badge optimal">Real-Time Causality</span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 14px;">
            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: #92400E; margin-bottom: 4px;">
                1. What Happened? (Trigger)
              </div>
              <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-dark-forest);">
                ${liveExp.trigger}
              </div>
            </div>

            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--color-forest); margin-bottom: 4px;">
                2. What Did System Decide? (Action)
              </div>
              <div style="font-weight: 600; font-size: 0.95rem; color: var(--color-dark-forest);">
                ${liveExp.decision}
              </div>
            </div>

            <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 14px;">
              <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: #1E40AF; margin-bottom: 4px;">
                3. Agronomic Justification (Why?)
              </div>
              <div style="font-size: 0.88rem; color: var(--color-text);">
                ${liveExp.why}
              </div>
            </div>
          </div>

          <div style="margin-top: 14px; padding: 10px 14px; background: rgba(255,255,255,0.7); border-radius: var(--radius-sm); font-size: 0.82rem; color: var(--color-forest); font-family: var(--font-mono);">
            Impact: <strong>${liveExp.impact}</strong>
          </div>
        </div>
      </section>

      <!-- 4 Predefined Demonstration Scenarios (PRD Page 16-17) -->
      <section style="margin-bottom: 28px;">
        <div style="margin-bottom: 14px;">
          <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
            Demonstration Scenarios (1-Click Evaluation)
          </h2>
          <p style="font-size: 0.82rem; color: var(--color-text-muted);">
            Test edge cases in real-time and observe the immediate state machine reactions
          </p>
        </div>

        <div class="scenario-grid">
          <!-- Scenario 1: Heat Stress -->
          <div class="scenario-card" data-scenario="heat_stress">
            <div class="scenario-card-header">
              <span class="status-badge critical">Scenario 1</span>
              <span style="font-size: 1.4rem;">🔥</span>
            </div>
            <div class="scenario-card-title">Heat Stress Anomaly</div>
            <p class="scenario-card-desc">Simulate sudden solar spike to 33.5°C above crop tolerance envelope.</p>
            <div class="scenario-card-expected">
              <strong>Expected System Response:</strong> Motorized roof/side vents automatically open to initiate convective cooling.
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top: auto;">Launch Heat Stress Demo</button>
          </div>

          <!-- Scenario 2: Low Soil Moisture -->
          <div class="scenario-card" data-scenario="low_moisture">
            <div class="scenario-card-header">
              <span class="status-badge warning">Scenario 2</span>
              <span style="font-size: 1.4rem;">💧</span>
            </div>
            <div class="scenario-card-title">Low Soil Moisture (Drought)</div>
            <p class="scenario-card-desc">Force soil substrate moisture to fall to 42% (below 50% threshold).</p>
            <div class="scenario-card-expected">
              <strong>Expected System Response:</strong> System calculates 14 L deficit and triggers precision drip irrigation using harvested tank water.
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top: auto;">Launch Moisture Deficit Demo</button>
          </div>

          <!-- Scenario 3: Rainfall Event -->
          <div class="scenario-card" data-scenario="rainfall">
            <div class="scenario-card-header">
              <span class="status-badge info">Scenario 3</span>
              <span style="font-size: 1.4rem;">🌧️</span>
            </div>
            <div class="scenario-card-title">Atmospheric Rainfall Inflow</div>
            <p class="scenario-card-desc">Trigger outdoor optical rain sensor detecting active precipitation.</p>
            <div class="scenario-card-expected">
              <strong>Expected System Response:</strong> Vents snap closed immediately; +45 L diverted into buffer tank; irrigation suppressed.
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top: auto;">Launch Rainfall Event Demo</button>
          </div>

          <!-- Scenario 4: Depleted Tank to Municipal -->
          <div class="scenario-card" data-scenario="low_tank">
            <div class="scenario-card-header">
              <span class="status-badge optimal">Scenario 4</span>
              <span style="font-size: 1.4rem;">🚰</span>
            </div>
            <div class="scenario-card-title">Depleted Tank Priority Switch</div>
            <p class="scenario-card-desc">Lower rainwater tank to 4 L and trigger irrigation pulse.</p>
            <div class="scenario-card-expected">
              <strong>Expected System Response:</strong> Controller drains remaining 4 L rainwater, then seamlessly switches secondary solenoid to draw 12 L municipal water.
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top: auto;">Launch Dual-Source Switch Demo</button>
          </div>
        </div>
      </section>

      <!-- Live Environmental Sliders / Manual Overrides (PRD Page 16) -->
      <section class="card-panel">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Settings')}
              <span>Manual Telemetry Sliders (Custom Parameter Overrides)</span>
            </h2>
            <p class="card-subtitle">Manually slide any environmental value to test boundaries</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
          <!-- Temp Slider -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;">
              <span>Air Temperature</span>
              <span style="font-family: var(--font-mono); font-weight: 700; color: var(--color-forest);" id="slider-temp-val">${state.temperature} °C</span>
            </div>
            <input type="range" min="10" max="45" step="0.5" value="${state.temperature}" id="slider-temp" style="width: 100%; accent-color: var(--color-forest);">
            <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--color-text-muted); margin-top: 4px;">
              <span>10°C</span>
              <span>Target: ${stage.idealTemp.min}–${stage.idealTemp.max}°C</span>
              <span>45°C</span>
            </div>
          </div>

          <!-- Humidity Slider -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;">
              <span>Relative Humidity</span>
              <span style="font-family: var(--font-mono); font-weight: 700; color: var(--color-forest);" id="slider-hum-val">${state.humidity} %</span>
            </div>
            <input type="range" min="20" max="100" step="1" value="${state.humidity}" id="slider-hum" style="width: 100%; accent-color: var(--color-forest);">
            <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--color-text-muted); margin-top: 4px;">
              <span>20%</span>
              <span>Target: ${stage.idealHumidity.min}–${stage.idealHumidity.max}%</span>
              <span>100%</span>
            </div>
          </div>

          <!-- Soil Moisture Slider -->
          <div>
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;">
              <span>Substrate Soil Moisture</span>
              <span style="font-family: var(--font-mono); font-weight: 700; color: var(--color-forest);" id="slider-moist-val">${state.soilMoisture} %</span>
            </div>
            <input type="range" min="10" max="90" step="1" value="${state.soilMoisture}" id="slider-moist" style="width: 100%; accent-color: var(--color-forest);">
            <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--color-text-muted); margin-top: 4px;">
              <span>10%</span>
              <span>Target: ${stage.idealMoisture.min}–${stage.idealMoisture.max}%</span>
              <span>90%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function attachSimulationEvents() {
  const autoRunBtn = document.getElementById('sim-autorun-btn');
  if (autoRunBtn) {
    autoRunBtn.addEventListener('click', () => {
      polyState.toggleAutoRun();
    });
  }

  const stepHourBtn = document.getElementById('sim-step-hour-btn');
  if (stepHourBtn) {
    stepHourBtn.addEventListener('click', () => {
      polyState.stepHour();
    });
  }

  const toggleRainBtn = document.getElementById('sim-toggle-rain-btn');
  if (toggleRainBtn) {
    toggleRainBtn.addEventListener('click', () => {
      polyState.toggleRain();
    });
  }

  // Scenarios
  const scenarioCards = document.querySelectorAll('.scenario-card');
  scenarioCards.forEach(card => {
    card.addEventListener('click', () => {
      const scen = card.getAttribute('data-scenario');
      if (scen) {
        polyState.runScenario(scen);
      }
    });
  });

  // Sliders
  const tempSlider = document.getElementById('slider-temp');
  if (tempSlider) {
    tempSlider.addEventListener('input', (e) => {
      document.getElementById('slider-temp-val').innerText = `${e.target.value} °C`;
      polyState.setManualParam('temperature', e.target.value);
    });
  }

  const humSlider = document.getElementById('slider-hum');
  if (humSlider) {
    humSlider.addEventListener('input', (e) => {
      document.getElementById('slider-hum-val').innerText = `${e.target.value} %`;
      polyState.setManualParam('humidity', e.target.value);
    });
  }

  const moistSlider = document.getElementById('slider-moist');
  if (moistSlider) {
    moistSlider.addEventListener('input', (e) => {
      document.getElementById('slider-moist-val').innerText = `${e.target.value} %`;
      polyState.setManualParam('soilMoisture', e.target.value);
    });
  }
}
