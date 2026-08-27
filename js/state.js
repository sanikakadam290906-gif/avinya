// PolyhouseState: Reactive Shared Simulation State & Decision Engine
import { CROPS } from './data/crops.js';

class StateManager {
  constructor() {
    this.listeners = new Set();
    this.timerId = null;
    this.initDefaultState();
    this.loadPersistedState();
  }

  initDefaultState() {
    this.state = {
      selectedCrop: 'Tomato',
      growthStage: 'Vegetative',
      currentDay: 1,
      currentHour: 6, // 06:00
      temperature: 24.2,
      humidity: 64.5,
      soilMoisture: 58.0,
      vpd: 0.95, // kPa
      rainState: false, // false = clear, true = raining
      rainDuration: 0,
      ventilationState: 'Closed', // 'Open' | 'Closed'
      irrigationActive: false,
      tankLevel: 180, // Liters
      tankCapacity: 500, // Liters
      todayRainwaterUsage: 32, // Liters
      todayExternalUsage: 0, // Liters
      dailyBudget: 50, // Liters
      autoRun: false,
      autoRunSpeed: 2000, // ms per hour
      alertSensitivity: 'Strict',
      enableAlerts: true,
      
      // Last Plain-Language Decision
      lastDecision: {
        title: 'Irrigation & Resource Conservation',
        summary: 'Soil moisture dropped below target range, so the system used 12 L of harvested rainwater to restore equilibrium.',
        timestamp: 'Day 1 | 05:30',
        category: 'Irrigation',
        source: 'Harvested Rainwater',
        action: '12 L micro-drip applied',
        reason: "Maintain crop's target moisture range while minimizing external municipal water usage."
      },

      // Live Causality Explanation for Live Demonstrations
      liveExplanation: {
        trigger: 'Initial baseline stabilization',
        decision: 'System maintaining closed vents and active baseline telemetry monitoring.',
        why: 'All 4 environmental parameters (Temp 24.2°C, RH 64.5%, Moisture 58%, Rain: Clear) align with Tomato Vegetative optimal bands.',
        impact: 'Zero water or energy overhead consumed.'
      },

      // Historical trends (seeded with 24 hours of realistic pre-simulated telemetry)
      environmentalTrends: this.generateInitialTrends(),

      // Decision Log entries
      decisionLog: [
        {
          id: 'dec-103',
          day: 1,
          time: '05:30',
          timestamp: 'Day 1 | 05:30',
          trigger: 'Soil moisture dropped to 48.5% (below target minimum 50%)',
          action: '12 L micro-drip irrigation applied to root zone',
          reason: 'Maintain root turgor and nutrient absorption without leaching rhizosphere',
          resourceImpact: '12 L drawn from Tank (0 L external used)',
          source: 'Harvested Rainwater',
          category: 'Irrigation',
          status: 'Success'
        },
        {
          id: 'dec-102',
          day: 1,
          time: '02:00',
          timestamp: 'Day 1 | 02:00',
          trigger: 'Nighttime ambient polyhouse cooling reached 19.8°C',
          action: 'Confirmed thermal curtains sealed and side vents closed',
          reason: 'Conserve accumulated soil thermal mass and prevent chilling stress',
          resourceImpact: '0 L water, 0.05 kWh actuator lock',
          source: 'Automation System',
          category: 'Ventilation',
          status: 'Success'
        },
        {
          id: 'dec-101',
          day: 1,
          time: '00:15',
          timestamp: 'Day 1 | 00:15',
          trigger: 'Daily budget initialized for Tomato Vegetative cycle',
          action: 'Allocated 50 L daily water envelope with rainwater priority routing',
          reason: 'Daily resource optimization and soil moisture buffering',
          resourceImpact: 'Budget initialized: 50 L limit',
          source: 'System Planner',
          category: 'System',
          status: 'Info'
        }
      ],

      // Active and historical alerts
      alerts: [
        {
          id: 'alt-1',
          severity: 'Warning',
          title: 'Harvested Water Tank Below 40%',
          description: 'Available rainwater volume is 180 L (36% capacity). Prioritizing conservation logic.',
          timestamp: 'Day 1 | 05:30',
          relatedParameter: 'Rainwater Tank (180 L / 500 L)',
          recommendedAction: 'Monitor forecasted precipitation or check external municipal supply pressure.',
          resolved: false
        },
        {
          id: 'alt-2',
          severity: 'Info',
          title: 'Crop Recipe Active: Tomato (Vegetative)',
          description: 'Optimal bands calibrated: Temp 21–27°C, RH 55–75%, Moisture 50–65%.',
          timestamp: 'Day 1 | 00:00',
          relatedParameter: 'Crop Profile Engine',
          recommendedAction: 'Verify sensor calibration if changing physical crop beds.',
          resolved: true
        }
      ]
    };
  }

