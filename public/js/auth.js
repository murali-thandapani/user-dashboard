class AuthModule {
    constructor(apiBaseUrl) {
        this.apiBaseUrl = apiBaseUrl;
        this.token = localStorage.getItem('token');
        this.user = JSON.parse(localStorage.getItem('user') || 'null');
    }

    initializeEventListeners() {
        // Login form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Register form
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Toggle between login and register
        document.getElementById('show-register').addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegister();
        });

        document.getElementById('show-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.showLogin();
        });

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.handleLogout();
        });
    }

    checkAuthStatus() {
        if (this.token && this.user) {
            return true;
        } else {
            this.showLogin();
            return false;
        }
    }

    showLogin() {
        document.getElementById('login-container').classList.remove('hidden');
        document.getElementById('register-container').classList.add('hidden');
        document.getElementById('dashboard').classList.add('hidden');
    }

    showRegister() {
        document.getElementById('register-container').classList.remove('hidden');
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('dashboard').classList.add('hidden');
    }

    showDashboard() {
        document.getElementById('dashboard').classList.remove('hidden');
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('register-container').classList.add('hidden');
        
        if (this.user) {
            document.getElementById('welcome-user').textContent = `Welcome, ${this.user.username}!`;
        }
    }

    async handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const messageEl = document.getElementById('login-message');

        try {
            const response = await fetch(`${this.apiBaseUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (response.ok) {
                this.token = data.token;
                this.user = data.user;
                localStorage.setItem('token', this.token);
                localStorage.setItem('user', JSON.stringify(this.user));
                
                messageEl.textContent = 'Login successful!';
                messageEl.className = 'message success';
                
                setTimeout(() => {
                    this.showDashboard();
                    // Trigger dashboard initialization
                    if (window.dashboardModule) {
                        window.dashboardModule.initialize();
                    }
                }, 1000);
            } else {
                messageEl.textContent = data.message || 'Login failed';
                messageEl.className = 'message error';
            }
        } catch (error) {
            messageEl.textContent = 'Network error. Please try again.';
            messageEl.className = 'message error';
            console.error('Login error:', error);
        }
    }

    async handleRegister() {
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const messageEl = document.getElementById('register-message');

        try {
            const response = await fetch(`${this.apiBaseUrl}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                this.token = data.token;
                this.user = data.user;
                localStorage.setItem('token', this.token);
                localStorage.setItem('user', JSON.stringify(this.user));
                
                messageEl.textContent = 'Registration successful!';
                messageEl.className = 'message success';
                
                setTimeout(() => {
                    this.showDashboard();
                    // Trigger dashboard initialization
                    if (window.dashboardModule) {
                        window.dashboardModule.initialize();
                    }
                }, 1000);
            } else {
                messageEl.textContent = data.message || 'Registration failed';
                messageEl.className = 'message error';
            }
        } catch (error) {
            messageEl.textContent = 'Network error. Please try again.';
            messageEl.className = 'message error';
            console.error('Registration error:', error);
        }
    }

    handleLogout() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.showLogin();
    }

    getToken() {
        return this.token;
    }

    getUser() {
        return this.user;
    }
}
