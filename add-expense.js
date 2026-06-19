// Add Expense Page Functionality
const AddExpense = {
    init() {
        this.updateQuickStats();
        this.setupForm();
        this.setupQuickAdd();
        this.loadRecentExpenses();
        this.setDefaultDate();
    },

    // Update quick stats
    updateQuickStats() {
        const expenses = ExpenseTracker.getExpenses();
        const budget = ExpenseTracker.getBudget();
        const today = new Date().toISOString().split('T')[0];
        const currentMonth = new Date().getMonth();
        
        // Calculate monthly spent
        const monthlyExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === currentMonth;
        });
        const monthlySpent = monthlyExpenses.reduce((total, expense) => total + expense.amount, 0);
        
        // Calculate today's spent
        const todayExpenses = expenses.filter(expense => expense.date === today);
        const todaySpent = todayExpenses.reduce((total, expense) => total + expense.amount, 0);
        
        // Calculate budget left
        const budgetLeft = Math.max(budget.amount - monthlySpent, 0);
        
        // Update UI
        document.getElementById('monthlySpent').textContent = ExpenseTracker.formatCurrency(monthlySpent);
        document.getElementById('todaySpent').textContent = ExpenseTracker.formatCurrency(todaySpent);
        document.getElementById('budgetLeft').textContent = ExpenseTracker.formatCurrency(budgetLeft);
        
        // Change color if over budget
        if (budgetLeft === 0) {
            document.getElementById('budgetLeft').style.color = '#FF6B6B';
        }
    },

    // Setup expense form
    setupForm() {
        const form = document.getElementById('expenseForm');
        const clearBtn = document.getElementById('clearForm');
        
        if (form) {
            form.addEventListener('submit', this.handleFormSubmit.bind(this));
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', this.clearForm.bind(this));
        }
        
        // Add input validation
        const amountInput = document.getElementById('expenseAmount');
        if (amountInput) {
            amountInput.addEventListener('input', this.validateAmount);
        }
    },

    // Handle form submission
    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = {
            category: document.getElementById('expenseCategory').value,
            amount: parseFloat(document.getElementById('expenseAmount').value),
            date: document.getElementById('expenseDate').value,
            time: document.getElementById('expenseTime').value,
            note: document.getElementById('expenseNote').value.trim()
        };
        
        // Validate form data
        if (!this.validateFormData(formData)) {
            return;
        }
        
        // Create expense object
        const expense = {
            id: Date.now(),
            category: formData.category,
            amount: formData.amount,
            date: formData.date,
            time: formData.time,
            note: formData.note || `${formData.category} expense`
        };
        
        // Save expense
        const expenses = ExpenseTracker.getExpenses();
        expenses.push(expense);
        ExpenseTracker.saveExpenses(expenses);
        
        // Show success modal
        this.showSuccessModal();
        
        // Update stats and recent expenses
        this.updateQuickStats();
        this.loadRecentExpenses();
        
        // Clear form
        this.clearForm();
    },

    // Validate form data
    validateFormData(data) {
        if (!data.category) {
            ExpenseTracker.showToast('Please select a category', 'warning');
            return false;
        }
        
        if (!data.amount || data.amount <= 0) {
            ExpenseTracker.showToast('Please enter a valid amount', 'warning');
            return false;
        }
        
        if (!data.date) {
            ExpenseTracker.showToast('Please select a date', 'warning');
            return false;
        }
        
        // Check if date is not in future
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        
        if (selectedDate > today) {
            ExpenseTracker.showToast('Date cannot be in the future', 'warning');
            return false;
        }
        
        return true;
    },

    // Validate amount input
    validateAmount(e) {
        const value = e.target.value;
        if (value < 0) {
            e.target.value = 0;
        }
        if (value > 1000000) {
            e.target.value = 1000000;
            ExpenseTracker.showToast('Maximum amount is ₹10,00,000', 'warning');
        }
    },

    // Clear form
    clearForm() {
        document.getElementById('expenseForm').reset();
        this.setDefaultDate();
    },

    // Set default date to today
    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('expenseDate').value = today;
    },

    // Setup quick add buttons
    setupQuickAdd() {
        const quickAddBtns = document.querySelectorAll('.quick-add-btn');
        
        quickAddBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                const amount = btn.dataset.amount;
                
                // Fill form with quick add data
                document.getElementById('expenseCategory').value = category;
                document.getElementById('expenseAmount').value = amount;
                
                // Focus on note field
                document.getElementById('expenseNote').focus();
                
                // Add visual feedback
                btn.classList.add('btn-primary');
                btn.classList.remove('btn-outline-primary');
                
                setTimeout(() => {
                    btn.classList.remove('btn-primary');
                    btn.classList.add('btn-outline-primary');
                }, 200);
            });
        });
    },

    // Load recent expenses
    loadRecentExpenses() {
        const expenses = ExpenseTracker.getExpenses();
        const recentExpenses = expenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);
        
        const container = document.getElementById('recentExpenses');
        
        if (recentExpenses.length === 0) {
            container.innerHTML = '<p class="text-muted text-center">No recent expenses found.</p>';
            return;
        }
        
        const expensesHTML = recentExpenses.map(expense => `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div>
                    <div class="fw-medium">${expense.category}</div>
                    <small class="text-muted">${ExpenseTracker.formatDate(expense.date)}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">${ExpenseTracker.formatCurrency(expense.amount)}</div>
                    <small class="text-muted">${expense.note}</small>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = expensesHTML;
    },

    // Show success modal
    showSuccessModal() {
        const modal = new bootstrap.Modal(document.getElementById('successModal'));
        modal.show();
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    ExpenseTracker.init();
    AddExpense.init();
});
