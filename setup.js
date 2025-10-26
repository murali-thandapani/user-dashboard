const fs = require('fs');
const path = require('path');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
    const envContent = `PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENWEATHER_API_KEY=your-openweather-api-key-here`;
    
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file');
}

console.log('🎉 Setup complete!');
console.log('');
console.log('📋 Next steps:');
console.log('1. Install dependencies: npm install');
console.log('2. (Optional) Get a free API key from https://openweathermap.org/api');
console.log('3. Update the OPENWEATHER_API_KEY in .env file (or leave as is for demo data)');
console.log('4. Start the server: npm start');
console.log('5. Open http://localhost:3000 in your browser');
console.log('');
console.log('👤 Test credentials:');
console.log('Username: admin, Password: admin123');
console.log('Username: user1, Password: password123');
console.log('Username: user2, Password: password123');