  generateInitialTrends() {
    const trends = [];
    const baseHour = 6;
    for (let i = 24; i >= 0; i--) {
      const h = (baseHour - i + 48) % 24;
      const d = baseHour - i < 0 ? 0 : 1;
      
      // Diurnal curve
      let temp = 20 + 7 * Math.sin(((h - 6) / 24) * 2 * Math.PI);
      if (temp < 18) temp = 18.5 + Math.random() * 1.5;
      let humidity = 80 - (temp - 18) * 3 + (Math.random() * 4 - 2);
      let moisture = 62 - (24 - i) * 0.25;
      if (moisture < 50) moisture = 58;

      trends.push({
        day: d === 0 ? 'Yesterday' : 'Day 1',
        time: `${String(h).padStart(2, '0')}:00`,
        hourIndex: 24 - i,
        temperature: parseFloat(temp.toFixed(1)),
        humidity: parseFloat(Math.min(95, Math.max(40, humidity)).toFixed(1)),
        soilMoisture: parseFloat(moisture.toFixed(1)),
        ventilation: temp > 26 ? 'Open' : 'Closed',
        rain: false,
        irrigation: (h === 5 && d === 1) ? 12 : 0
      });
    }
    return trends;
  }

  loadPersistedState() {
    try {
      const saved = localStorage.getItem('smart_polyhouse_state_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed, autoRun: false }; // Never auto-run on refresh
      }
    } catch (e) {
      console.warn('Could not load stored state:', e);
    }
  }

