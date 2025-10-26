class DashboardModule {
    constructor(apiBaseUrl, authModule) {
        this.apiBaseUrl = apiBaseUrl;
        this.authModule = authModule;
        this.weatherModule = null;
        this.userModule = null;
    }

    initialize() {
        this.weatherModule = new WeatherModule(this.apiBaseUrl, this.authModule.getToken());
        this.userModule = new UserModule(this.apiBaseUrl, this.authModule.getToken(), this.authModule.getUser());
        
        this.initializeEventListeners();
        this.showWeatherSection();
    }

    initializeEventListeners() {
        // Navigation tabs
        document.getElementById('weather-tab').addEventListener('click', () => {
            this.showWeatherSection();
        });

        document.getElementById('users-tab').addEventListener('click', () => {
            this.showUsersSection();
        });

        // User management
        document.getElementById('add-user-btn').addEventListener('click', () => {
            this.userModule.openUserModal();
        });

        document.getElementById('close-modal').addEventListener('click', () => {
            this.userModule.closeUserModal();
        });

        document.getElementById('cancel-user').addEventListener('click', () => {
            this.userModule.closeUserModal();
        });

        document.getElementById('user-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.userModule.handleUserSubmit();
        });

        // Close modal when clicking outside
        document.getElementById('user-modal').addEventListener('click', (e) => {
            if (e.target.id === 'user-modal') {
                this.userModule.closeUserModal();
            }
        });
    }

    showWeatherSection() {
        document.getElementById('weather-section').classList.remove('hidden');
        document.getElementById('users-section').classList.add('hidden');
        
        document.getElementById('weather-tab').classList.add('active');
        document.getElementById('users-tab').classList.remove('active');
        
        // Load weather data
        if (this.weatherModule) {
            this.weatherModule.loadWeatherData();
        }
    }

    showUsersSection() {
        document.getElementById('weather-section').classList.add('hidden');
        document.getElementById('users-section').classList.remove('hidden');
        
        document.getElementById('weather-tab').classList.remove('active');
        document.getElementById('users-tab').classList.add('active');
        
        // Load users data
        if (this.userModule) {
            this.userModule.loadUsers();
        }
    }
}
