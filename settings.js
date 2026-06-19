// Settings specific functionality
const Settings = {
    init() {
        this.loadCurrentSettings();
        this.setupEventListeners();
    },

    // Load current settings
    loadCurrentSettings() {
        // Load theme setting
        const currentTheme = localStorage.getItem('theme') || 'light';
        const themeToggle = document.getElementById('settingsThemeToggle');
        if (themeToggle) {
            themeToggle.checked = currentTheme === 'dark';
        }

        // Load current budget
        const currentBudget = ExpenseTracker.getBudget();
        document.getElementById('currentBudgetDisplay').textContent = ExpenseTracker.formatCurrency(currentBudget.amount);
        document.getElementById('settingsBudgetAmount').value = currentBudget.amount;
    },

    // Setup event listeners
    setupEventListeners() {
        // Theme toggle in settings
        const settingsThemeToggle = document.getElementById('settingsThemeToggle');
        if (settingsThemeToggle) {
            settingsThemeToggle.addEventListener('change', this.toggleTheme.bind(this));
        }

        // Save budget button
        const saveBudgetBtn = document.getElementById('saveSettingsBudget');
        if (saveBudgetBtn) {
            saveBudgetBtn.addEventListener('click', this.saveBudget.bind(this));
        }

        // Export data button
        const exportBtn = document.getElementById('exportDataBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', this.exportData.bind(this));
        }

        // Reset data button
        const resetBtn = document.getElementById('confirmResetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', this.resetAllData.bind(this));
        }
    },

    // Toggle theme
    toggleTheme() {
        const themeToggle = document.getElementById('settingsThemeToggle');
        const newTheme = themeToggle.checked ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        ExpenseTracker.applyTheme();

        // Also update the main theme toggle if it exists
        const mainThemeToggle = document.getElementById('themeToggle');
        if (mainThemeToggle) {
            mainThemeToggle.checked = themeToggle.checked;
        }

        ExpenseTracker.showToast(`Switched to ${newTheme} mode`);
    },

    // Save budget
    saveBudget() {
        const budgetAmount = document.getElementById('settingsBudgetAmount').value;

        if (budgetAmount && budgetAmount > 0) {
            const budget = {
                amount: parseFloat(budgetAmount),
                month: new Date().getMonth()
            };

            ExpenseTracker.saveBudget(budget);
            document.getElementById('currentBudgetDisplay').textContent = ExpenseTracker.formatCurrency(budget.amount);

            ExpenseTracker.showToast('Budget updated successfully!');
        } else {
            ExpenseTracker.showToast('Please enter a valid budget amount', 'warning');
        }
    },

    // Export data
    exportData() {
        const data = {
            expenses: ExpenseTracker.getExpenses(),
            budget: ExpenseTracker.getBudget(),
            theme: localStorage.getItem('theme'),
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `expense-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        ExpenseTracker.showToast('Data exported successfully!');
    },

    // Reset all data
    resetAllData() {
        // Clear all localStorage data
        localStorage.removeItem('expenses');
        localStorage.removeItem('budget');
        localStorage.removeItem('theme');

        // Reset to defaults
        ExpenseTracker.initializeData();

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('resetConfirmModal'));
        modal.hide();

        // Update UI
        this.loadCurrentSettings();

        // Show success message
        ExpenseTracker.showToast('All data has been reset successfully!');

        // Optional: Reload page to ensure clean state
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    }
};

// Initialize settings when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    ExpenseTracker.init();
    Settings.init();
});
