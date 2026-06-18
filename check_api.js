const axios = require('axios');

async function check() {
    try {
        const res = await axios.get('http://localhost:5001/api/components/cpus');
        console.log('Keys in response data:', Object.keys(res.data));
        console.log('Total:', res.data.total);
        console.log('Is data an array?', Array.isArray(res.data.data));
        console.log('Data length:', res.data.data ? res.data.data.length : 'N/A');
    } catch (e) {
        console.error('Error:', e.message);
    }
}

check();
