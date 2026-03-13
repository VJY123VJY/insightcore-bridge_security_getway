const fs = require('fs-extra');
const path = require('path');

const LOG_FILE = path.join(__dirname, '../../telemetry/audit.log');

/**
 * Truth Levels:
 * 0 - Invalid schema
 * 1 - Cryptographically valid
 * 2 - Schema + contract valid
 * 3 - Cross-service consistent
 * 4 - Fully committed & persisted
 */

const TRUTH_LEVELS = {
  SCHEMA_INVALID: 0,
  CRYPTO_VALID: 1,
  CONTRACT_VALID: 2,
  CROSS_SERVICE_CONSISTENT: 3,
  FULLY_COMMITTED: 4
};

async function logTelemetry(entry) {
  const telemetryEntry = {
    timestamp: new Date().toISOString(),
    ...entry,
    immutable: true // Marker for append-only discipline
  };

  // Ensure telemetry is append-only
  await fs.ensureDir(path.dirname(LOG_FILE));
  await fs.appendFile(LOG_FILE, JSON.stringify(telemetryEntry) + '\n');
  
  console.log(`[TELEMETRY] Truth Level ${entry.truth_level} - Hash: ${entry.payload_hash}`);
}

module.exports = {
  logTelemetry,
  TRUTH_LEVELS
};
