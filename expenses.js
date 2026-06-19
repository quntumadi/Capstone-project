// Expenses Page Functionality
const ExpensesPage = {
    currentPage: 1,
    itemsPerPage: 10,
    filteredExpenses: [],
    deleteExpenseId: null,

    init() {
        this.loadExpenses();
        this.updateSummary();
        this.setupFilters();
        this.setupModals();
        this.setupExport();
    },

    // Load and display expenses
    loadExpenses() {
        const expenses = ExpenseTracker.getExpenses();
        this.filteredExpenses = [...expenses];
        this.applyFilters();
        this.renderExpenses();
        this.renderPagination();
    },

    // Update summary cards
    updateSummary() {
        const expenses = ExpenseTracker.getExpenses();
        const currentMonth = new Date().getMonth();
        
        // Calculate totals
        const totalExpenses = expenses.length;
        const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const avgExpense = totalExpenses > 0 ? totalAmount / totalExpenses : 0;
        
        // Calculate this month's expenses
        const thisMonthExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getMonth() === currentMonth;
        });
        const thisMonthAmount = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        
        // Update UI
        document.getElementById('totalExpenses').textContent = totalExpenses;
        document.getElementById('totalAmount').textContent = ExpenseTracker.formatCurrency(totalAmount);
        document.getElementById('avgExpense').textContent = ExpenseTracker.formatCurrency(avgExpense);
        document.getElementById('thisMonth').textContent = ExpenseTracker.formatCurrency(thisMonthAmount);
    },

    // Setup filters and search
    setupFilters() {
        const categoryFilter = document.getElementById('categoryFilter');
        const dateFrom = document.getElementById('dateFrom');
        const dateTo = document.getElementById('dateTo');
        const searchInput = document.getElementById('searchExpense');
        const clearFilters = document.getElementById('clearFilters');

        // Add event listeners
        [categoryFilter, dateFrom, dateTo, searchInput].forEach(element => {
            if (element) {
                element.addEventListener('change', () => this.applyFilters());
                element.addEventListener('input', () => this.applyFilters());
            }
        });

        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearAllFilters());
        }
    },

    // Apply filters to expenses
    applyFilters() {
        const expenses = ExpenseTracker.getExpenses();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const dateFrom = document.getElementById('dateFrom').value;
        const dateTo = document.getElementById('dateTo').value;
        const searchTerm = document.getElementById('searchExpense').value.toLowerCase();

        this.filteredExpenses = expenses.filter(expense => {
            // Category filter
            if (categoryFilter && expense.category !== categoryFilter) {
                return false;
            }

            // Date range filter
            if (dateFrom && expense.date < dateFrom) {
                return false;
            }
            if (dateTo && expense.date > dateTo) {
                return false;
            }

            // Search filter
            if (searchTerm) {
                const searchableText = `${expense.category} ${expense.note} ${expense.amount}`.toLowerCase();
                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            return true;
        });

        this.currentPage = 1;
        this.renderExpenses();
        this.renderPagination();
    },

    // Clear all filters
    clearAllFilters() {
        document.getElementById('categoryFilter').value = '';
        document.getElementById('dateFrom').value = '';
        document.getElementById('dateTo').value = '';
        document.getElementById('searchExpense').value = '';
        this.applyFilters();
    },

    // Render expenses table
    renderExpenses() {
        const tbody = document.getElementById('expensesTableBody');
        const emptyState = document.getElementById('emptyState');
        
        if (this.filteredExpenses.length === 0) {
            tbody.innerHTML = '';
            emptyState.style.display = 'block';
            document.getElementById('paginationContainer').style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        
        // Calculate pagination
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageExpenses = this.filteredExpenses
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(startIndex, endIndex);

        // Generate table rows
        const rows = pageExpenses.map(expense => `
            <tr>
                <td>
                    <div class="fw-medium">${ExpenseTracker.formatDate(expense.date)}</div>
                    ${expense.time ? `<small class="text-muted">${expense.time}</small>` : ''}
                </td>
                <td>
                    <span class="badge bg-primary bg-opacity-10 text-primary">
                        ${expense.category}
                    </span>
                </td>
                <td>
                    <div class="fw-medium">${expense.note}</div>
                </td>
                <td>
                    <div class="fw-bold text-primary">${ExpenseTracker.formatCurrency(expense.amount)}</div>
                </td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="ExpensesPage.editExpense(${expense.id})" 
                                title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="ExpensesPage.confirmDelete(${expense.id})" 
                                title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');

        tbody.innerHTML = rows;
    },

    // Render pagination
    renderPagination() {
        const totalPages = Math.ceil(this.filteredExpenses.length / this.itemsPerPage);
        const pagination = document.getElementById('pagination');
        const paginationContainer = document.getElementById('paginationContainer');

        if (totalPages <= 1) {
            paginationContainer.style.display = 'none';
            return;
        }

        paginationContainer.style.display = 'block';

        let paginationHTML = '';

        // Previous button
        paginationHTML += `
            <li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="ExpensesPage.changePage(${this.currentPage - 1})">
                    <i class="fas fa-chevron-left"></i>
                </a>
            </li>
        `;

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= this.currentPage - 2 && i <= this.currentPage + 2)) {
                paginationHTML += `
                    <li class="page-item ${i === this.currentPage ? 'active' : ''}">
                        <a class="page-link" href="#" onclick="ExpensesPage.changePage(${i})">${i}</a>
                    </li>
                `;
            } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
                paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
            }
        }

        // Next button
        paginationHTML += `
            <li class="page-item ${this.currentPage === totalPages ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="ExpensesPage.changePage(${this.currentPage + 1})">
                    <i class="fas fa-chevron-right"></i>
                </a>
            </li>
        `;

        pagination.innerHTML = paginationHTML;
    },

    // Change page
    changePage(page) {
        const totalPages = Math.ceil(this.filteredExpenses.length / this.itemsPerPage);
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page;
            this.renderExpenses();
            this.renderPagination();
        }
    },

    // Setup modals
    setupModals() {
        const saveEditBtn = document.getElementById('saveEditBtn');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

        if (saveEditBtn) {
            saveEditBtn.addEventListener('click', () => this.saveEditedExpense());
        }

        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', () => this.deleteExpense());
        }
    },

    // Edit expense
    editExpense(expenseId) {
        const expenses = ExpenseTracker.getExpenses();
        const expense = expenses.find(e => e.id === expenseId);
        
        if (!expense) return;

        // Populate form
        document.getElementById('editExpenseId').value = expense.id;
        document.getElementById('editCategory').value = expense.category;
        document.getElementById('editAmount').value = expense.amount;
        document.getElementById('editDate').value = expense.date;
        document.getElementById('editTime').value = expense.time || '';
        document.getElementById('editNote').value = expense.note;

        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('editExpenseModal'));
        modal.show();
    },

    // Save edited expense
    saveEditedExpense() {
        const expenseId = parseInt(document.getElementById('editExpenseId').value);
        const expenses = ExpenseTracker.getExpenses();
        const expenseIndex = expenses.findIndex(e => e.id === expenseId);

        if (expenseIndex === -1) return;

        // Update expense
        expenses[expenseIndex] = {
            ...expenses[expenseIndex],
            category: document.getElementById('editCategory').value,
            amount: parseFloat(document.getElementById('editAmount').value),
            date: document.getElementById('editDate').value,
            time: document.getElementById('editTime').value,
            note: document.getElementById('editNote').value
        };

        // Save to localStorage
        ExpenseTracker.saveExpenses(expenses);

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('editExpenseModal'));
        modal.hide();

        // Refresh data
        this.loadExpenses();
        this.updateSummary();

        // Show success toast
        ExpenseTracker.showToast('Expense updated successfully!');
    },

    // Confirm delete
    confirmDelete(expenseId) {
        this.deleteExpenseId = expenseId;
        const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
        modal.show();
    },

    // Delete expense
    deleteExpense() {
        if (!this.deleteExpenseId) return;

        const expenses = ExpenseTracker.getExpenses();
        const filteredExpenses = expenses.filter(e => e.id !== this.deleteExpenseId);
        
        ExpenseTracker.saveExpenses(filteredExpenses);

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
        modal.hide();

        // Refresh data
        this.loadExpenses();
        this.updateSummary();

        // Show success toast
        ExpenseTracker.showToast('Expense deleted successfully!');

        this.deleteExpenseId = null;
    },

    // Setup export functionality
    setupExport() {
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportExpenses());
        }
    },

    // Export expenses to CSV
    exportExpenses() {
        if (this.filteredExpenses.length === 0) {
            ExpenseTracker.showToast('No expenses to export', 'warning');
            return;
        }

        const csvContent = this.generateCSV();
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        ExpenseTracker.showToast('Expenses exported successfully!');
    },

    // Generate CSV content
    generateCSV() {
        const headers = ['Date', 'Time', 'Category', 'Amount', 'Description'];
        const rows = this.filteredExpenses.map(expense => [
            expense.date,
            expense.time || '',
            expense.category,
            expense.amount,
            expense.note.replace(/,/g, ';') // Replace commas to avoid CSV issues
        ]);

        const csvContent = [headers, ...rows]
            .map(row => row.map(field => `"${field}"`).join(','))
            .join('\n');

        return csvContent;
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    ExpenseTracker.init();
    ExpensesPage.init();
});
