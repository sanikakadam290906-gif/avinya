// Main Application Coordinator & Client-Side Router (PRD Page 3, 20, 23)
import { polyState } from './state.js';
import { renderSidebar } from './components/sidebar.js';
import { renderHeader } from './components/header.js';

// Page Renderers
import { renderOverviewPage } from './pages/overview.js';
import { renderCropIntelligencePage, attachCropIntelligenceEvents } from './pages/cropIntelligence.js';
import { renderEnvironmentPage } from './pages/environment.js';
import { renderWaterManagementPage } from './pages/waterManagement.js';
import { renderAnalyticsPage, attachAnalyticsEvents } from './pages/analytics.js';
import { renderDecisionCenterPage, attachDecisionCenterEvents } from './pages/decisionCenter.js';
import { renderAlertsPage, attachAlertsEvents } from './pages/alerts.js';
import { renderSimulationPage, attachSimulationEvents } from './pages/simulation.js';
import { renderKnowledgeBasePage, attachKnowledgeBaseEvents } from './pages/knowledgeBase.js';
import { renderSettingsPage, attachSettingsEvents } from './pages/settings.js';

// Page Route Definitions
const ROUTES = {
  '#/': {
    title: 'Smart Polyhouse Overview',
    subtitle: 'Real-time intelligence for controlled crop environments',
    render: renderOverviewPage,
    attachEvents: () => {}
  },
  '#/crop-intelligence': {
    title: 'Crop Intelligence & Agronomy',
    subtitle: 'Botanical recipes, dynamic growth stages, and ideal climate bands',
    render: renderCropIntelligencePage,
    attachEvents: attachCropIntelligenceEvents
  },
  '#/environment': {
    title: 'Live Environmental Telemetry',
    subtitle: 'Detailed instrument strips, sensor calibrations, and actuator states',
    render: renderEnvironmentPage,
    attachEvents: () => {}
  },
  '#/water': {
    title: 'Water Management & Rainwater Economics',
    subtitle: 'Closed-loop rainwater harvesting buffer, daily budget, and dual-source routing',
    render: renderWaterManagementPage,
    attachEvents: () => {}
  },
  '#/analytics': {
    title: 'Trends & Time-Series Analytics',
    subtitle: 'Historical multi-metric overlay, compliance indices, and automated insights',
    render: renderAnalyticsPage,
    attachEvents: attachAnalyticsEvents
  },
  '#/decisions': {
    title: 'Autonomous Decision Center',
    subtitle: 'Explainable trigger-to-action audit trail with agronomic causality',
    render: renderDecisionCenterPage,
    attachEvents: attachDecisionCenterEvents
  },
  '#/alerts': {
    title: 'Abnormal Conditions & Incident Center',
    subtitle: 'Real-time biological boundary checks, severity classification, and corrective guides',
    render: renderAlertsPage,
    attachEvents: attachAlertsEvents
  },
  '#/simulation': {
    title: 'Simulation Lab & Demonstration',
    subtitle: 'Interactive sandbox with 1-click stress scenarios and live causality inspection',
    render: renderSimulationPage,
    attachEvents: attachSimulationEvents
  },
  '#/knowledge': {
    title: 'Smart Polyhouse Knowledge Base',
    subtitle: 'Comprehensive CEA fundamentals, agronomic guides, and decision pipelines',
    render: renderKnowledgeBasePage,
    attachEvents: attachKnowledgeBaseEvents
  },
  '#/settings': {
    title: 'System Preferences & Configuration',
    subtitle: 'Phenology profiles, simulation clock parameters, and maintenance operations',
    render: renderSettingsPage,
    attachEvents: attachSettingsEvents
  }
};

class Application {
  constructor() {
    this.currentHash = window.location.hash || '#/';
    this.init();
  }

  init() {
    // Listen to route changes
    window.addEventListener('hashchange', () => {
      this.currentHash = window.location.hash || '#/';
      this.render();
    });

    // Subscribe to state machine updates
    polyState.subscribe(() => {
      this.render();
    });

    // Initial render
    this.render();
  }

  getCurrentRouteConfig() {
    const rawHash = this.currentHash.split('?')[0];
    if (ROUTES[rawHash]) {
      return { hash: rawHash, ...ROUTES[rawHash] };
    }
    // Default fallback to overview
    return { hash: '#/', ...ROUTES['#/'] };
  }

  render() {
    const appRoot = document.getElementById('app-root');
    if (!appRoot) return;

    const routeConfig = this.getCurrentRouteConfig();

    // Render Full Layout Shell
    appRoot.innerHTML = `
      <!-- Persistent Sidebar (PRD Page 3, 20) -->
      ${renderSidebar(routeConfig.hash)}

      <!-- Main Content Area -->
      <div class="app-main">
        <!-- Persistent Top Header (PRD Page 21) -->
        ${renderHeader(routeConfig.title, routeConfig.subtitle)}

        <!-- Main Page Container -->
        <main id="main-content-slot">
          ${routeConfig.render()}
        </main>
      </div>

      <!-- Backdrop for mobile drawer -->
      <div id="sidebar-backdrop" class="sidebar-backdrop" style="display: none;"></div>
    `;

    // Attach mobile navigation drawer toggle
    this.attachGlobalInteractions();

    // Attach Page-Specific event handlers
    routeConfig.attachEvents();
  }

  attachGlobalInteractions() {
    const mobileToggle = document.getElementById('mobile-sidebar-toggle');
    const sidebar = document.getElementById('main-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');

    const closeDrawer = () => {
      if (sidebar) sidebar.classList.remove('mobile-open');
      if (backdrop) backdrop.style.display = 'none';
    };

    if (mobileToggle && sidebar && backdrop) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('mobile-open');
        backdrop.style.display = isOpen ? 'block' : 'none';
      });

      backdrop.addEventListener('click', closeDrawer);

      // Close drawer when any nav link is clicked on mobile
      const navLinks = sidebar.querySelectorAll('.nav-link-item');
      navLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
      });
    }
  }
}

// Instantiate application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.__polyApp = new Application();
});
