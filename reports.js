// Reports specific functionality
const Reports = {
    charts: {},

    init() {
        this.setDefaultDateRange();
        this.initializeCharts();
        this.setupEventListeners();
    },

    // Set default date range (current month)
    setDefaultDateRange() {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        document.getElementById('startDate').value = startOfMonth.toISOString().split('T')[0];
        document.getElementById('endDate').value = endOfMonth.toISOString().split('T')[0];
    },

    // Setup event listeners
    setupEventListeners() {
        const filterBtn = document.getElementById('filterBtn');
        const downloadPdfBtn = document.getElementById('downloadPdfBtn');

        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                this.initializeCharts();
            });
        }

        if (downloadPdfBtn) {
            downloadPdfBtn.addEventListener('click', () => {
                this.downloadReportAsPDF();
            });
        }
    },

    // Get filtered expenses based on date range
    getFilteredExpenses() {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const allExpenses = ExpenseTracker.getExpenses();

        if (!startDate || !endDate) return allExpenses;

        return allExpenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            const start = new Date(startDate);
            const end = new Date(endDate);
            return expenseDate >= start && expenseDate <= end;
        });
    },

    // Initialize all charts
    initializeCharts() {
        this.initMonthlyTrendChart();
        this.initCategoryComparisonChart();
        this.initCategoryShareChart();
    },

    // Initialize monthly trend chart (Line chart)
    initMonthlyTrendChart() {
        const ctx = document.getElementById('monthlyTrendChart');
        if (!ctx) return;

        const expenses = this.getFilteredExpenses();
        const monthlyData = this.getMonthlyExpenseData(expenses);

        if (this.charts.monthlyTrendChart) {
            this.charts.monthlyTrendChart.destroy();
        }

        this.charts.monthlyTrendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: monthlyData.labels,
                datasets: [{
                    label: 'Monthly Expenses',
                    data: monthlyData.amounts,
                    borderColor: '#8B5FBF',
                    backgroundColor: 'rgba(139, 95, 191, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#8B5FBF',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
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
                                return `Amount: ${ExpenseTracker.formatCurrency(context.parsed.y)}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return ExpenseTracker.formatCurrency(value);
                            }
                        }
                    }
                },
                animation: {
                    duration: 1000
                }
            }
        });
    },

    // Initialize category comparison chart (Bar chart)
    initCategoryComparisonChart() {
        const ctx = document.getElementById('categoryComparisonChart');
        if (!ctx) return;

        const expenses = this.getFilteredExpenses();
        const categoryTotals = this.getCategoryTotals(expenses);
        const categories = Object.keys(categoryTotals);
        const amounts = Object.values(categoryTotals);

        if (this.charts.categoryComparisonChart) {
            this.charts.categoryComparisonChart.destroy();
        }

        this.charts.categoryComparisonChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'Category Expenses',
                    data: amounts,
                    backgroundColor: [
                        '#8B5FBF', '#6FA8DC', '#B19CD9', '#FFB6C1',
                        '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
                    ],
                    borderWidth: 0,
                    borderRadius: 8,
                    borderSkipped: false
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
                                return `${context.label}: ${ExpenseTracker.formatCurrency(context.parsed.y)}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return ExpenseTracker.formatCurrency(value);
                            }
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    delay: function(context) {
                        return context.dataIndex * 200;
                    }
                }
            }
        });
    },

    // Initialize category share chart (Pie chart)
    initCategoryShareChart() {
        const ctx = document.getElementById('categoryShareChart');
        if (!ctx) return;

        const expenses = this.getFilteredExpenses();
        const categoryTotals = this.getCategoryTotals(expenses);
        const categories = Object.keys(categoryTotals);
        const amounts = Object.values(categoryTotals);

        if (this.charts.categoryShareChart) {
            this.charts.categoryShareChart.destroy();
        }

        this.charts.categoryShareChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: categories,
                datasets: [{
                    data: amounts,
                    backgroundColor: [
                        '#8B5FBF', '#6FA8DC', '#B19CD9', '#FFB6C1',
                        '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
                    ],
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
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    },

    // Get monthly expense data for line chart
    getMonthlyExpenseData(expenses) {
        const monthlyTotals = {};
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();

        // Initialize last 12 months
        for (let i = 11; i >= 0; i--) {
            const date = new Date(currentYear, currentDate.getMonth() - i, 1);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthlyTotals[key] = 0;
        }

        // Calculate totals
        expenses.forEach(expense => {
            const date = new Date(expense.date);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            if (monthlyTotals.hasOwnProperty(key)) {
                monthlyTotals[key] += expense.amount;
            }
        });

        const labels = Object.keys(monthlyTotals).map(key => {
            const [year, month] = key.split('-');
            return new Date(year, month - 1).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
        });

        const amounts = Object.values(monthlyTotals);

        return { labels, amounts };
    },

    // Get category totals
    getCategoryTotals(expenses) {
        const totals = {};
        expenses.forEach(expense => {
            totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
        });
        return totals;
    },

    // Download report as PDF
    downloadReportAsPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Title
        doc.setFontSize(20);
        doc.text('Expense Report', 20, 30);

        // Date range
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        doc.setFontSize(12);
        doc.text(`Period: ${new Date(startDate).toLocaleDateString()} - ${new Date(endDate).toLocaleDateString()}`, 20, 45);

        // Summary
        const expenses = this.getFilteredExpenses();
        const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const categoryTotals = this.getCategoryTotals(expenses);

        doc.text(`Total Expenses: ${ExpenseTracker.formatCurrency(totalSpent)}`, 20, 60);
        doc.text(`Number of Transactions: ${expenses.length}`, 20, 70);

        // Category breakdown
        let yPosition = 85;
        doc.setFontSize(14);
        doc.text('Category Breakdown:', 20, yPosition);
        yPosition += 10;

        doc.setFontSize(10);
        Object.entries(categoryTotals).forEach(([category, amount]) => {
            const percentage = Math.round((amount / totalSpent) * 100);
            doc.text(`${category}: ${ExpenseTracker.formatCurrency(amount)} (${percentage}%)`, 30, yPosition);
            yPosition += 8;
        });

        // Save the PDF
        const fileName = `expense-report-${new Date().toISOString().split('T')[0]}.pdf`;
        doc.save(fileName);

        ExpenseTracker.showToast('Report downloaded successfully!');
    }
};

// Initialize reports when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    ExpenseTracker.init();
    Reports.init();
});

// Refresh charts when window is resized
window.addEventListener('resize', () => {
    setTimeout(() => {
        Reports.initializeCharts();
    }, 300);
});
