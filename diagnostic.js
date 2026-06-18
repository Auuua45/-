const db = require('./backend/database/db');

db.all('SELECT * FROM cpus LIMIT 5', (err, rows) => {
    if (err) {
        console.error('Error:', err);
        process.exit(1);
    }
    console.log('CPUs Found:', rows.length);
    console.log(rows);

    db.all('SELECT * FROM builds WHERE is_public = 1', (err, rows) => {
        if (err) {
            console.error('Error:', err);
            process.exit(1);
        }
        console.log('Public Builds Found:', rows.length);
        console.log(rows);
        process.exit(0);
    });
});
