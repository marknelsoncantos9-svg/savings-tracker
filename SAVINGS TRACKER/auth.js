// auth.js - Authentication helper for Daily Savings Tracker

const Auth = {
    // Check if user is logged in
    isLoggedIn() {
        return localStorage.getItem('currentSavingsUser') !== null;
    },
    
    // Get current user
    getCurrentUser() {
        const user = localStorage.getItem('currentSavingsUser');
        return user ? JSON.parse(user) : null;
    },
    
    // Get user ID
    getUserId() {
        const user = this.getCurrentUser();
        return user ? user.id : null;
    },
    
    // Get user's savings key
    getUserSavingsKey() {
        const userId = this.getUserId();
        return userId ? `savings_${userId}` : null;
    },
    
    // Get user's savings data
    getUserSavings() {
        const key = this.getUserSavingsKey();
        if (!key) return [];
        
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },
    
    // Save user's savings data
    saveUserSavings(savings) {
        const key = this.getUserSavingsKey();
        if (key) {
            localStorage.setItem(key, JSON.stringify(savings));
            return true;
        }
        return false;
    },
    
    // Logout user
    logout() {
        localStorage.removeItem('currentSavingsUser');
        window.location.href = 'auth.html';
    },
    
    // Redirect to login if not logged in
    requireLogin() {
        if (!this.isLoggedIn()) {
            window.location.href = 'auth.html';
            return false;
        }
        return true;
    },
    
    // Get user's monthly goal key
    getUserGoalKey() {
        const userId = this.getUserId();
        return userId ? `goal_${userId}` : null;
    },
    
    // Get user's monthly goal
    getUserGoal() {
        const key = this.getUserGoalKey();
        if (!key) return 0;
        
        const goal = localStorage.getItem(key);
        return goal ? parseFloat(goal) : 0;
    },
    
    // Save user's monthly goal
    saveUserGoal(goal) {
        const key = this.getUserGoalKey();
        if (key) {
            localStorage.setItem(key, goal.toString());
            return true;
        }
        return false;
    }
};