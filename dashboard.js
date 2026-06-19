// Dashboard specific functionality
const Dashboard = {
    charts: {},

    init() {
        this.updateStats();
        this.generateSmartInsight();
        this.initializeCharts();
        this.setupBudgetModal();
        this.addAnimations();

        // Event Listener for AI Prediction
        const predictBtn = document.getElementById('getPredictionBtn');
        if (predictBtn) {
            predictBtn.addEventListener('click', () => this.fetchPrediction());
        }

        // Event Listener for CSV Export
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportToCSV());
        }
    },

    // Export All Expenses to CSV
    exportToCSV() {
        const expenses = ExpenseTracker.getExpenses();

        if (expenses.length === 0) {
            ExpenseTracker.showToast('No expenses to export', 'warning');
            return;
        }

        const headers = ['Date', 'Category', 'Amount', 'Note'];
        const rows = expenses.map(e => [
            e.date,
            e.category,
            e.amount,
            `"${(e.note || '').replace(/"/g, '""')}"` 
        ]);

        const csvContent = [
            headers.join(','), 
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `smart-expense-export-${new Date().toISOString().split('T')[0]}.csv`;
        
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        ExpenseTracker.showToast('Expenses exported successfully!');
    },

    // --- UPDATED: Fetch Daily AND Monthly Predictions ---
    async fetchPrediction() {
        const expenses = ExpenseTracker.getExpenses();
        const displayDaily = document.getElementById('predictionDisplay');
        const displayMonthly = document.getElementById('monthPredictionDisplay');
        const btn = document.getElementById('getPredictionBtn');

        if (expenses.length < 5) {
            ExpenseTracker.showToast('Need at least 5 expenses for accurate prediction', 'warning');
            return;
        }

        // UI: Show loading state
        const originalBtnText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        displayDaily.style.opacity = '0.5';
        displayMonthly.style.opacity = '0.5';

        try {
            const response = await fetch('http://localhost:5000/predict_expenses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ expenses: expenses })
            });

            const data = await response.json();

            if (data.status === 'success') {
                // Update Daily Prediction
                displayDaily.textContent = ExpenseTracker.formatCurrency(data.daily_prediction);
                displayDaily.style.color = '#28a745';

                // Update Monthly Prediction (Handle null case)
                if (data.monthly_prediction !== null) {
                    displayMonthly.textContent = ExpenseTracker.formatCurrency(data.monthly_prediction);
                    displayMonthly.style.color = '#28a745';
                } else {
                    displayMonthly.textContent = "Need Data";
                    displayMonthly.style.color = '#6c757d'; // Grey
                    displayMonthly.style.fontSize = '1rem';
                }

                ExpenseTracker.showToast('AI Forecast generated successfully!');
            } else {
                throw new Error(data.error || 'Prediction failed');
            }

        } catch (error) {
            console.error('Prediction Error:', error);
            ExpenseTracker.showToast('Could not connect to Python backend.', 'danger');
            displayDaily.textContent = 'Error';
            displayMonthly.textContent = 'Error';
        } finally {
            // Reset UI state
            btn.disabled = false;
            btn.innerHTML = originalBtnText; 
            displayDaily.style.opacity = '1';
            displayMonthly.style.opacity = '1';
            
            setTimeout(() => {
                 displayDaily.style.color = ''; 
                 displayMonthly.style.color = ''; 
            }, 5000);
        }
    },

    // Update dashboard statistics
    updateStats() {
        const totalSpent = ExpenseTracker.calculateTotalSpent();
        const categoryTotals = ExpenseTracker.getCategoryTotals();
        const highestCategory = ExpenseTracker.getHighestCategory();
        
        document.getElementById('totalSpent').textContent = ExpenseTracker.formatCurrency(totalSpent);
        document.getElementById('totalCategories').textContent = Object.keys(categoryTotals).length;
        document.getElementById('highestCategory').textContent = highestCategory;
    },

    // Generate smart insights
    generateSmartInsight() {
        const expenses = ExpenseTracker.getExpenses();
        const categoryTotals = ExpenseTracker.getCategoryTotals();
        const totalSpent = ExpenseTracker.calculateTotalSpent();
        const budget = ExpenseTracker.getBudget();
        
        let insight = "Start tracking your expenses to get personalized insights!";
        
        if (expenses.length > 0) {
            const highestCategory = ExpenseTracker.getHighestCategory();
            const highestAmount = categoryTotals[highestCategory];
            const percentage = Math.round((highestAmount / totalSpent) * 100);
            
            if (totalSpent > budget.amount) {
                insight = `You've exceeded your budget by ${ExpenseTracker.formatCurrency(totalSpent - budget.amount)}. Consider reducing ${highestCategory} expenses.`;
            } else if (percentage > 40) {
                insight = `${highestCategory} accounts for ${percentage}% of your spending. Consider budgeting this category.`;
            } else if (totalSpent < budget.amount * 0.5) {
                insight = `Great job! You're only using ${Math.round((totalSpent / budget.amount) * 100)}% of your budget this month.`;
            } else {
                insight = `You're spending ${percentage}% on ${highestCategory}. Your budget utilization is ${Math.round((totalSpent / budget.amount) * 100)}%.`;
            }
        }
        
        document.getElementById('smartInsight').textContent = insight;
    },

    // Initialize charts
    initializeCharts() {
        this.initExpenseChart();
        this.initBudgetChart();
    },

    // Initialize expense pie chart
    initExpenseChart() {
        const ctx = document.getElementById('expenseChart');
        if (!ctx) return;

        const categoryTotals = ExpenseTracker.getCategoryTotals();
        const categories = Object.keys(categoryTotals);
        const amounts = Object.values(categoryTotals);
        
        const colors = [
            '#8B5FBF', '#6FA8DC', '#B19CD9', '#FFB6C1', 
            '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
        ];

        if (this.charts.expenseChart) {
            this.charts.expenseChart.destroy();
        }

        this.charts.expenseChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categories,
                datasets: [{
                    data: amounts,
                    backgroundColor: colors.slice(0, categories.length),
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = Math.round((context.parsed / total) * 100);
                                return `${context.label}: ${ExpenseTracker.formatCurrency(context.parsed)} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    },

    // Initialize budget progress chart
    initBudgetChart() {
        const ctx = document.getElementById('budgetChart');
        if (!ctx) return;

        const totalSpent = ExpenseTracker.calculateTotalSpent();
        const budget = ExpenseTracker.getBudget();
        const percentage = Math.min((totalSpent / budget.amount) * 100, 100);
        
        document.querySelector('.budget-percentage').textContent = Math.round(percentage) + '%';
        document.getElementById('budgetText').textContent = 
            `${ExpenseTracker.formatCurrency(totalSpent)} / ${ExpenseTracker.formatCurrency(budget.amount)}`;

        if (this.charts.budgetChart) {
            this.charts.budgetChart.destroy();
        }

        this.charts.budgetChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [percentage, 100 - percentage],
                    backgroundColor: [
                        percentage > 80 ? '#FF6B6B' : percentage > 60 ? '#FFD93D' : '#6BCF7F',
                        'rgba(255, 255, 255, 0.1)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: false
                    }
                },
                cutout: '80%',
                animation: {
                    animateRotate: true,
                    duration: 1500
                }
            }
        });
    },

    // Setup budget modal
    setupBudgetModal() {
        const saveBudgetBtn = document.getElementById('saveBudget');
        const budgetForm = document.getElementById('budgetForm');
        const budgetModal = document.getElementById('budgetModal');
        
        if (saveBudgetBtn && budgetForm) {
            saveBudgetBtn.addEventListener('click', () => {
                const budgetAmount = document.getElementById('budgetAmount').value;
                
                if (budgetAmount && budgetAmount > 0) {
                    const budget = {
                        amount: parseFloat(budgetAmount),
                        month: new Date().getMonth()
                    };
                    
                    ExpenseTracker.saveBudget(budget);
                    this.initBudgetChart();
                    this.generateSmartInsight();
                    
                    // Close modal
                    const modal = bootstrap.Modal.getInstance(budgetModal);
                    modal.hide();
                    
                    // Show success toast
                    ExpenseTracker.showToast('Budget updated successfully!');
                    
                    // Reset form
                    budgetForm.reset();
                }
            });
        }

        // Load current budget when modal opens
        if (budgetModal) {
            budgetModal.addEventListener('show.bs.modal', () => {
                const currentBudget = ExpenseTracker.getBudget();
                document.getElementById('budgetAmount').value = currentBudget.amount;
            });
        }
    },

    // Add animations to cards
    addAnimations() {
        const cards = document.querySelectorAll('.glass-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('fade-in');
                    }, index * 100);
                }
            });
        });

        cards.forEach(card => {
            observer.observe(card);
        });
    }
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    ExpenseTracker.init();
    Dashboard.init();
});

// Refresh charts when window is resized
window.addEventListener('resize', () => {
    setTimeout(() => {
        Dashboard.initializeCharts();
    }, 300);
});