// Page 9 — Knowledge Base (PRD Page 17-19)
import { getIcon } from '../components/icons.js';
import { KNOWLEDGE_BASE } from '../data/knowledge.js';
import { CROPS } from '../data/crops.js';

let activeCropTab = 'Tomato';

export function renderKnowledgeBasePage() {
  const kb = KNOWLEDGE_BASE;
  const currentCrop = CROPS[activeCropTab] || CROPS.Tomato;

  // Render Pipeline Step Cards (PRD Page 18-19)
  const pipelineHtml = kb.decisionIntelligence.pipeline.map((step, idx) => {
    return `
      <div class="flow-step-card">
        <span class="flow-step-badge">${step.badge}</span>
        <div class="flow-step-title">${step.step}</div>
        <p class="flow-step-desc">${step.desc}</p>
      </div>
    `;
  }).join('');

  // Render Environmental Parameter Cards
  const paramsHtml = kb.environmentalParameters.parameters.map(param => {
    return `
      <div class="card-panel" style="padding: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
          <h4 style="font-family: var(--font-serif); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest);">${param.name}</h4>
          <span class="status-badge optimal">${param.idealBand}</span>
        </div>
        <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.4; margin-bottom: 12px;">${param.role}</p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.78rem; background: #FAFBF8; padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--color-border-subtle);">
          <div>
            <span style="font-weight: 700; color: #991B1B;">Risk on Breach:</span>
            <div style="color: #7F1D1D; margin-top: 2px;">${param.consequencesHigh}</div>
          </div>
          <div>
            <span style="font-weight: 700; color: var(--color-forest);">Automation Remedy:</span>
            <div style="color: var(--color-dark-forest); margin-top: 2px;">${param.actuatorRemedy}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-container">
      <!-- Section 1: Decision Pipeline Visual Architecture (PRD Page 18-19) -->
      <section class="card-panel" style="margin-bottom: 28px; background: linear-gradient(135deg, #FAFBF8 0%, #EFF6EA 100%); border-left: 5px solid var(--color-forest);">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Cpu')}
              <span>${kb.decisionIntelligence.title}</span>
            </h2>
            <p class="card-subtitle">${kb.decisionIntelligence.subtitle}</p>
          </div>
          <span class="status-badge optimal">End-to-End Cyber-Physical Loop</span>
        </div>

        <div class="knowledge-pipeline-flow">
          ${pipelineHtml}
        </div>
      </section>

      <!-- Section 2: Smart Polyhouse Basics (PRD Page 18) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('BookOpen')}
              <span>${kb.basics.title}</span>
            </h2>
            <p class="card-subtitle">${kb.basics.subtitle}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          ${kb.basics.sections.map(sec => `
            <div style="background: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px; display: flex; flex-direction: column;">
              <h3 style="font-family: var(--font-serif); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest); margin-bottom: 8px;">
                ${sec.heading}
              </h3>
              <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45; margin-bottom: 14px;">
                ${sec.content}
              </p>
              <div style="margin-top: auto; padding-top: 10px; border-top: 1px solid var(--color-border-subtle);">
                <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--color-forest);">Key Value:</span>
                <ul style="font-size: 0.78rem; color: var(--color-text-muted); margin-left: 16px; margin-top: 4px;">
                  ${sec.takeaways.map(t => `<li>${t}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Section 3: Crop Agronomy Reference Guide (PRD Page 18) -->
      <section class="card-panel" style="margin-bottom: 28px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Sprout')}
              <span>Crop Agronomy Reference Library</span>
            </h2>
            <p class="card-subtitle">In-depth biological profiles for greenhouse cultivation</p>
          </div>

          <!-- Crop Tab Switcher -->
          <div style="display: flex; gap: 8px;" id="kb-crop-tabs">
            ${Object.values(CROPS).map(c => `
              <button class="btn btn-sm ${c.id === activeCropTab ? 'btn-primary' : 'btn-secondary'} kb-crop-btn" data-crop="${c.id}">
                <span>${c.icon} ${c.name}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1.2fr 2fr; gap: 20px;">
          <div style="background: var(--color-light-sage); border: 1px solid var(--color-soft-moss); border-radius: var(--radius-sm); padding: 20px;">
            <div style="font-size: 2.5rem; line-height: 1; margin-bottom: 8px;">${currentCrop.icon}</div>
            <h3 style="font-family: var(--font-serif); font-size: 1.3rem; font-weight: 700; color: var(--color-dark-forest);">${currentCrop.name}</h3>
            <div style="font-size: 0.82rem; font-style: italic; color: var(--color-forest); margin-bottom: 10px;">${currentCrop.botanicalName} (${currentCrop.category})</div>
            <p style="font-size: 0.88rem; color: var(--color-text); line-height: 1.45; margin-bottom: 14px;">${currentCrop.description}</p>
            <div style="font-size: 0.8rem; color: var(--color-text-muted);">
              <strong>General Management:</strong> ${currentCrop.knowledge.requirements}
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            ${Object.entries(currentCrop.stages).map(([k, s]) => `
              <div style="background: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <span style="font-weight: 700; font-size: 0.95rem; color: var(--color-dark-forest);">${s.name} Stage</span>
                  <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--color-forest); font-weight: 700;">${s.durationDays} Days</span>
                </div>
                <div style="font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: 6px;">
                  Temp: ${s.idealTemp.min}–${s.idealTemp.max}°C | RH: ${s.idealHumidity.min}–${s.idealHumidity.max}%
                </div>
                <div style="font-size: 0.78rem; color: var(--color-text); line-height: 1.35;">
                  <strong>Vulnerability:</strong> ${s.vulnerability}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Section 4: Environmental Parameters Guide (PRD Page 18) -->
      <section style="margin-bottom: 28px;">
        <div style="margin-bottom: 14px;">
          <h2 style="font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-forest);">
            ${kb.environmentalParameters.title}
          </h2>
          <p style="font-size: 0.82rem; color: var(--color-text-muted);">${kb.environmentalParameters.subtitle}</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px;">
          ${paramsHtml}
        </div>
      </section>

      <!-- Section 5: Water Management & Rainwater Economics (PRD Page 18) -->
      <section class="card-panel">
        <div class="card-header">
          <div>
            <h2 class="card-title">
              ${getIcon('Droplets')}
              <span>${kb.waterManagement.title}</span>
            </h2>
            <p class="card-subtitle">${kb.waterManagement.subtitle}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;">
          ${kb.waterManagement.sections.map(sec => `
            <div style="background: #FAFBF8; border: 1px solid var(--color-border-subtle); border-radius: var(--radius-sm); padding: 18px;">
              <h3 style="font-family: var(--font-serif); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-forest); margin-bottom: 8px;">
                ${sec.title}
              </h3>
              <p style="font-size: 0.85rem; color: var(--color-text); line-height: 1.45; white-space: pre-line;">
                ${sec.text}
              </p>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

export function attachKnowledgeBaseEvents() {
  const cropBtns = document.querySelectorAll('#kb-crop-tabs .kb-crop-btn');
  cropBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const c = btn.getAttribute('data-crop');
      if (c) {
        activeCropTab = c;
        polyState.notify();
      }
    });
  });
}
