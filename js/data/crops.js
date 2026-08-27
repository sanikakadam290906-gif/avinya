// Crop agronomy database with stages, thresholds, and educational metadata

export const CROPS = {
  Tomato: {
    id: 'Tomato',
    name: 'Tomato',
    botanicalName: 'Solanum lycopersicum',
    category: 'Solanaceous / Vine Crop',
    icon: '🍅',
    avatarBg: '#FEE2E2',
    accentColor: '#EF4444',
    description: 'High-value polyhouse crop sensitive to microclimate fluctuations, humidity extremes, and calcium-water balance.',
    defaultStage: 'Vegetative',
    stages: {
      Seedling: {
        name: 'Seedling',
        durationDays: 18,
        idealTemp: { min: 20, max: 24, optimal: 22, unit: '°C' },
        idealHumidity: { min: 65, max: 80, optimal: 72, unit: '%' },
        idealMoisture: { min: 60, max: 75, optimal: 68, unit: '%' },
        vpdRange: { min: 0.6, max: 0.9, unit: 'kPa' },
        dailyWaterRequirement: '0.8 - 1.2 L/m²',
        lightRequirement: '14-16 hours (200-300 μmol/m²/s)',
        nutrientFocus: 'High Phosphorus (P) for root development',
        vulnerability: 'Damping-off fungal pathogens and temperature shocks'
      },
      Vegetative: {
        name: 'Vegetative',
        durationDays: 30,
        idealTemp: { min: 21, max: 27, optimal: 24, unit: '°C' },
        idealHumidity: { min: 55, max: 75, optimal: 65, unit: '%' },
        idealMoisture: { min: 50, max: 65, optimal: 58, unit: '%' },
        vpdRange: { min: 0.8, max: 1.2, unit: 'kPa' },
        dailyWaterRequirement: '2.5 - 3.5 L/m²',
        lightRequirement: '14-16 hours (400-600 μmol/m²/s)',
        nutrientFocus: 'High Nitrogen (N) & balanced Potassium (K)',
        vulnerability: 'Excessive vegetative vigor causing low flowering later'
      },
      Flowering: {
        name: 'Flowering',
        durationDays: 25,
        idealTemp: { min: 20, max: 26, optimal: 23, unit: '°C' },
        idealHumidity: { min: 50, max: 70, optimal: 60, unit: '%' },
        idealMoisture: { min: 55, max: 70, optimal: 62, unit: '%' },
        vpdRange: { min: 0.9, max: 1.3, unit: 'kPa' },
        dailyWaterRequirement: '3.5 - 4.5 L/m²',
        lightRequirement: '12-14 hours (600-800 μmol/m²/s)',
        nutrientFocus: 'Elevated Potassium (K) and Calcium (Ca) for blossom set',
        vulnerability: 'Blossom drop if temperatures exceed 30°C or drop below 15°C'
      },
      Fruiting: {
        name: 'Fruiting',
        durationDays: 40,
        idealTemp: { min: 22, max: 28, optimal: 25, unit: '°C' },
        idealHumidity: { min: 50, max: 68, optimal: 58, unit: '%' },
        idealMoisture: { min: 55, max: 70, optimal: 64, unit: '%' },
        vpdRange: { min: 1.0, max: 1.4, unit: 'kPa' },
        dailyWaterRequirement: '4.5 - 6.0 L/m²',
        lightRequirement: '12-14 hours (700-900 μmol/m²/s)',
        nutrientFocus: 'High Potassium (K) to Calcium (Ca) ratio for fruit firmness',
        vulnerability: 'Blossom-end rot (calcium deficiency under irregular irrigation) and fruit splitting'
      }
    },
    knowledge: {
      requirements: 'Tomatoes require well-aerated substrates, stable root temperatures, and precise canopy airflow to maintain high photosynthetic efficiency and prevent foliar disease accumulation.',
      stageRequirements: 'During early vegetative growth, balanced canopy formation is prioritized. As plants transition into flowering and fruit-load, water uptake increases by over 120% and transpiration must be balanced with humidity ventilation.',
      irrigationConsiderations: 'Drip micro-irrigation is essential. Water stress during fruit sizing causes uneven growth and skin cracking; sudden moisture spikes after dry periods lead to fruit cracking.',
      environmentalConsiderations: 'Keep daytime VPD between 0.8 and 1.2 kPa. High humidity (>80%) inhibits pollination and stimulates Botrytis cinerea (gray mold). Low humidity (<40%) desiccates pollen.',
      stressResponses: 'Temperatures above 32°C halt fruit set and cause flower abortion. Moisture <45% triggers stomatal closure, reducing carbon assimilation and causing irreversible yield penalties.'
    }
  },
  Spinach: {
    id: 'Spinach',
    name: 'Spinach',
    botanicalName: 'Spinacia oleracea',
    category: 'Leafy Green / Cool Season',
    icon: '🥬',
    avatarBg: '#DCFCE7',
    accentColor: '#16A34A',
    description: 'Rapid-cycle leafy green requiring cooler microclimates, consistent high moisture, and lower light intensity to avoid premature bolting.',
    defaultStage: 'Vegetative',
    stages: {
      Seedling: {
        name: 'Seedling',
        durationDays: 10,
        idealTemp: { min: 14, max: 19, optimal: 17, unit: '°C' },
        idealHumidity: { min: 70, max: 85, optimal: 78, unit: '%' },
        idealMoisture: { min: 65, max: 80, optimal: 72, unit: '%' },
        vpdRange: { min: 0.5, max: 0.8, unit: 'kPa' },
        dailyWaterRequirement: '0.6 - 1.0 L/m²',
        lightRequirement: '12 hours (150-250 μmol/m²/s)',
        nutrientFocus: 'Mild balanced N-P-K with trace elements',
        vulnerability: 'Pythium root rot if drainage is poor'
      },
      Vegetative: {
        name: 'Vegetative',
        durationDays: 25,
        idealTemp: { min: 16, max: 21, optimal: 18, unit: '°C' },
        idealHumidity: { min: 60, max: 75, optimal: 68, unit: '%' },
        idealMoisture: { min: 60, max: 75, optimal: 66, unit: '%' },
        vpdRange: { min: 0.7, max: 1.0, unit: 'kPa' },
        dailyWaterRequirement: '2.0 - 2.8 L/m²',
        lightRequirement: '12 hours (250-400 μmol/m²/s)',
        nutrientFocus: 'High Nitrate-Nitrogen (NO3) for vibrant green foliage',
        vulnerability: 'Leaf tip burn and downy mildew under high relative humidity'
      },
      Flowering: {
        name: 'Flowering',
        durationDays: 14,
        idealTemp: { min: 15, max: 20, optimal: 18, unit: '°C' },
        idealHumidity: { min: 55, max: 70, optimal: 62, unit: '%' },
        idealMoisture: { min: 55, max: 70, optimal: 60, unit: '%' },
        vpdRange: { min: 0.8, max: 1.1, unit: 'kPa' },
        dailyWaterRequirement: '2.2 - 3.0 L/m²',
        lightRequirement: '12 hours (300-450 μmol/m²/s)',
        nutrientFocus: 'Reduced Nitrogen to retard bolting',
        vulnerability: 'Premature bolting renders crop commercially unsellable'
      },
      Fruiting: {
        name: 'Fruiting',
        durationDays: 12,
        idealTemp: { min: 15, max: 22, optimal: 19, unit: '°C' },
        idealHumidity: { min: 50, max: 65, optimal: 58, unit: '%' },
        idealMoisture: { min: 55, max: 65, optimal: 60, unit: '%' },
        vpdRange: { min: 0.8, max: 1.2, unit: 'kPa' },
        dailyWaterRequirement: '2.0 - 2.5 L/m²',
        lightRequirement: '10-12 hours (300-400 μmol/m²/s)',
        nutrientFocus: 'Seed hardening mineral balance',
        vulnerability: 'Rapid degradation of vegetative biomass'
      }
    },
    knowledge: {
      requirements: 'Spinach thrives in mild, humid conditions with continuous substrate aeration. It is susceptible to thermal stress, which instantly induces bolting (flowering stem elongation).',
      stageRequirements: 'Uniform soil moisture is paramount during active leaf production. Shading screens and active evaporative cooling/ventilation are deployed if ambient polyhouse temperatures breach 22°C.',
      irrigationConsiderations: 'Shallow root system requires high-frequency, low-volume drip pulses to maintain upper-root layer moisture without waterlogging the rhizosphere.',
      environmentalConsiderations: 'Optimal VPD is between 0.6 and 0.9 kPa. High nighttime humidity combined with low canopy air circulation significantly increases downy mildew (Peronospora effusa) pressure.',
      stressResponses: 'Temperatures >24°C cause bitter flavor compound accumulation and rapid bolting. Moisture drop <50% causes leaf wilt and unrecoverable leaf edge necrosis.'
    }
  },
  Chili: {
    id: 'Chili',
    name: 'Chili',
    botanicalName: 'Capsicum annuum',
    category: 'Solanaceous / Warm Season',
    icon: '🌶️',
    avatarBg: '#FEF3C7',
    accentColor: '#D97706',
    description: 'Warm-loving, high-transpiration crop requiring intense light, well-drained substrate, and tight pest/humidity monitoring.',
    defaultStage: 'Vegetative',
    stages: {
      Seedling: {
        name: 'Seedling',
        durationDays: 21,
        idealTemp: { min: 22, max: 27, optimal: 25, unit: '°C' },
        idealHumidity: { min: 65, max: 80, optimal: 70, unit: '%' },
        idealMoisture: { min: 55, max: 70, optimal: 62, unit: '%' },
        vpdRange: { min: 0.7, max: 1.0, unit: 'kPa' },
        dailyWaterRequirement: '1.0 - 1.5 L/m²',
        lightRequirement: '14 hours (250-350 μmol/m²/s)',
        nutrientFocus: 'Phosphorus and bio-stimulants for fibrous root growth',
        vulnerability: 'Cold soil shock below 18°C'
      },
      Vegetative: {
        name: 'Vegetative',
        durationDays: 35,
        idealTemp: { min: 23, max: 29, optimal: 26, unit: '°C' },
        idealHumidity: { min: 50, max: 70, optimal: 60, unit: '%' },
        idealMoisture: { min: 50, max: 65, optimal: 56, unit: '%' },
        vpdRange: { min: 0.9, max: 1.3, unit: 'kPa' },
        dailyWaterRequirement: '3.0 - 4.0 L/m²',
        lightRequirement: '14-16 hours (500-700 μmol/m²/s)',
        nutrientFocus: 'Balanced N-P-K with Magnesium (Mg) for deep green chlorophyll',
        vulnerability: 'Thrips and mite proliferation under low humidity'
      },
      Flowering: {
        name: 'Flowering',
        durationDays: 28,
        idealTemp: { min: 22, max: 28, optimal: 25, unit: '°C' },
        idealHumidity: { min: 50, max: 68, optimal: 58, unit: '%' },
        idealMoisture: { min: 50, max: 65, optimal: 58, unit: '%' },
        vpdRange: { min: 1.0, max: 1.4, unit: 'kPa' },
        dailyWaterRequirement: '4.0 - 5.2 L/m²',
        lightRequirement: '14 hours (600-800 μmol/m²/s)',
        nutrientFocus: 'High Boron (B) and Potassium (K) for flower viability',
        vulnerability: 'Flower abortion if nighttime temperatures remain >24°C or <15°C'
      },
      Fruiting: {
        name: 'Fruiting',
        durationDays: 45,
        idealTemp: { min: 24, max: 30, optimal: 27, unit: '°C' },
        idealHumidity: { min: 45, max: 65, optimal: 55, unit: '%' },
        idealMoisture: { min: 52, max: 68, optimal: 60, unit: '%' },
        vpdRange: { min: 1.1, max: 1.5, unit: 'kPa' },
        dailyWaterRequirement: '5.0 - 6.5 L/m²',
        lightRequirement: '14 hours (700-950 μmol/m²/s)',
        nutrientFocus: 'High Potassium (K) and Sulfur for capsaicin & color density',
        vulnerability: 'Sunscald on exposed fruit when canopy cover thins'
      }
    },
    knowledge: {
      requirements: 'Chili peppers demand high radiant thermal energy and strong canopy illumination. Waterlogged roots will asphyxiate rapidly, leading to instantaneous leaf chlorosis and root decay.',
      stageRequirements: 'During flowering and fruit set, excessive nitrogen causes flower shedding in favor of lush leaves. Potassium levels must be raised by 40% as soon as initial fruits begin swelling.',
      irrigationConsiderations: 'Slight deficit irrigation during late fruiting stage enhances capsaicin concentration (heat profile) and accelerates fruit ripening without degrading total marketable harvest weight.',
      environmentalConsiderations: 'Optimum relative humidity is 55-65%. Chili plants tolerate higher temperatures (up to 30°C) provided VPD is kept below 1.5 kPa through shade curtains and fogging.',
      stressResponses: 'Temperatures >32°C lead to poor pollen germination. Moisture <45% causes flower drop and fruit deformation. Sudden water shifts cause fruit wall cracking.'
    }
  }
};
