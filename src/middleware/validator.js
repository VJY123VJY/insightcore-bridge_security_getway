const Ajv = require('ajv');
const crypto = require('crypto');
const contractSchema = require('../contracts/v1.0.json');
const { logTelemetry, TRUTH_LEVELS } = require('../services/telemetry');

const ajv = new Ajv({ allErrors: true });
const validate = ajv.compile(contractSchema);

function getPayloadHash(payload) {
    return crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

async function ingressLock(req, res, next) {
    const payload = req.body;
    const payloadHash = getPayloadHash(payload);

    // 1. Check for contract_version field
    if (!payload.contract_version) {
        await logTelemetry({
            truth_level: TRUTH_LEVELS.SCHEMA_INVALID,
            payload_hash: payloadHash,
            error: 'Missing contract_version'
        });
        return res.status(400).json({ error: 'Contract version required' });
    }

    // 2. Validate against frozen STACK_CONTRACT_v1.0
    const valid = validate(payload);

    if (!valid) {
        await logTelemetry({
            truth_level: TRUTH_LEVELS.SCHEMA_INVALID,
            payload_hash: payloadHash,
            errors: validate.errors
        });
        return res.status(400).json({
            error: 'Schema violation',
            details: validate.errors
        });
    }

    // 3. Truth Level 2 - Schema + contract valid
    req.payloadHash = payloadHash;
    req.truthLevel = TRUTH_LEVELS.CONTRACT_VALID;

    next();
}

module.exports = { ingressLock };
