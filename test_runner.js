const { spawn } = require('child_process');
const axios = require('axios');

const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

async function runTests() {
    console.log('\n--- STARTING CONTRACT GUARDIAN VALIDATION ---\n');

    try {
        console.log('Test 1: Sending missing payload fields...');
        await axios.post(`${BASE_URL}/ingress`, {
            contract_version: 'STACK_CONTRACT_v1.0',
            payload: { action: 'READ' }
        });
    } catch (err) {
        console.log('Result: Expected Rejection (Truth Level 0)');
        console.log('Response:', err.response ? err.response.data : err.message);
    }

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
        console.log('Result: FAILED', err.response ? err.response.data : err.message);
    }

    console.log('\n--- VALIDATION COMPLETE ---\n');
}

console.log('Starting Contract Guardian Server in the background...');
const server = spawn('node', ['src/index.js'], { stdio: 'inherit' });

// Wait a brief moment for the server to start listening
setTimeout(async () => {
    await runTests();
    console.log('Shutting down server...');
    server.kill();
    process.exit(0);
}, 2000);
