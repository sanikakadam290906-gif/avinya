// Page 10 — Settings & System Configuration (PRD Page 19)
import { getIcon } from '../components/icons.js';
import { polyState } from '../state.js';
import { showConfirmationModal } from '../components/modal.js';
import { CROPS } from '../data/crops.js';

export function renderSettingsPage() {
  const state = polyState.getState();

  return `
    <div class="page-container">
      <!-- Section 1: Crop Configuration (PRD Page 19) -->
      <section class="card-panel" style="margin-bottom: 24px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Sprout')}
              <span>Crop & Growth Stage Defaults</span>
            </h2>
            <p class="card-subtitle">Set active botanical profile and default phenology setpoints</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Active Crop Profile
            </label>
            <select id="settings-crop-select" style="width: 100%; padding: 10px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--color-border); font-family: var(--font-sans); font-size: 0.9rem; background: #FFFFFF;">
              ${Object.values(CROPS).map(c => `
                <option value="${c.id}" ${c.id === state.selectedCrop ? 'selected' : ''}>${c.icon} ${c.name} (${c.botanicalName})</option>
              `).join('')}
            </select>
          </div>

          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Default Growth Stage
            </label>
            <select id="settings-stage-select" style="width: 100%; padding: 10px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--color-border); font-family: var(--font-sans); font-size: 0.9rem; background: #FFFFFF;">
              ${['Seedling', 'Vegetative', 'Flowering', 'Fruiting'].map(st => `
                <option value="${st}" ${st === state.growthStage ? 'selected' : ''}>${st} Stage</option>
              `).join('')}
            </select>
          </div>
        </div>
      </section>

      <!-- Section 2: Simulation Execution Settings (PRD Page 19) -->
      <section class="card-panel" style="margin-bottom: 24px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Play')}
              <span>Simulation Engine Parameters</span>
            </h2>
            <p class="card-subtitle">Adjust virtual clock progression rate and physics model parameters</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Auto-Run Progression Speed
            </label>
            <select id="settings-speed-select" style="width: 100%; padding: 10px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--color-border); font-family: var(--font-sans); font-size: 0.9rem; background: #FFFFFF;">
              <option value="1000" ${state.autoRunSpeed === 1000 ? 'selected' : ''}>Fast (1 second = 1 hour)</option>
              <option value="2000" ${state.autoRunSpeed === 2000 ? 'selected' : ''}>Standard (2 seconds = 1 hour)</option>
              <option value="4000" ${state.autoRunSpeed === 4000 ? 'selected' : ''}>Relaxed (4 seconds = 1 hour)</option>
            </select>
          </div>

          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Continuous Auto-Run State
            </label>
            <div style="display: flex; align-items: center; gap: 12px; padding: 8px 0;">
              <button id="settings-toggle-autorun" class="btn ${state.autoRun ? 'btn-danger' : 'btn-primary'} btn-sm">
                ${getIcon(state.autoRun ? 'Pause' : 'Play')}
                <span>${state.autoRun ? 'Pause Simulation Clock' : 'Engage Simulation Clock'}</span>
              </button>
              <span style="font-size: 0.8rem; color: var(--color-text-muted);">
                ${state.autoRun ? 'Clock active in background' : 'Clock paused'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 3: Notifications & Incident Sensitivity (PRD Page 19) -->
      <section class="card-panel" style="margin-bottom: 24px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('AlertTriangle')}
              <span>Notifications & Alert Sensitivity</span>
            </h2>
            <p class="card-subtitle">Configure automated fault triggers and operator alert dispatch</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Incident Alert Generation
            </label>
            <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
              <input type="checkbox" id="settings-enable-alerts" ${state.enableAlerts ? 'checked' : ''} style="width: 18px; height: 18px; accent-color: var(--color-forest);">
              <label for="settings-enable-alerts" style="font-size: 0.88rem; font-weight: 600; cursor: pointer;">
                Enable real-time anomaly detection & alert banners
              </label>
            </div>
          </div>

          <div>
            <label style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-forest); display: block; margin-bottom: 6px;">
              Alert Threshold Sensitivity
            </label>
            <select id="settings-sensitivity-select" style="width: 100%; padding: 10px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--color-border); font-family: var(--font-sans); font-size: 0.9rem; background: #FFFFFF;">
              <option value="Strict" ${state.alertSensitivity === 'Strict' ? 'selected' : ''}>Strict (Alert immediately on ±2°C deviation)</option>
              <option value="Moderate" ${state.alertSensitivity === 'Moderate' ? 'selected' : ''}>Moderate (Alert on ±4°C deviation)</option>
              <option value="Relaxed" ${state.alertSensitivity === 'Relaxed' ? 'selected' : ''}>Relaxed (Critical bounds only)</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Section 4: System Destructive & Reset Actions (PRD Page 19) -->
      <section class="card-panel" style="border-color: #FECACA; background-color: #FEF2F2;">
        <div class="card-header">
          <div>
            <h2 class="card-title" style="color: #991B1B;">
              ${getIcon('ShieldAlert')}
              <span>System Maintenance & State Operations</span>
            </h2>
            <p class="card-subtitle" style="color: #7F1D1D;">Destructive calibration actions require modal confirmation</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;">
          <button id="btn-reset-simulation" class="btn btn-danger btn-sm" style="background: #FFFFFF;">
            ${getIcon('RotateCcw')}
            <span>Reset Simulation (Day 1)</span>
          </button>

          <button id="btn-clear-decisions" class="btn btn-danger btn-sm" style="background: #FFFFFF;">
            ${getIcon('Trash2')}
            <span>Clear Decision Logs</span>
          </button>

          <button id="btn-reset-tank" class="btn btn-secondary btn-sm">
            ${getIcon('Droplets')}
            <span>Refill Water Tank (180 L)</span>
          </button>

          <button id="btn-restore-defaults" class="btn btn-danger btn-sm" style="background: #FFFFFF;">
            ${getIcon('Settings')}
            <span>Restore Defaults</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

export function attachSettingsEvents() {
  const cropSelect = document.getElementById('settings-crop-select');
  if (cropSelect) {
    cropSelect.addEventListener('change', (e) => {
      polyState.setCrop(e.target.value);
    });
  }

  const stageSelect = document.getElementById('settings-stage-select');
  if (stageSelect) {
    stageSelect.addEventListener('change', (e) => {
      polyState.setGrowthStage(e.target.value);
    });
  }

  const speedSelect = document.getElementById('settings-speed-select');
  if (speedSelect) {
    speedSelect.addEventListener('change', (e) => {
      polyState.setAutoRunSpeed(e.target.value);
    });
  }

  const toggleAutoBtn = document.getElementById('settings-toggle-autorun');
  if (toggleAutoBtn) {
    toggleAutoBtn.addEventListener('click', () => {
      polyState.toggleAutoRun();
    });
  }

  const alertsCheck = document.getElementById('settings-enable-alerts');
  if (alertsCheck) {
    alertsCheck.addEventListener('change', (e) => {
      polyState.setEnableAlerts(e.target.checked);
    });
  }

  const sensSelect = document.getElementById('settings-sensitivity-select');
  if (sensSelect) {
    sensSelect.addEventListener('change', (e) => {
      polyState.setAlertSensitivity(e.target.value);
    });
  }

  // Destructive Action Buttons with Confirmation Dialogs (PRD Page 19)
  const resetSimBtn = document.getElementById('btn-reset-simulation');
  if (resetSimBtn) {
    resetSimBtn.addEventListener('click', () => {
      showConfirmationModal({
        title: 'Reset Simulation to Day 1?',
        description: 'This will reset the simulation clock, wipe historical trend data, and reinitialize baseline environmental telemetry. Are you sure you want to proceed?',
        confirmText: 'Reset Simulation',
        onConfirm: () => {
          polyState.resetSimulation();
        }
      });
    });
  }

  const clearDecBtn = document.getElementById('btn-clear-decisions');
  if (clearDecBtn) {
    clearDecBtn.addEventListener('click', () => {
      showConfirmationModal({
        title: 'Clear Decision History?',
        description: 'This will erase all recorded trigger-action decision logs. Current environmental sensor telemetry will remain active.',
        confirmText: 'Clear Logs',
        onConfirm: () => {
          polyState.clearDecisionHistory();
        }
      });
    });
  }

  const resetTankBtn = document.getElementById('btn-reset-tank');
  if (resetTankBtn) {
    resetTankBtn.addEventListener('click', () => {
      showConfirmationModal({
        title: 'Calibrate Rainwater Buffer Tank?',
        description: 'Reset rainwater reservoir to 180 Liters baseline capacity and reset today’s water usage accumulators.',
        confirmText: 'Calibrate Tank',
        onConfirm: () => {
          polyState.resetWaterTank(180);
        }
      });
    });
  }

  const restoreDefBtn = document.getElementById('btn-restore-defaults');
  if (restoreDefBtn) {
    restoreDefBtn.addEventListener('click', () => {
      showConfirmationModal({
        title: 'Restore Factory Configuration?',
        description: 'All settings, crop setpoints, alert configurations, and simulation history will be completely restored to factory initial values.',
        confirmText: 'Restore Defaults',
        onConfirm: () => {
          polyState.resetSimulation();
        }
      });
    });
  }
}
