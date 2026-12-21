import 'dotenv/config';

function positiveSetting(name, fallback) {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isFinite(value) || value <= 0) throw new Error(`Invalid setting: ${name}`);
  return value;
}

export const config = {
  port: positiveSetting('PORT', 3000),
  host: process.env.HOST || '127.0.0.1',
  databaseUrl: process.env.DATABASE_URL,
  demoMode: process.env.DEMO_MODE !== 'false'
};

export const thresholds = Object.freeze({
  moistureMin: positiveSetting('ANALYSIS_MOISTURE_MIN', 20),
  moistureMax: positiveSetting('ANALYSIS_MOISTURE_MAX', 65),
  phMin: positiveSetting('ANALYSIS_PH_MIN', 5.5),
  phMax: positiveSetting('ANALYSIS_PH_MAX', 8),
  staleHours: positiveSetting('ANALYSIS_STALE_HOURS', 72),
  moistureDelta: positiveSetting('ANALYSIS_MOISTURE_DELTA', 15),
  temperatureDelta: positiveSetting('ANALYSIS_TEMPERATURE_DELTA', 10),
  phDelta: positiveSetting('ANALYSIS_PH_DELTA', 1)
});

if (thresholds.moistureMin >= thresholds.moistureMax || thresholds.phMin >= thresholds.phMax) {
  throw new Error('Analysis threshold minimum must be below maximum');
}
