// Knowledge Base content, parameter guides, water economics, and decision architecture

export const KNOWLEDGE_BASE = {
  basics: {
    title: 'Smart Polyhouse Fundamentals',
    subtitle: 'Microclimate Engineering & Autonomous Controlled Environment Agriculture (CEA)',
    sections: [
      {
        heading: 'What is a Smart Polyhouse?',
        content: `A Smart Polyhouse is an engineered semi-closed agricultural cultivation structure covered with specialized UV-stabilized polyethylene cladding. Unlike traditional open-field farming, a smart polyhouse decouples crop production from adverse external weather extremes (unseasonal heavy rainfall, desiccating heat waves, hail, and pest invasions). 

By integrating distributed IoT sensors (temperature, relative humidity, substrate moisture, solar radiation, rain sensors) with automated actuators (motorized roll-up roof/side vents, fogging systems, circulation fans, variable-frequency drip irrigation pumps), the smart polyhouse creates an optimal microclimate 24 hours a day.`,
        takeaways: [
          '3.5x to 6x yield improvement per square meter over open-field farming',
          '90% reduction in pesticide usage due to physical barriers & controlled moisture',
          'Year-round predictability enabling long-term off-season contract farming'
        ]
      },
      {
        heading: 'Why Micro-Environmental Control Matters',
        content: `Crops are dynamic biological machines governed by the laws of biophysics and photosynthesis. Every crop variety and specific growth stage has an exact bioclimatic envelope. If ambient temperature rises just 4°C above the crop's threshold, stomata close to prevent desiccation, terminating carbon dioxide absorption and stalling photosynthetic yield accumulation.

Conversely, elevated humidity (>80%) restricts the plant's transpirational pull, preventing essential mobile nutrients like Calcium ($Ca^{2+}$) and Boron ($B$) from reaching leaf margins and fruit tips, directly resulting in irreversible physiological disorders like Blossom-End Rot and Tip Burn.`,
        takeaways: [
          'Vapor Pressure Deficit (VPD) optimization maximizes transpiration pull',
          'Thermal stress mitigation prevents catastrophic flower and fruit abortion',
          'Precision substrate hydration prevents both root hypoxia and drought shock'
        ]
      },
      {
        heading: 'The Role of Autonomous Closed-Loop Automation',
        content: `Traditional farming relies on manual inspections and retroactive fixes—farmers notice yellow leaves days after root damage has already occurred. Smart polyhouses replace retroactive manual labor with predictive closed-loop cyber-physical systems. 

Continuous telemetry feeds real-time decision algorithms that act within seconds: triggering vent motors when thermal gradients rise, activating rainwater harvesting diverters the instant precipitation starts, and metering precision drip cycles using available harvested rainwater first before drawing external municipal supply.`,
        takeaways: [
          'Sub-second automated actuation prevents catastrophic climate overshoot',
          '40-60% labor overhead savings through telemetry and autonomous routines',
          'Audit-ready traceability: every liter of water and ventilation change is logged'
        ]
      }
    ]
  },
  environmentalParameters: {
    title: 'Core Environmental Parameters',
    subtitle: 'Understanding the 4 Key Bioclimatic Drivers in CEA',
    parameters: [
      {
        name: 'Temperature (°C)',
        symbol: 'T_air',
        idealBand: '18°C – 28°C (crop-dependent)',
        role: 'Regulates biochemical reaction rates, enzyme kinetics, and cell division speed.',
        consequencesHigh: 'Enzyme denaturation, flower sterility, pollen abortion, high respiration burning stored sugars.',
        consequencesLow: 'Stunted cell elongation, delayed fruit ripening, poor phosphorus assimilation.',
        actuatorRemedy: 'Motorized roof/wall vents, misting nozzles, shading screens, circulation fans.'
      },
      {
        name: 'Relative Humidity (% RH)',
        symbol: 'RH',
        idealBand: '50% – 75% (crop-dependent)',
        role: 'Determines the evaporative demand of ambient air and controls leaf stomatal conductance.',
        consequencesHigh: 'Low transpiration, foliar condensation, rapid proliferation of fungal spores (Botrytis, powdery mildew).',
        consequencesLow: 'Excessive transpiration stress, rapid plant dehydration, closed stomata, leaf marginal scorch.',
        actuatorRemedy: 'Dehumidification ventilation cycles, micro-foggers, wet evaporative cooling pads.'
      },
      {
        name: 'Substrate / Soil Moisture (%)',
        symbol: 'VWC',
        idealBand: '50% – 70% (Volumetric Water Content)',
        role: 'Maintains rhizosphere hydraulic conductivity and delivers dissolved macro and micronutrients to root hairs.',
        consequencesHigh: 'Rhizosphere oxygen depletion (hypoxia), root asphyxiation, Pythium root rot infection.',
        consequencesLow: 'Osmotic stress, plant wilting, blossom-end rot, irreversible structural cell collapse.',
        actuatorRemedy: 'Precision pulsed drip irrigation valves, automated run-time metering.'
      },
      {
        name: 'Rain Detection & Inflow',
        symbol: 'Rain_Sens',
        idealBand: 'Binary (Detected / Clear)',
        role: 'Detects ambient atmospheric precipitation to protect crops and capture high-purity soft rainwater.',
        consequencesHigh: 'Open polyhouse vents during storms cause crop mechanical damage, splash pathogen transfer, and waterlogging.',
        consequencesLow: 'N/A (Normal sunny CEA operation).',
        actuatorRemedy: 'Instant automatic vent seal closure, rainwater gutter diverter valve engagement.'
      }
    ]
  },
  waterManagement: {
    title: 'Water Engineering & Dual-Source Economics',
    subtitle: 'Zero-Waste Closed Loop Rainwater Harvesting & Drip Optimization',
    sections: [
      {
        title: 'The Rainwater Harvesting Advantage',
        text: `Polyhouse roofs offer massive impervious surface areas ideal for high-efficiency precipitation collection. A standard 500 m² polyhouse roof in a region receiving 800 mm of annual rainfall can harvest upwards of 360,000 Liters of ultra-pure water annually (assuming a 90% runoff coefficient). Rainwater contains zero carbonates, zero heavy salts, and optimal dissolved oxygen, drastically reducing EC stress on sensitive roots.`
      },
      {
        title: 'Priority-First Dual Source Architecture',
        text: `The smart polyhouse controller continuously monitors the 500 L on-site primary buffer tank. When soil moisture drops below the threshold, the system initiates an irrigation cycle following a strict priority ladder:
1. Tank Level Check: If Harvested Tank Level >= Required Volume (e.g. 12L), pump directly from the rainwater tank (Source = Harvested Rainwater, Cost = $0.00).
2. Tank Deficit Check: If Tank Level < Required Volume, the tank delivers available capacity and smoothly opens the secondary solenoid to draw the remaining deficit from the External Municipal / Borewell source.
3. This guarantees 100% crop survival while maximizing free rainwater utilization.`
      },
      {
        title: 'Water Conservation Financials & Resource ROI',
        text: `By utilizing closed-loop drip emitters and automatic rainwater capture, polyhouse operators reduce overall fresh water consumption by 65–80% compared to sprinkler or furrow irrigation. Furthermore, avoiding external water minimizes pump electricity and municipal tariff expenditures, paying back sensor-automation investments within 1.2 growing seasons.`
      }
    ]
  },
  decisionIntelligence: {
    title: 'Decision Intelligence Architecture',
    subtitle: 'Observe → Understand → Decide → Act → Explain',
    pipeline: [
      {
        step: '1. Observe (Sensors)',
        desc: 'Multi-point IoT probes sample ambient air temp, humidity, substrate moisture, and rain conductance at 1 Hz intervals.',
        badge: 'Telemetry Ingestion'
      },
      {
        step: '2. Understand (Agronomic Calibration)',
        desc: 'Sensor streams are compared in real-time against active crop & stage target envelopes (e.g., Tomato Vegetative: 21-27°C, 50-65% Moisture).',
        badge: 'Threshold Evaluation'
      },
      {
        step: '3. Decide (State-Machine Engine)',
        desc: 'Deterministic safety rules evaluate priorities (Rain safety override > Thermal ventilation > Irrigation water allocation).',
        badge: 'Rule Engine'
      },
      {
        step: '4. Act (Actuator Dispatch)',
        desc: 'Digital outputs command physical hardware: motorized vent rack-and-pinions open, rain diverters switch, drip pumps pulse.',
        badge: 'Cyber-Physical Execution'
      },
      {
        step: '5. Explain (Human Transparency)',
        desc: 'The system writes human-readable natural language justification to the audit log: "Triggered 12L irrigation because moisture hit 48%, used 100% rainwater."',
        badge: 'Explainable AI / Logic'
      }
    ]
  }
};
