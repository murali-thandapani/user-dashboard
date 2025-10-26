class UserModule {
    constructor(apiBaseUrl, token, currentUser) {
        this.apiBaseUrl = apiBaseUrl;
        this.token = token;
        this.currentUser = currentUser;
        this.editingUserId = null;
    }

    async loadUsers() {
        const usersLoading = document.getElementById('users-loading');
        const usersTable = document.getElementById('users-table');
        const usersTableBody = document.getElementById('users-table-body');

        usersLoading.classList.remove('hidden');
        usersTable.classList.add('hidden');

        try {
            const response = await fetch(`${this.apiBaseUrl}/users`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const users = await response.json();
            this.displayUsers(users);
        } catch (error) {
            console.error('Users loading error:', error);
            usersLoading.innerHTML = '<div class="message error">Failed to load users. Please try again later.</div>';
        }
    }

    displayUsers(users) {
        const usersLoading = document.getElementById('users-loading');
        const usersTable = document.getElementById('users-table');
        const usersTableBody = document.getElementById('users-table-body');

        usersLoading.classList.add('hidden');
        usersTable.classList.remove('hidden');

        if (!users || users.length === 0) {
            usersTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #666;">No users found</td></tr>';
            return;
        }

        usersTableBody.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-small btn-edit" onclick="userModule.editUser(${user.id})">Edit</button>
                        <button class="btn-small btn-delete" onclick="userModule.deleteUser(${user.id})" 
                                ${user.id === this.currentUser.id ? 'disabled' : ''}>Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    openUserModal(userId = null) {
        this.editingUserId = userId;
        const modal = document.getElementById('user-modal');
        const modalTitle = document.getElementById('modal-title');
        const passwordInput = document.getElementById('modal-password');
        const passwordHelp = document.getElementById('password-help');

        if (userId) {
            modalTitle.textContent = 'Edit User';
            passwordInput.required = false;
            passwordHelp.style.display = 'block';
            this.loadUserForEdit(userId);
        } else {
            modalTitle.textContent = 'Add User';
            passwordInput.required = true;
            passwordHelp.style.display = 'none';
            this.clearUserForm();
        }

        modal.classList.remove('hidden');
    }

    closeUserModal() {
        const modal = document.getElementById('user-modal');
        modal.classList.add('hidden');
        this.editingUserId = null;
        this.clearUserForm();
    }

    clearUserForm() {
        document.getElementById('modal-username').value = '';
        document.getElementById('modal-email').value = '';
        document.getElementById('modal-password').value = '';
        document.getElementById('user-modal-message').textContent = '';
        document.getElementById('user-modal-message').className = 'message';
    }

    async loadUserForEdit(userId) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/users/${userId}`, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch user');
            }

            const user = await response.json();
            document.getElementById('modal-username').value = user.username;
            document.getElementById('modal-email').value = user.email;
        } catch (error) {
            console.error('Error loading user:', error);
            this.showUserModalMessage('Failed to load user data', 'error');
        }
    }

    async editUser(userId) {
        this.openUserModal(userId);
    }

    async deleteUser(userId) {
        if (userId === this.currentUser.id) {
            alert('Cannot delete your own account');
            return;
        }

        if (!confirm('Are you sure you want to delete this user?')) {
            return;
        }

        try {
            const response = await fetch(`${this.apiBaseUrl}/users/${userId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                },
            });

            const data = await response.json();

            if (response.ok) {
                this.loadUsers(); // Refresh the users list
            } else {
                alert(data.message || 'Failed to delete user');
            }
        } catch (error) {
            console.error('Delete user error:', error);
            alert('Failed to delete user. Please try again.');
        }
    }

    async handleUserSubmit() {
        const username = document.getElementById('modal-username').value;
        const email = document.getElementById('modal-email').value;
        const password = document.getElementById('modal-password').value;

        if (!username || !email) {
            this.showUserModalMessage('Username and email are required', 'error');
            return;
        }

        if (!this.editingUserId && !password) {
            this.showUserModalMessage('Password is required for new users', 'error');
            return;
        }

        try {
            let response;
            const userData = { username, email };
            
            if (password) {
                userData.password = password;
            }

            if (this.editingUserId) {
                // Update existing user
                response = await fetch(`${this.apiBaseUrl}/users/${this.editingUserId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`,
                    },
                    body: JSON.stringify(userData),
                });
            } else {
                // Create new user
                response = await fetch(`${this.apiBaseUrl}/users`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.token}`,
                    },
                    body: JSON.stringify(userData),
                });
            }

            const data = await response.json();

            if (response.ok) {
                this.showUserModalMessage(data.message || 'User saved successfully', 'success');
                setTimeout(() => {
                    this.closeUserModal();
                    this.loadUsers(); // Refresh the users list
                }, 1000);
            } else {
                this.showUserModalMessage(data.message || 'Failed to save user', 'error');
            }
        } catch (error) {
            console.error('User submit error:', error);
            this.showUserModalMessage('Network error. Please try again.', 'error');
        }
    }

    showUserModalMessage(message, type) {
        const messageEl = document.getElementById('user-modal-message');
        messageEl.textContent = message;
        messageEl.className = `message ${type}`;
    }
}
