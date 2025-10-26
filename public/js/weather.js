class WeatherModule {
    constructor(apiBaseUrl, token) {
        this.apiBaseUrl = apiBaseUrl;
        this.token = token;
    }

    async loadWeatherData() {
        const weatherGrid = document.getElementById('weather-grid');
        weatherGrid.innerHTML = '<div class="loading">Loading weather data...</div>';

        try {
            const response = await fetch(`${this.apiBaseUrl}/weather`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch weather data');
            }

            const weatherData = await response.json();
            this.displayWeatherData(weatherData);
        } catch (error) {
            console.error('Weather data error:', error);
            weatherGrid.innerHTML = '<div class="message error">Failed to load weather data. Please try again later.</div>';
        }
    }

    displayWeatherData(weatherData) {
        const weatherGrid = document.getElementById('weather-grid');
        
        if (!weatherData || weatherData.length === 0) {
            weatherGrid.innerHTML = '<div class="message error">No weather data available.</div>';
            return;
        }

        weatherGrid.innerHTML = weatherData.map(city => `
            <div class="weather-card">
                <div class="weather-header">
                    <div>
                        <div class="city-name">${city.city}</div>
                        <div class="country-name">${city.country}</div>
                    </div>
                    <div class="weather-icon">🌤️</div>
                </div>
                <div class="weather-main">
                    <div class="temperature">${Math.round(city.temperature)}°C</div>
                    <div class="description">${city.description}</div>
                </div>
                <div class="weather-details">
                    <div class="detail-item">
                        <div class="detail-label">Humidity</div>
                        <div class="detail-value">${city.humidity}%</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Wind Speed</div>
                        <div class="detail-value">${city.windSpeed} m/s</div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}
