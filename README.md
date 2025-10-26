# User Dashboard with Authentication & Weather

A modern web application featuring user authentication with SQLite database and weather information display.

## 🚀 Features

- **User Authentication**: Secure login/register system with JWT tokens
- **SQLite Database**: Local database for user credential storage
- **Weather Dashboard**: Real-time weather information for multiple cities
- **Responsive Design**: Modern, mobile-friendly interface
- **Security**: Password hashing with bcrypt, JWT authentication

## 🛠️ Tech Stack

- **Backend**: Node.js with Express
- **Database**: SQLite3
- **Authentication**: JWT + bcrypt
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Weather API**: OpenWeatherMap (with fallback demo data)

## 📦 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd "D:\Projects\user-dashboard"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the setup script:**
   ```bash
   node setup.js
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 🔑 Default Test Accounts

The application comes with pre-configured test accounts:

| Username | Password | Email |
|----------|----------|-------|
| admin    | admin123 | admin@example.com |
| user1    | password123 | user1@example.com |
| user2    | password123 | user2@example.com |

## 🌤️ Weather API Setup (Optional)

For real weather data, get a free API key from [OpenWeatherMap](https://openweathermap.org/api):

1. Sign up for a free account
2. Get your API key
3. Update the `.env` file:
   ```
   OPENWEATHER_API_KEY=your-actual-api-key-here
   ```

**Note**: Without an API key, the app will display demo weather data.

## 📁 Project Structure

```
user-dashboard/
├── public/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # CSS styles
│   └── script.js           # Frontend JavaScript
├── server.js               # Express server
├── package.json            # Dependencies
├── .env                    # Environment variables
├── users.db                # SQLite database (created automatically)
└── README.md               # This file
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- SQL injection protection
- CORS enabled for cross-origin requests
- Input validation and sanitization

## 🌐 API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/weather` - Weather data (requires authentication)
- `GET /api/profile` - User profile (requires authentication)

## 🎨 Features Overview

### Authentication System
- User registration with email validation
- Secure login with credential verification
- JWT token-based session management
- Automatic token storage in localStorage

### Weather Dashboard
- Displays weather for 6 major cities
- Real-time temperature, humidity, and wind speed
- Beautiful card-based grid layout
- Responsive design for all screen sizes

### User Experience
- Modern, clean interface
- Smooth animations and transitions
- Loading states and error handling
- Mobile-responsive design

## 🚀 Getting Started

1. Run the setup: `node setup.js`
2. Install dependencies: `npm install`
3. Start server: `npm start`
4. Open: `http://localhost:3000`
5. Login with test credentials or register a new account

## 🔧 Development

For development with auto-restart:
```bash
npm run dev
```

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.