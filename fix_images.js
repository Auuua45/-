const db = require('./backend/database/db');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generatePlaceholders() {
    const uploadsDir = path.join(__dirname, 'backend', 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

    const placeholderPath = path.join(uploadsDir, 'placeholder.webp');

    // Create one generic placeholder
    await sharp({
        create: {
            width: 200,
            height: 200,
            channels: 4,
            background: { r: 50, g: 50, b: 50, alpha: 1 }
        }
    }).webp().toFile(placeholderPath);

    const tables = ['cpus', 'gpus', 'motherboards', 'ram', 'storage', 'psus', 'cases', 'cooling', 'peripherals', 'games'];

    for (const table of tables) {
        db.all(`SELECT image_url FROM ${table} WHERE image_url IS NOT NULL`, [], (err, rows) => {
            if (err) return;
            rows.forEach(row => {
                const fileName = path.basename(row.image_url);
                const filePath = path.join(uploadsDir, fileName);
                if (!fs.existsSync(filePath)) {
                    fs.copyFileSync(placeholderPath, filePath);
                    console.log(`Created placeholder for ${fileName}`);
                }
            });
        });
    }
}

generatePlaceholders();
