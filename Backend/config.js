const fs = require('fs');

// Read config.json
const rawConfig = fs.readFileSync('config.json');
const configs = JSON.parse(rawConfig);

// Choose environment
const env = process.env.NODE_ENV || "development";  // default to development
const config = configs[env];

module.exports = config;
