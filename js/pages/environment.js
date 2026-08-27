// Page 3 — Live Environment (PRD Page 8-10)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';

export function renderEnvironmentPage() {
  const state = polyState.getState();
  const { crop, stage } = polyState.getCropConfig();

  // Helper for gauge percentage calculation
  const tempPct = Math.min(100, Math.max(0, ((state.temperature - 10) / 35) * 100));
  const humPct = state.humidity;
  const moistPct = state.soilMoisture;

  const isTempOptimal = state.temperature >= stage.idealTemp.min && state.temperature <= stage.idealTemp.max;
  const isHumOptimal = state.humidity >= stage.idealHumidity.min && state.humidity <= stage.idealHumidity.max;
  const isMoistOptimal = state.soilMoisture >= stage.idealMoisture.min && state.soilMoisture <= stage.idealMoisture.max;

  return `
    <div class="page-container">
      <!-- Section 1: Main Environmental Parameter Instrument Strips (PRD Page 9) -->
      <section style="margin-bottom: 28px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
          <div>
            <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
              Real-Time Environmental Instrument Strips
            </h2>
            <p style="font-size: 0.82rem; color: var(--color-text-muted);">Calibrated against ${crop.name} (${stage.name} Stage) target tolerances</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          <!-- Temperature Large Card -->
          <div class="card-panel" style="padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div class="kpi-icon-wrap" style="width: 42px; height: 42px;">
                  ${getIcon('Thermometer')}
                </div>
                <div>
                  <h3 style="font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-dark-forest);">Air Temperature</h3>
                  <span style="font-size: 0.78rem; color: var(--color-text-muted);">Ambient Canopy Sensor</span>
                </div>
              </div>
              <span class="status-badge ${isTempOptimal ? 'optimal' : (state.temperature > stage.idealTemp.max ? 'warning' : 'critical')}">
                ${isTempOptimal ? 'Optimal' : (state.temperature > stage.idealTemp.max ? 'Above Target' : 'Below Target')}
              </span>
            </div>

            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 14px;">
              <span style="font-family: var(--font-mono); font-size: 2.6rem; font-weight: 700; color: var(--color-dark-forest);">${state.temperature}</span>
              <span style="font-family: var(--font-mono); font-size: 1.2rem; color: var(--color-text-muted);">°C</span>
            </div>

            <!-- Visual Detailed Gauge -->
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted); font-family: var(--font-mono); margin-bottom: 4px;">
                <span>10°C (Min)</span>
                <span style="color: var(--color-forest); font-weight: 700;">Ideal: ${stage.idealTemp.min}–${stage.idealTemp.max}°C</span>
                <span>45°C (Max)</span>
              </div>
              <div class="gauge-bar-container" style="height: 10px; background: #E2E8F0; position: relative;">
                <div class="gauge-bar-fill" style="width: ${tempPct}%; background: ${isTempOptimal ? '#22C55E' : (state.temperature > stage.idealTemp.max ? '#F59E0B' : '#3B82F6')};"></div>
              </div>
            </div>

            <div style="background-color: #FAFBF8; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); font-size: 0.82rem; color: var(--color-text-muted);">
              ${isTempOptimal ? `Temperature is inside safe envelope for ${crop.name}.` : `Ventilation actuator set to respond if temp stays > ${stage.idealTemp.max}°C.`}
            </div>
          </div>

          <!-- Relative Humidity Large Card -->
          <div class="card-panel" style="padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div class="kpi-icon-wrap" style="width: 42px; height: 42px;">
                  ${getIcon('Wind')}
                </div>
                <div>
                  <h3 style="font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-dark-forest);">Relative Humidity</h3>
                  <span style="font-size: 0.78rem; color: var(--color-text-muted);">Air Moisture Sensor</span>
                </div>
              </div>
              <span class="status-badge ${isHumOptimal ? 'optimal' : 'warning'}">
                ${isHumOptimal ? 'Optimal' : (state.humidity > stage.idealHumidity.max ? 'High RH' : 'Low RH')}
              </span>
            </div>

            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 14px;">
              <span style="font-family: var(--font-mono); font-size: 2.6rem; font-weight: 700; color: var(--color-dark-forest);">${state.humidity}</span>
              <span style="font-family: var(--font-mono); font-size: 1.2rem; color: var(--color-text-muted);">%</span>
            </div>

            <!-- Visual Detailed Gauge -->
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted); font-family: var(--font-mono); margin-bottom: 4px;">
                <span>0%</span>
                <span style="color: var(--color-forest); font-weight: 700;">Ideal: ${stage.idealHumidity.min}–${stage.idealHumidity.max}%</span>
                <span>100%</span>
              </div>
              <div class="gauge-bar-container" style="height: 10px; background: #E2E8F0; position: relative;">
                <div class="gauge-bar-fill" style="width: ${humPct}%; background: ${isHumOptimal ? '#22C55E' : '#F59E0B'};"></div>
              </div>
            </div>

            <div style="background-color: #FAFBF8; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); font-size: 0.82rem; color: var(--color-text-muted);">
              Current VPD: <strong>${state.vpd} kPa</strong> (Optimal: ${stage.vpdRange.min}–${stage.vpdRange.max} kPa).
            </div>
          </div>

          <!-- Soil Moisture Large Card -->
          <div class="card-panel" style="padding: 24px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div class="kpi-icon-wrap" style="width: 42px; height: 42px;">
                  ${getIcon('Droplets')}
                </div>
                <div>
                  <h3 style="font-family: var(--font-serif); font-size: 1.1rem; font-weight: 700; color: var(--color-dark-forest);">Soil Substrate</h3>
                  <span style="font-size: 0.78rem; color: var(--color-text-muted);">Rhizosphere VWC Sensor</span>
                </div>
              </div>
              <span class="status-badge ${isMoistOptimal ? 'optimal' : (state.soilMoisture < stage.idealMoisture.min ? 'warning' : 'optimal')}">
                ${isMoistOptimal ? 'Optimal' : 'Low Moisture'}
              </span>
            </div>

            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 14px;">
              <span style="font-family: var(--font-mono); font-size: 2.6rem; font-weight: 700; color: var(--color-dark-forest);">${state.soilMoisture}</span>
              <span style="font-family: var(--font-mono); font-size: 1.2rem; color: var(--color-text-muted);">%</span>
            </div>

            <!-- Visual Detailed Gauge -->
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--color-text-muted); font-family: var(--font-mono); margin-bottom: 4px;">
                <span>0% (Dry)</span>
                <span style="color: var(--color-forest); font-weight: 700;">Ideal: ${stage.idealMoisture.min}–${stage.idealMoisture.max}%</span>
                <span>100% (Saturated)</span>
              </div>
              <div class="gauge-bar-container" style="height: 10px; background: #E2E8F0; position: relative;">
                <div class="gauge-bar-fill" style="width: ${moistPct}%; background: ${isMoistOptimal ? '#22C55E' : (state.soilMoisture < stage.idealMoisture.min ? '#EF4444' : '#3B82F6')};"></div>
              </div>
            </div>

            <div style="background-color: #FAFBF8; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle); font-size: 0.82rem; color: var(--color-text-muted);">
              Drip threshold: ${stage.idealMoisture.min}%. Target refill: ${stage.idealMoisture.optimal}%.
            </div>
          </div>
        </div>
      </section>

      <!-- Section 2: Actuator & Weather Operational State (PRD Page 9) -->
      <section style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 28px;">
        
        <!-- Actuator State -->
        <div class="card-panel">
          <div class="card-header">
            <div>
              <h2 class="card-title">
                ${getIcon('Wind')}
                <span>Ventilation Actuator State</span>
              </h2>
              <p class="card-subtitle">Motorized roof rack-and-pinion & roll-up curtains</p>
            </div>
            <span class="status-badge ${state.ventilationState === 'Open' ? 'active-green' : 'inactive-gray'}">
              ${state.ventilationState === 'Open' ? 'OPEN' : 'CLOSED'}
            </span>
          </div>

          <div style="display: flex; align-items: center; gap: 20px; padding: 16px; background-color: var(--color-light-sage); border-radius: var(--radius-sm); border: 1px solid var(--color-soft-moss); margin-bottom: 16px;">
            <div style="width: 50px; height: 50px; border-radius: 50%; background: #FFFFFF; display: flex; align-items: center; justify-content: center; color: var(--color-forest); flex-shrink: 0; box-shadow: var(--shadow-sm);">
              ${getIcon('Wind')}
            </div>
            <div>
              <div style="font-weight: 700; font-size: 1rem; color: var(--color-dark-forest);">
                ${state.ventilationState === 'Open' ? 'Ventilation Shutters Deployed (100% Open)' : 'Ventilation Shutters Sealed (0% Open)'}
              </div>
              <div style="font-size: 0.82rem; color: var(--color-text-muted); margin-top: 2px;">
                ${state.ventilationState === 'Open' ? 'Actively exhausting buoyant warm air to protect plant canopy from heat stress.' : 'Sealed to maintain internal humidity and conserve carbon dioxide concentrations.'}
              </div>
            </div>
          </div>

          <div style="font-size: 0.8rem; color: var(--color-text-muted);">
            Automatic Rule: Opens when Temp > ${stage.idealTemp.max}°C (unless rain detected).
          </div>
        </div>

        <!-- Weather Status -->
        <div class="card-panel">
          <div class="card-header">
            <div>
              <h2 class="card-title">
                ${getIcon('CloudRain')}
                <span>Weather & Atmospheric Rain Sensor</span>
              </h2>
              <p class="card-subtitle">External optical hydrometeor detector & solar pyranometer</p>
            </div>
            <span class="status-badge ${state.rainState ? 'active-green' : 'optimal'}">
              ${state.rainState ? 'RAINING' : 'CLEAR SKY'}
            </span>
          </div>

          <div style="display: flex; align-items: center; gap: 20px; padding: 16px; background-color: ${state.rainState ? '#E0F2FE' : '#FAFBF8'}; border-radius: var(--radius-sm); border: 1px solid ${state.rainState ? '#BAE6FD' : 'var(--color-border-subtle)'}; margin-bottom: 16px;">
            <div style="width: 50px; height: 50px; border-radius: 50%; background: #FFFFFF; display: flex; align-items: center; justify-content: center; color: ${state.rainState ? '#0284C7' : '#D97706'}; flex-shrink: 0; box-shadow: var(--shadow-sm);">
              ${getIcon(state.rainState ? 'CloudRain' : 'Sun')}
            </div>
            <div>
              <div style="font-weight: 700; font-size: 1rem; color: var(--color-dark-forest);">
                ${state.rainState ? 'Precipitation Detected (+35 L/hr Harvest Flow)' : 'Clear Atmospheric Conditions (0.0 mm/hr)'}
              </div>
              <div style="font-size: 0.82rem; color: var(--color-text-muted); margin-top: 2px;">
                ${state.rainState ? 'Rooftop collection gutters diverting rainwater into 500 L storage tank.' : 'Normal daylight photoperiod operation in effect.'}
              </div>
            </div>
          </div>

          <div style="font-size: 0.8rem; color: var(--color-text-muted);">
            Automatic Rule: Rainfall automatically forces vents closed to prevent foliar damage.
          </div>
        </div>
      </section>

      <!-- Section 3: Automated Response Logic Plain-Language Explanations (PRD Page 9-10) -->
      <section class="card-panel">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Cpu')}
              <span>Automated Response Logic (Explainable Rules)</span>
            </h2>
            <p class="card-subtitle">What the system will autonomously execute when environmental values leave their acceptable range</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;">
          <!-- Rule 1 -->
          <div style="background-color: #FAFBF8; border: 1.5px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
              <span class="status-badge info">Rule 1: Thermal Safety</span>
            </div>
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px;">
              Temperature Too High → Ventilation Opens
            </div>
            <p style="font-size: 0.82rem; color: var(--color-text); line-height: 1.4;">
              If ambient air temperature breaches ${stage.idealTemp.max}°C and no rain is detected, motorized rack-and-pinion actuators automatically open roof and side vents to induce convective cooling.
            </p>
          </div>

          <!-- Rule 2 -->
          <div style="background-color: #FAFBF8; border: 1.5px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
              <span class="status-badge info">Rule 2: Rain Protection</span>
            </div>
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px;">
              Rain Detected → Vents Close & Harvesting Engages
            </div>
            <p style="font-size: 0.82rem; color: var(--color-text); line-height: 1.4;">
              Optical rain sensors instantly override thermal ventilation to snap all roof shutters closed, preventing leaf wetness and fungal infection, while routing runoff into the rainwater tank.
            </p>
          </div>

          <!-- Rule 3 -->
          <div style="background-color: #FAFBF8; border: 1.5px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
              <span class="status-badge info">Rule 3: Moisture Balance</span>
            </div>
            <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest); margin-bottom: 6px;">
              Moisture Too Low → Priority Irrigation Triggered
            </div>
            <p style="font-size: 0.82rem; color: var(--color-text); line-height: 1.4;">
              When soil moisture falls below ${stage.idealMoisture.min}%, a pulsed drip cycle is triggered, prioritizing free harvested rainwater before drawing from municipal backup.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}
