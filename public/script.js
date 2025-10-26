// Main Application Controller
class UserDashboard {
    constructor() {
        this.apiBaseUrl = 'http://localhost:3000/api';
        this.authModule = new AuthModule(this.apiBaseUrl);
        this.dashboardModule = null;
        
        this.initialize();
    }

    initialize() {
        this.authModule.initializeEventListeners();
        
        if (this.authModule.checkAuthStatus()) {
            this.initializeDashboard();
        }
    }

    initializeDashboard() {
        this.dashboardModule = new DashboardModule(this.apiBaseUrl, this.authModule);
        this.dashboardModule.initialize();
        
        // Make modules globally accessible for onclick handlers
        window.userModule = this.dashboardModule.userModule;
        window.dashboardModule = this.dashboardModule;
    }
}

// Initialize the application when the DOM is loaded
let userDashboard;
document.addEventListener('DOMContentLoaded', () => {
    userDashboard = new UserDashboard();
});