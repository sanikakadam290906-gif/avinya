// Persistent Sidebar Component (PRD Page 3, 20)
import { getIcon } from './icons.js';
import { polyState } from '../state.js';

export const NAV_ITEMS = [
  { id: 'overview', route: '#/', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'crop-intelligence', route: '#/crop-intelligence', label: 'Crop Intelligence', icon: 'Sprout' },
  { id: 'environment', route: '#/environment', label: 'Live Environment', icon: 'Thermometer' },
  { id: 'water', route: '#/water', label: 'Water Management', icon: 'Droplets' },
  { id: 'analytics', route: '#/analytics', label: 'Trends & Analytics', icon: 'LineChart' },
  { id: 'decisions', route: '#/decisions', label: 'Decision Center', icon: 'MessageSquare' },
  { id: 'alerts', route: '#/alerts', label: 'Alerts', icon: 'AlertTriangle', hasBadge: true },
  { id: 'simulation', route: '#/simulation', label: 'Simulation', icon: 'Play' },
  { id: 'knowledge', route: '#/knowledge', label: 'Knowledge Base', icon: 'BookOpen' },
  { id: 'settings', route: '#/settings', label: 'Settings', icon: 'Settings' }
];

export function renderSidebar(currentRoute = '#/') {
  const state = polyState.getState();
  const unreadAlerts = state.alerts.filter(a => !a.resolved).length;
  const tankPct = Math.round((state.tankLevel / state.tankCapacity) * 100);

  // Normalize current route
  let activeId = 'overview';
  const cleanRoute = currentRoute.split('?')[0];
  const matched = NAV_ITEMS.find(item => item.route === cleanRoute);
  if (matched) {
    activeId = matched.id;
  }

  const navHtml = NAV_ITEMS.map(item => {
    const isActive = item.id === activeId;
    const isAlertItem = item.id === 'alerts' && unreadAlerts > 0;

    return `
      <a href="${item.route}" class="nav-link-item ${isActive ? 'active' : ''}" data-nav-id="${item.id}">
        ${getIcon(item.icon)}
        <span>${item.label}</span>
        ${isAlertItem ? `<span class="nav-badge-pill">${unreadAlerts}</span>` : ''}
      </a>
    `;
  }).join('');

  return `
    <aside class="app-sidebar" id="main-sidebar">
      <!-- Brand Section -->
      <div class="sidebar-brand">
        <div class="brand-icon-wrapper">
          ${getIcon('Sprout')}
        </div>
        <div class="brand-text-container">
          <div class="brand-title">Smart Polyhouse</div>
          <div class="brand-subtitle">Predict. Optimize. Explain.</div>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="sidebar-nav">
        ${navHtml}
      </nav>

      <!-- Sidebar Footer (System Health & Buffer Tank) -->
      <div class="sidebar-footer">
        <div class="sidebar-status-pill">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="live-indicator-dot"></span>
            <span style="font-weight: 600; color: #FFFFFF;">System Active</span>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--color-soft-moss);">${state.selectedCrop} (${state.growthStage})</span>
        </div>

        <div class="sidebar-tank-mini">
          <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: #D1D9D0;">
            <span>Rainwater Reserve</span>
            <span style="font-family: var(--font-mono); font-weight: 600;">${state.tankLevel} L (${tankPct}%)</span>
          </div>
          <div class="mini-progress-bar">
            <div class="mini-progress-fill" style="width: ${tankPct}%;"></div>
          </div>
        </div>
      </div>
    </aside>
  `;
}