  saveState() {
    try {
      localStorage.setItem('smart_polyhouse_state_v1', JSON.stringify({
        selectedCrop: this.state.selectedCrop,
        growthStage: this.state.growthStage,
        currentDay: this.state.currentDay,
        currentHour: this.state.currentHour,
        temperature: this.state.temperature,
        humidity: this.state.humidity,
        soilMoisture: this.state.soilMoisture,
        rainState: this.state.rainState,
        rainDuration: this.state.rainDuration,
        ventilationState: this.state.ventilationState,
        tankLevel: this.state.tankLevel,
        todayRainwaterUsage: this.state.todayRainwaterUsage,
        todayExternalUsage: this.state.todayExternalUsage,
        dailyBudget: this.state.dailyBudget,
        alertSensitivity: this.state.alertSensitivity,
        enableAlerts: this.state.enableAlerts,
        decisionLog: this.state.decisionLog,
        alerts: this.state.alerts,
        lastDecision: this.state.lastDecision,
        environmentalTrends: this.state.environmentalTrends
      }));
    } catch (e) {
      console.warn('Could not save state to localStorage:', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.saveState();
    this.listeners.forEach(fn => fn(this.state));
  }

  getState() {
    return this.state;
  }

  getCropConfig() {
    const crop = CROPS[this.state.selectedCrop] || CROPS.Tomato;
    const stage = crop.stages[this.state.growthStage] || crop.stages[crop.defaultStage];
    return { crop, stage };
  }

  // Calculate VPD (Vapor Pressure Deficit) in kPa
  calculateVpd(temp, rh) {
    // Tetens formula for Saturation Vapor Pressure (SVP) in kPa:
    // SVP = 0.61078 * exp((17.27 * T) / (T + 237.3))
    const svp = 0.61078 * Math.exp((17.27 * temp) / (temp + 237.3));
    const avp = svp * (rh / 100);
    const vpd = Math.max(0.1, svp - avp);
    return parseFloat(vpd.toFixed(2));
  }

  // Set Crop & Stage
  setCrop(cropName, stageName = null) {
    if (!CROPS[cropName]) return;
    this.state.selectedCrop = cropName;
    if (stageName && CROPS[cropName].stages[stageName]) {
      this.state.growthStage = stageName;
    } else {
      this.state.growthStage = CROPS[cropName].defaultStage;
    }
    
    const { crop, stage } = this.getCropConfig();
    this.logDecision({
      trigger: `Operator changed active crop profile to ${crop.name} (${stage.name} Stage)`,
      action: `Recalibrated target microclimate envelope: Temp ${stage.idealTemp.min}–${stage.idealTemp.max}°C, Moisture ${stage.idealMoisture.min}–${stage.idealMoisture.max}%`,
      reason: `Align automation setpoints with agronomic requirements of ${crop.botanicalName}`,
      resourceImpact: 'Zero resource expenditure (Software setpoint update)',
      source: 'Operator Profile Switch',
      category: 'System'
    });

    this.evaluateRules('Crop profile switched');
    this.notify();
  }

  setGrowthStage(stageName) {
    const crop = CROPS[this.state.selectedCrop];
    if (!crop || !crop.stages[stageName]) return;
    this.state.growthStage = stageName;
    const stage = crop.stages[stageName];

    this.logDecision({
      trigger: `Crop growth stage progressed to: ${stage.name}`,
      action: `Adjusted daily water budget envelope and target soil moisture threshold (${stage.idealMoisture.min}–${stage.idealMoisture.max}%)`,
      reason: `Water and mineral demand shifts during ${stage.name} development phase`,
      resourceImpact: `Daily budget updated for ${stage.name}`,
      source: 'Phenology Engine',
      category: 'System'
    });

    this.evaluateRules('Stage changed');
    this.notify();
  }

  // Core Advance Simulation Step (+1 Hour)
  stepHour() {
    let hour = (this.state.currentHour + 1) % 24;
    let day = this.state.currentDay;
    if (hour === 0) {
      day += 1;
      // Reset daily water accumulators at midnight
      this.state.todayRainwaterUsage = 0;
      this.state.todayExternalUsage = 0;
    }

    this.state.currentHour = hour;
    this.state.currentDay = day;

    // Environmental simulation physics
    const { stage } = this.getCropConfig();

    if (this.state.rainState) {
      this.state.rainDuration += 1;
      // Rain physics
      this.state.temperature = Math.max(17, parseFloat((this.state.temperature - 0.8 + (Math.random() * 0.4 - 0.2)).toFixed(1)));
      this.state.humidity = Math.min(96, parseFloat((this.state.humidity + 3.5).toFixed(1)));
      
      // Rainwater harvesting
      const harvestGain = 35; // 35 Liters per hour in rain
      const oldTank = this.state.tankLevel;
      this.state.tankLevel = Math.min(this.state.tankCapacity, this.state.tankLevel + harvestGain);
      const actualHarvested = this.state.tankLevel - oldTank;

      // Auto-clear rain after 3 hours
      if (this.state.rainDuration >= 3) {
        this.state.rainState = false;
        this.state.rainDuration = 0;
        this.logDecision({
          trigger: 'Atmospheric precipitation stopped (Rain sensor: Clear)',
          action: 'Rainwater gutter bypass disengaged, polyhouse returned to standard daylight monitoring',
          reason: 'Atmospheric rain clearance detected',
          resourceImpact: `Captured total session rainwater: ${actualHarvested} L added to buffer tank`,
          source: 'Rain Sensor',
          category: 'Rain'
        });
      }
    } else {
      // Natural diurnal solar curve
      // Base temp: peak at 14:00 (hour 14), lowest at 04:00 (hour 4)
      const solarPhase = Math.sin(((hour - 8) / 24) * 2 * Math.PI);
      const targetBaseTemp = 21 + solarPhase * 6.5; // ranges roughly 17.5 to 27.5
      const tempDelta = (targetBaseTemp - this.state.temperature) * 0.35 + (Math.random() * 0.6 - 0.3);
      this.state.temperature = parseFloat((this.state.temperature + tempDelta).toFixed(1));

      // Natural humidity inverse to temperature
      const targetHumidity = Math.max(45, Math.min(85, 78 - (this.state.temperature - 18) * 2.8 + (Math.random() * 2 - 1)));
      this.state.humidity = parseFloat(((this.state.humidity * 0.7) + (targetHumidity * 0.3)).toFixed(1));

      // Natural soil moisture loss through evapotranspiration (higher during hot day)
      const evapRate = (hour >= 8 && hour <= 17) ? (0.8 + (this.state.temperature > 26 ? 0.6 : 0.2)) : 0.3;
      this.state.soilMoisture = Math.max(20, parseFloat((this.state.soilMoisture - evapRate).toFixed(1)));
    }

    this.state.vpd = this.calculateVpd(this.state.temperature, this.state.humidity);

    // Run automated decision engine
    this.evaluateRules(`Time progression: Day ${day}, ${String(hour).padStart(2, '0')}:00`);

    // Append to trend array (maintain last 48 hours max)
    this.recordTrendPoint();

    this.notify();
  }

  // Evaluates All Deterministic Autonomous Rules
  evaluateRules(contextNotice = '') {
    const { crop, stage } = this.getCropConfig();
    const temp = this.state.temperature;
    const moisture = this.state.soilMoisture;
    const rain = this.state.rainState;
    const timeStr = `Day ${this.state.currentDay} | ${String(this.state.currentHour).padStart(2, '0')}:00`;

    let explanation = {
      trigger: contextNotice || 'Routine 1-hour telemetry check',
      decision: 'All active actuators in equilibrium.',
      why: `Conditions within tolerances for ${crop.name} ${stage.name}.`,
      impact: 'Zero resource strain'
    };

    // RULE 1: Rain Event Safety & Harvesting
    if (rain) {
      if (this.state.ventilationState === 'Open') {
        this.state.ventilationState = 'Closed';
        this.logDecision({
          trigger: 'Active rainfall detected by rooftop optical precipitation sensor',
          action: 'Immediately sealed motorized roof and side ventilation shutters',
          reason: 'Prevent rain ingress, foliar moisture splashing, and fungal disease contamination',
          resourceImpact: 'Roof sealed; diverted 100% of roof catchment runoff into 500 L storage tank',
          source: 'Rain Safety Subsystem',
          category: 'Rain'
        });
      }
      explanation = {
        trigger: 'Rainfall Event Active',
        decision: 'Vents forced closed + Rainwater gutter diverters engaged into buffer tank.',
        why: 'Protect interior foliage from waterlogging while capturing free soft rainwater for future irrigation cycles.',
        impact: `Inflow +35 L/hr to buffer tank (Current: ${this.state.tankLevel} L / 500 L)`
      };
    } 
    // RULE 2: Thermal Ventilation Override
    else if (temp > stage.idealTemp.max) {
      if (this.state.ventilationState !== 'Open') {
        this.state.ventilationState = 'Open';
        // Thermal cooling effect of ventilation
        this.state.temperature = parseFloat((this.state.temperature - 2.2).toFixed(1));
        this.logDecision({
          trigger: `Ambient temperature (${temp}°C) exceeded ${crop.name} ${stage.name} ideal ceiling (${stage.idealTemp.max}°C)`,
          action: 'Commanded motorized rack-and-pinion roof vents to OPEN (100% aperture)',
          reason: 'Enable passive thermal buoyancy and natural convective cooling to avoid heat stress',
          resourceImpact: 'Ventilator active; achieved 2.2°C temperature drop',
          source: 'Climate Actuator',
          category: 'Ventilation'
        });
      }
      explanation = {
        trigger: `High Temperature (${temp}°C > Max ${stage.idealTemp.max}°C)`,
        decision: 'Ventilation OPEN (convective airflow cooling active).',
        why: `Prevent thermal stomatal closure and pollen scorching in ${crop.name}.`,
        impact: 'Polyhouse microclimate temperature successfully stabilized toward target band.'
      };
    } 
    // RULE 3: Ventilation Normalization (Temp cooled back to normal)
    else if (temp <= stage.idealTemp.max - 1.5 && this.state.ventilationState === 'Open') {
      this.state.ventilationState = 'Closed';
      this.logDecision({
        trigger: `Ambient temperature (${temp}°C) stabilized below ${stage.idealTemp.max - 1.5}°C`,
        action: 'Returned motorized ventilation shutters to CLOSED position',
        reason: 'Conserve internal relative humidity and maintain optimal daytime CO2 concentration',
        resourceImpact: 'Vents sealed; microclimate retention active',
        source: 'Climate Actuator',
        category: 'Ventilation'
      });
      explanation = {
        trigger: `Temperature Normalized (${temp}°C in range ${stage.idealTemp.min}–${stage.idealTemp.max}°C)`,
        decision: 'Closed ventilation shutters.',
        why: 'Avoid unnecessary humidity loss and stabilize microclimate.',
        impact: 'Maintained optimal VPD envelope.'
      };
    }

    // RULE 4: Soil Moisture & Priority Irrigation
    if (moisture < stage.idealMoisture.min && !rain) {
      this.state.irrigationActive = true;
      const deficit = stage.idealMoisture.optimal - moisture;
      const waterNeeded = Math.round(Math.max(10, Math.min(24, deficit * 1.4)));
      
      let waterFromRain = 0;
      let waterFromExt = 0;
      let sourceName = '';

      if (this.state.tankLevel >= waterNeeded) {
        // 100% Rainwater
        this.state.tankLevel -= waterNeeded;
        waterFromRain = waterNeeded;
        this.state.todayRainwaterUsage += waterNeeded;
        sourceName = 'Harvested Rainwater';
      } else {
        // Mixed or 100% External
        waterFromRain = this.state.tankLevel;
        waterFromExt = waterNeeded - waterFromRain;
        this.state.tankLevel = 0;
        this.state.todayRainwaterUsage += waterFromRain;
        this.state.todayExternalUsage += waterFromExt;
        sourceName = waterFromRain > 0 ? 'Mixed (Rainwater + External Municipal)' : 'External Municipal Supply';
        
        // Add Low Tank Alert if not existing
        this.triggerAlert({
          severity: 'Warning',
          title: 'Rainwater Buffer Tank Depleted',
          description: `Tank depleted to 0 L during irrigation cycle. Drew ${waterFromExt} L from external backup line.`,
          relatedParameter: 'Water Tank (0 L / 500 L)',
          recommendedAction: 'Inspect external municipal water pressure or verify rainfall forecast.'
        });
      }

      // Restoring moisture
      this.state.soilMoisture = parseFloat((stage.idealMoisture.optimal + (Math.random() * 2 - 1)).toFixed(1));

      this.logDecision({
        trigger: `Soil moisture (${moisture}%) dropped below ${crop.name} minimum threshold (${stage.idealMoisture.min}%)`,
        action: `Triggered ${waterNeeded} L precision pulsed drip irrigation cycle directly to root rhizosphere`,
        reason: `Maintain root hydraulic conductivity and prevent wilting in ${crop.name} (${stage.name} stage)`,
        resourceImpact: `${waterNeeded} L total (${waterFromRain} L Rainwater / ${waterFromExt} L External Supply)`,
        source: sourceName,
        category: 'Irrigation'
      });

      explanation = {
        trigger: `Soil Moisture Deficit (${moisture}% < Min ${stage.idealMoisture.min}%)`,
        decision: `Irrigation applied: ${waterNeeded} L from ${sourceName}.`,
        why: `Rhizosphere moisture breached critical lower boundary. System automatically prioritized harvested rainwater before touching municipal line.`,
        impact: `Soil moisture restored to ${this.state.soilMoisture}% (Optimal target: ${stage.idealMoisture.optimal}%).`
      };

      setTimeout(() => {
        this.state.irrigationActive = false;
        this.notify();
      }, 1500);
    }

    // RULE 5: Critical Anomaly Alert Checks
    if (this.state.enableAlerts) {
      if (temp >= stage.idealTemp.max + 5) {
        this.triggerAlert({
          severity: 'Critical',
          title: 'Extreme Heat Stress Anomaly',
          description: `Polyhouse temperature reached ${temp}°C, critically breaching the safe biological limit of ${crop.name}.`,
          relatedParameter: `Temperature (${temp}°C)`,
          recommendedAction: 'Verify roof vent mechanical clearance and engage emergency shading curtain immediately.'
        });
      } else if (temp <= stage.idealTemp.min - 4) {
        this.triggerAlert({
          severity: 'Critical',
          title: 'Frost / Cold Shock Risk',
          description: `Polyhouse temperature dropped to ${temp}°C. Prolonged chilling halts photosynthetic enzymes.`,
          relatedParameter: `Temperature (${temp}°C)`,
          recommendedAction: 'Engage auxiliary thermal heating fans and seal all perimeter gaps.'
        });
      }

      if (this.state.tankLevel <= 50 && this.state.tankLevel > 0) {
        this.triggerAlert({
          severity: 'Warning',
          title: 'Rainwater Reserve Low (<10%)',
          description: `Current tank volume is ${this.state.tankLevel} L. Subsequent irrigation pulses will require municipal backup.`,
          relatedParameter: `Tank Level (${this.state.tankLevel} L / 500 L)`,
          recommendedAction: 'Ensure external municipal valve solenoid is energized and free of airlocks.'
        });
      }
    }

    this.state.liveExplanation = explanation;
  }

  recordTrendPoint() {
    const timeStr = `${String(this.state.currentHour).padStart(2, '0')}:00`;
    const dayStr = `Day ${this.state.currentDay}`;
    
    this.state.environmentalTrends.push({
      day: dayStr,
      time: timeStr,
      hourIndex: this.state.environmentalTrends.length,
      temperature: this.state.temperature,
      humidity: this.state.humidity,
      soilMoisture: this.state.soilMoisture,
      ventilation: this.state.ventilationState,
      rain: this.state.rainState,
      irrigation: this.state.irrigationActive ? 14 : 0
    });

    if (this.state.environmentalTrends.length > 72) {
      this.state.environmentalTrends.shift();
    }
  }

  logDecision({ trigger, action, reason, resourceImpact, source, category = 'System', status = 'Success' }) {
    const timeStr = `${String(this.state.currentHour).padStart(2, '0')}:00`;
    const fullTime = `Day ${this.state.currentDay} | ${timeStr}`;

    const newDecision = {
      id: `dec-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      day: this.state.currentDay,
      time: timeStr,
      timestamp: fullTime,
      trigger,
      action,
      reason,
      resourceImpact,
      source,
      category,
      status
    };

    this.state.decisionLog.unshift(newDecision);
    if (this.state.decisionLog.length > 50) {
      this.state.decisionLog.pop();
    }

    this.state.lastDecision = {
      title: `${category} Automation Event`,
      summary: `${action} because ${trigger.toLowerCase()}.`,
      timestamp: fullTime,
      category,
      source,
      action,
      reason
    };
  }

  triggerAlert({ severity, title, description, relatedParameter, recommendedAction }) {
    const timeStr = `Day ${this.state.currentDay} | ${String(this.state.currentHour).padStart(2, '0')}:00`;
    
    // Avoid duplicate open alert with same title
    const exists = this.state.alerts.find(a => a.title === title && !a.resolved);
    if (exists) return;

    const newAlert = {
      id: `alt-${Date.now()}`,
      severity, // 'Critical' | 'Warning' | 'Info'
      title,
      description,
      timestamp: timeStr,
      relatedParameter,
      recommendedAction,
      resolved: false
    };

    this.state.alerts.unshift(newAlert);
  }

  resolveAlert(id) {
    const alert = this.state.alerts.find(a => a.id === id);
    if (alert) {
      alert.resolved = true;
      this.notify();
    }
  }

  clearAllAlerts() {
    this.state.alerts = [];
    this.notify();
  }

  // Predefined Simulation Scenarios for Judge Demonstrations (PRD Page 16-17)
  runScenario(scenarioId) {
    const { crop, stage } = this.getCropConfig();

    if (scenarioId === 'heat_stress') {
      // Scenario 1: Heat Stress
      this.state.rainState = false;
      this.state.temperature = 33.5;
      this.state.humidity = 48.0;
      this.state.vpd = this.calculateVpd(33.5, 48.0);
      this.logDecision({
        trigger: `DEMO SCENARIO: Injected extreme solar radiation spike (33.5°C)`,
        action: 'System detects critical thermal breach, instantly opens all roof & side vents',
        reason: 'Protect vegetative canopy from chlorophyll heat-bleaching and flower drop',
        resourceImpact: '100% vent actuation deployed; cooling cycle engaged',
        source: 'Demo Scenario: Heat Stress',
        category: 'Ventilation'
      });
      this.evaluateRules('Demonstration Scenario: Heat Stress Triggered');
    } else if (scenarioId === 'low_moisture') {
      // Scenario 2: Low Soil Moisture
      this.state.rainState = false;
      this.state.soilMoisture = 42.0;
      this.logDecision({
        trigger: `DEMO SCENARIO: Substrate moisture dropped to 42% (Threshold: ${stage.idealMoisture.min}%)`,
        action: 'System calculates 14 L deficit and triggers precision drip line using harvested rainwater',
        reason: 'Rapid rhizosphere hydration prevents permanent wilting point',
        resourceImpact: '14 L drawn from Harvested Rainwater Tank',
        source: 'Demo Scenario: Drought Stress',
        category: 'Irrigation'
      });
      this.evaluateRules('Demonstration Scenario: Low Moisture Injected');
    } else if (scenarioId === 'rainfall') {
      // Scenario 3: Rainfall Event
      this.state.rainState = true;
      this.state.rainDuration = 1;
      this.state.temperature = 20.5;
      this.state.humidity = 92.0;
      this.state.ventilationState = 'Closed';
      this.state.tankLevel = Math.min(this.state.tankCapacity, this.state.tankLevel + 45);
      this.logDecision({
        trigger: 'DEMO SCENARIO: Rainstorm detected by external optical precipitation sensor',
        action: 'Snap-closed ventilation shutters and engaged high-flow roof gutter rainwater diverter (+45 L)',
        reason: 'Protect crops from atmospheric splash damage and harvest high-purity soft water',
        resourceImpact: `+45 L added to Rainwater Tank (Now ${this.state.tankLevel} L / 500 L)`,
        source: 'Demo Scenario: Rainfall Event',
        category: 'Rain'
      });
      this.evaluateRules('Demonstration Scenario: Rainfall Injected');
    } else if (scenarioId === 'low_tank') {
      // Scenario 4: Depleted Tank switching to Municipal
      this.state.rainState = false;
      this.state.tankLevel = 4; // Almost empty
      this.state.soilMoisture = 44.0;
      this.logDecision({
        trigger: 'DEMO SCENARIO: Buffer tank reduced to 4 L; Soil moisture dropped to 44%',
        action: 'System initiated 16 L irrigation pulse: consumed remaining 4 L rainwater, smoothly switched secondary solenoid to draw 12 L from External Municipal line',
        reason: 'Dual-source priority ladder ensures uninterrupted crop watering despite empty rainwater reserve',
        resourceImpact: '16 L total (4 L Rainwater / 12 L Municipal Backup)',
        source: 'Demo Scenario: Low Tank',
        category: 'Irrigation'
      });
      this.evaluateRules('Demonstration Scenario: Low Tank Priority Switch');
    }

    this.recordTrendPoint();
    this.notify();
  }

  // Slider & Manual Control Overrides
  setManualParam(param, value) {
    const num = parseFloat(value);
    if (param === 'temperature') this.state.temperature = num;
    if (param === 'humidity') this.state.humidity = num;
    if (param === 'soilMoisture') this.state.soilMoisture = num;
    if (param === 'tankLevel') this.state.tankLevel = Math.max(0, Math.min(this.state.tankCapacity, num));
    
    this.state.vpd = this.calculateVpd(this.state.temperature, this.state.humidity);
    this.evaluateRules(`Manual parameter override: ${param} = ${num}`);
    this.notify();
  }

  toggleRain() {
    this.state.rainState = !this.state.rainState;
    if (this.state.rainState) {
      this.state.rainDuration = 1;
      this.state.humidity = Math.min(95, this.state.humidity + 15);
      this.state.tankLevel = Math.min(this.state.tankCapacity, this.state.tankLevel + 35);
      this.logDecision({
        trigger: 'Operator toggled active rainfall simulation',
        action: 'Vents automatically closed and rainwater diverter activated',
        reason: 'Atmospheric rain override in progress',
        resourceImpact: '+35 L rainwater harvested into storage tank',
        source: 'Simulation Control',
        category: 'Rain'
      });
    } else {
      this.state.rainDuration = 0;
    }
    this.evaluateRules('Rain state toggled');
    this.recordTrendPoint();
    this.notify();
  }

  toggleAutoRun() {
    this.state.autoRun = !this.state.autoRun;
    if (this.state.autoRun) {
      this.startAutoRunTimer();
    } else {
      this.stopAutoRunTimer();
    }
    this.notify();
  }

  startAutoRunTimer() {
    this.stopAutoRunTimer();
    this.timerId = setInterval(() => {
      if (this.state.autoRun) {
        this.stepHour();
      }
    }, this.state.autoRunSpeed);
  }

  stopAutoRunTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setAutoRunSpeed(ms) {
    this.state.autoRunSpeed = parseInt(ms, 10);
    if (this.state.autoRun) {
      this.startAutoRunTimer();
    }
    this.notify();
  }

  setAlertSensitivity(sens) {
    this.state.alertSensitivity = sens;
    this.notify();
  }

  setEnableAlerts(enabled) {
    this.state.enableAlerts = enabled;
    this.notify();
  }

  // Destructive Actions (PRD Page 19)
  resetSimulation() {
    this.stopAutoRunTimer();
    localStorage.removeItem('smart_polyhouse_state_v1');
    this.initDefaultState();
    this.notify();
  }

  clearDecisionHistory() {
    this.state.decisionLog = [];
    this.notify();
  }

  resetWaterTank(level = 180) {
    this.state.tankLevel = level;
    this.state.todayRainwaterUsage = 0;
    this.state.todayExternalUsage = 0;
    this.logDecision({
      trigger: 'Operator executed water buffer tank reset',
      action: `Tank reservoir calibrated to ${level} L`,
      reason: 'Water management baseline calibration',
      resourceImpact: `Storage set to ${level} L / 500 L`,
      source: 'Operator Maintenance',
      category: 'System'
    });
    this.notify();
  }
}

export const polyState = new StateManager();
