const http = require('http');

http.get('http://localhost:5001/api/components/cpus', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            console.log('Keys in response data:', Object.keys(json));
            console.log('Total:', json.total);
            console.log('Is data an array?', Array.isArray(json.data));
            console.log('Data length:', json.data ? json.data.length : 'N/A');
        } catch (e) {
            console.error('Error parsing JSON:', e.message);
            console.log('Raw data:', data);
        }
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
