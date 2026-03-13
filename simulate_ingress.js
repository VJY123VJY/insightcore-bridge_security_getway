const axios = require('axios');

async function testGuardian() {
    const BASE_URL = 'http://localhost:3000';

    console.log('--- STARTING CONTRACT GUARDIAN VALIDATION ---\n');

    // Test 1: Malformed Schema (Missing Field)
    try {
        console.log('Test 1: Sending missing payload fields...');
        await axios.post(`${BASE_URL}/ingress`, {
            contract_version: 'STACK_CONTRACT_v1.0',
            payload: { action: 'READ' } // Missing user_id, resource
        });
    } catch (err) {
        console.log('Result: Expected Rejection (Truth Level 0)');
        console.log('Response:', err.response ? err.response.data : err.message);
    }

    // Test 2: Invalid Version
    try {
        console.log('\nTest 2: Sending wrong contract version...');
        await axios.post(`${BASE_URL}/ingress`, {
            contract_version: 'STACK_CONTRACT_v0.5-legacy',
            payload: { action: 'READ', user_id: '123', resource: 'CORE' },
            signature: 'VALID_SIG'
        });
    } catch (err) {
        console.log('Result: Expected Rejection (Truth Level 0)');
        console.log('Response:', err.response ? err.response.data : err.message);
    }

    // Test 3: Successful Validation
    try {
        console.log('\nTest 3: Sending valid contract payload...');
        const res = await axios.post(`${BASE_URL}/ingress`, {
            contract_version: 'STACK_CONTRACT_v1.0',
            payload: {
                action: 'IDENTIFY',
                user_id: 'USER_88',
                resource: 'VAULT_7',
                metadata: { source: 'bridge-ingress' }
            },
            signature: 'CRYPTO_SIG_889900'
        });
        console.log('Result: SUCCESS (Truth Level 4)');
        console.log('Response:', res.data);
    } catch (err) {
        console.log('Result: FAILED', err.message);
    }

    console.log('\n--- VALIDATION COMPLETE ---');
}

testGuardian();
