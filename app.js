// Global App Configuration
const ExpenseTracker = {
    // Default categories
    categories: ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Healthcare', 'Education', 'Utilities'],

    // Initialize the application
    init() {
        this.initializeData();
        this.setupEventListeners();
        this.applyTheme();
        this.hideLoader();
    },

    // Initialize default data if not exists
    initializeData() {
        if (!localStorage.getItem('expenses')) {
            const sampleExpenses = [
            { id: 1765644100420, category: 'Healthcare', amount: 700.0, date: '2018-04-13', note: 'Lab Tests - Family Thyroid Test + CBC' },
            { id: 1765644100419, category: 'Food', amount: 72.0, date: '2018-04-14', note: 'Milk - milk 1lit' },
            { id: 1765644100418, category: 'Food', amount: 45.0, date: '2018-04-14', note: 'Biscuits - Khari packet' },
            { id: 1765644100417, category: 'Food', amount: 40.0, date: '2018-04-14', note: 'Grocery - Pizza base packet 2' },
            { id: 1765644100416, category: 'Utilities', amount: 107.0, date: '2018-04-14', note: 'Kirana - Supermart' },
            { id: 1765644100415, category: 'Food', amount: 70.0, date: '2018-04-15', note: 'Lunch - Catering Service' },
            { id: 1765644100414, category: 'Travel', amount: 20.0, date: '2018-04-15', note: 'Train - Place 0 to Place 4 return' },
            { id: 1765644100413, category: 'Travel', amount: 10.0, date: '2018-04-15', note: 'Bike - Station Parking' },
            { id: 1765644100411, category: 'Utilities', amount: 799.0, date: '2018-04-15', note: 'Kitchen - Vessels for sugar, coffee and tea' },
            { id: 1765644100410, category: 'Food', amount: 20.0, date: '2018-04-15', note: 'Tea - 2 cutting chai' },
            { id: 1765644100409, category: 'Food', amount: 70.0, date: '2018-04-15', note: 'snacks - pav Bhaji' },
            { id: 1765644100408, category: 'Utilities', amount: 450.0, date: '2018-04-16', note: 'Kirana - Smart point' },
            { id: 1765644100407, category: 'Utilities', amount: 265.0, date: '2018-04-16', note: 'Kirana - Supermart' },
            { id: 1765644100406, category: 'Utilities', amount: 270.0, date: '2018-04-16', note: 'Kirana - Cockroach injection' },
            { id: 1765644100405, category: 'Shopping', amount: 63.0, date: '2018-04-16', note: 'Laundry - clothes ironing' },
            { id: 1765644100404, category: 'Education', amount: 21.0, date: '2018-04-16', note: 'Stationary - 3 Pens' },
            { id: 1765644100403, category: 'Food', amount: 72.0, date: '2018-04-17', note: 'Milk - milk 1lit' },
            { id: 1765644100402, category: 'Food', amount: 72.0, date: '2018-04-19', note: 'Milk - milk 1lit' },
            { id: 1765644100401, category: 'Food', amount: 36.0, date: '2018-04-19', note: 'Eggs - 6 eggs' },
            { id: 1765644100400, category: 'Utilities', amount: 14.0, date: '2018-04-19', note: 'Kitchen - flour mill' },
            { id: 1765644100399, category: 'Food', amount: 70.0, date: '2018-04-20', note: 'Dinner - Sugaran Kitchen' },
            { id: 1765644100398, category: 'Food', amount: 20.0, date: '2018-04-21', note: 'curd - Dahi 2 packets' },
            { id: 1765644100397, category: 'Food', amount: 160.0, date: '2018-04-21', note: 'Ice cream - Naturals' },
            { id: 1765644100396, category: 'Food', amount: 72.0, date: '2018-04-22', note: 'Milk - milk 1lit' },
            { id: 1765644100395, category: 'Utilities', amount: 190.0, date: '2018-04-22', note: 'Kirana - Supermart' },
            { id: 1765644100394, category: 'Food', amount: 10.0, date: '2018-04-22', note: 'vegetables' },
            { id: 1765644100392, category: 'Utilities', amount: 38.0, date: '2018-04-23', note: 'Kirana - Idli pith 1kg' },
            { id: 1765644100390, category: 'Food', amount: 70.0, date: '2018-04-25', note: 'Lunch - Catering Service' },
            { id: 1765644100387, category: 'Food', amount: 30.0, date: '2018-04-26', note: 'snacks - Noodles packet' },
            { id: 1765644100388, category: 'Food', amount: 72.0, date: '2018-04-26', note: 'Milk - milk 1lit' },
            { id: 1765644100386, category: 'Utilities', amount: 295.0, date: '2018-04-27', note: 'Kirana - Supermart' },
            { id: 1765644100384, category: 'Food', amount: 413.0, date: '2018-04-28', note: 'Dinner - Home Food Delivery' },
            { id: 1765644100382, category: 'Food', amount: 40.0, date: '2018-04-29', note: 'beverage - 2 sugarcane juice' },
            { id: 1765644100381, category: 'Entertainment', amount: 500.0, date: '2018-04-30', note: 'To Family' },
            { id: 1765644100380, category: 'Food', amount: 72.0, date: '2018-04-30', note: 'Milk - milk 1lit' },
            { id: 1765644100379, category: 'Food', amount: 45.0, date: '2018-04-30', note: 'Biscuits - Toast packet' },
            { id: 1765644100377, category: 'Utilities', amount: 165.0, date: '2018-04-30', note: 'Kirana - Supermart' },
            { id: 1765644100376, category: 'Food', amount: 72.0, date: '2018-04-30', note: 'snacks - 6 kachori' },
            { id: 1765644100300, category: 'Travel', amount: 1213.6, date: '2018-06-15', note: 'train - 2CC Place 2 to DDR Spl Train' },
            { id: 1765644100293, category: 'Travel', amount: 30.0, date: '2018-06-23', note: 'auto' },
            { id: 1765644100291, category: 'Food', amount: 60.0, date: '2018-06-24', note: 'snacks - 2 Vadapav 2 samosa pav' },
            { id: 1765644100289, category: 'Travel', amount: 30.0, date: '2018-06-24', note: 'Train - 2 Place 5 to Place 0' },
            { id: 1765644100288, category: 'Healthcare', amount: 211.75, date: '2018-06-24', note: 'Health - Suppliemnts' },
            { id: 1765644100287, category: 'Food', amount: 72.0, date: '2018-06-24', note: 'Milk - milk 1lit' },
            { id: 1765644100286, category: 'Food', amount: 18.0, date: '2018-06-24', note: 'breakfast - Bread' },
            { id: 1765644100285, category: 'Travel', amount: 40.0, date: '2018-06-24', note: 'auto - 2 Place 0 to Current Residence' },
            { id: 1765644100284, category: 'Utilities', amount: 2074.0, date: '2018-06-25', note: 'Kirana - Smart point' },
            { id: 1765644100283, category: 'Food', amount: 320.0, date: '2018-06-25', note: 'Lunch - Home Food Delivery' },
            { id: 1765644100282, category: 'Food', amount: 30.0, date: '2018-06-26', note: 'snacks - Bhaji + vadapav' },
            { id: 1765644100281, category: 'Food', amount: 20.0, date: '2018-06-26', note: 'Tea - 2 cutting chai' },
            { id: 1765644100280, category: 'Travel', amount: 20.0, date: '2018-06-26', note: 'Train - Place 0 to Place 4 return' },
            { id: 1765644100279, category: 'Utilities', amount: 70.0, date: '2018-06-26', note: 'Hardware - Umbrella handle repair' },
            { id: 1765644100278, category: 'Utilities', amount: 13050.0, date: '2018-06-26', note: 'Appliances - Aqugurad water purifier' },
            { id: 1765644100276, category: 'Travel', amount: 30.0, date: '2018-06-26', note: 'auto - 2 Place 0 to Current Residence' },
            { id: 1765644100277, category: 'Utilities', amount: 1990.0, date: '2018-06-26', note: 'Kirana - Supermart' },
            { id: 1765644100274, category: 'Travel', amount: 30.0, date: '2018-06-27', note: 'auto - 2 Current Residence to Place 0' },
            { id: 1765644100273, category: 'Travel', amount: 80.0, date: '2018-06-27', note: 'Train - 2 Place 0 to Place P return' },
            { id: 1765644100272, category: 'Travel', amount: 25.0, date: '2018-06-27', note: 'auto - Place P station to Alfa market' },
            { id: 1765644100271, category: 'Shopping', amount: 550.0, date: '2018-06-27', note: 'Footwear - Rainy season chappal' },
            { id: 1765644100270, category: 'Shopping', amount: 450.0, date: '2018-06-27', note: 'Accessories - Purse' },
            { id: 1765644100269, category: 'Utilities', amount: 100.0, date: '2018-06-27', note: 'gadgets - Mouse pad' },
            { id: 1765644100267, category: 'Utilities', amount: 100.0, date: '2018-06-27', note: 'gadgets - Mobile cover real mi note pro' },
            { id: 1765644100266, category: 'Food', amount: 14.0, date: '2018-06-27', note: 'Tea - 2 cups' },
            { id: 1765644100263, category: 'Shopping', amount: 64.82, date: '2018-06-28', note: 'Footwear - Mast & Harbour Slides' },
            { id: 1765644100262, category: 'Travel', amount: 228.0, date: '2018-06-28', note: 'Taxi - Vadala road to Nehru Planetarium' },
            { id: 1765644100261, category: 'Food', amount: 70.0, date: '2018-06-28', note: 'snacks - Bhaji + vadapav + kachori+ tea' },
            { id: 1765644100260, category: 'Food', amount: 455.0, date: '2018-06-28', note: 'Dinner - Home Food Delivery' },
            { id: 1765644100259, category: 'Utilities', amount: 270.0, date: '2018-06-29', note: 'Appliances - 3 bulbs 3 pencil cells' },
            { id: 1765644100258, category: 'Utilities', amount: 50.0, date: '2018-06-29', note: 'Kitchen - Math tap repair' },
            { id: 1765644100257, category: 'Utilities', amount: 70.0, date: '2018-06-29', note: 'Hardware - Tulsi plant+ pot' },
            { id: 1765644100252, category: 'Utilities', amount: 1200.0, date: '2018-06-30', note: 'Appliances - Aqugurad PRV' },
            { id: 1765644100204, category: 'Healthcare', amount: 1358.0, date: '2018-07-13', note: 'Medicine - Cataract Medicine' },
            { id: 1765644100203, category: 'Travel', amount: 188.0, date: '2018-07-13', note: 'Taxi - Ola cab - eye institute to Current Residence CHS' },
            { id: 1765644100201, category: 'Food', amount: 48.0, date: '2018-07-15', note: 'snacks - 4 kachori' },
            { id: 1765644100200, category: 'Food', amount: 500.0, date: '2018-07-15', note: 'vegetables' },
            { id: 1765644100199, category: 'Food', amount: 30.0, date: '2018-07-15', note: 'fruits' },
            { id: 1765644100198, category: 'Food', amount: 84.0, date: '2018-07-16', note: 'snacks - 7 kachori' },
            { id: 1765644100197, category: 'Utilities', amount: 1190.0, date: '2018-07-16', note: 'Hardware - Sony WI-C100 earphones wireless' },
            { id: 1765644100196, category: 'Shopping', amount: 84.0, date: '2018-07-16', note: 'Laundry - 12 clothes ironing' },
            { id: 1765644100195, category: 'Food', amount: 216.0, date: '2018-07-18', note: 'flour mill - M D sure 4kg atta' },
            { id: 1765644100194, category: 'Food', amount: 40.0, date: '2018-07-19', note: 'curd - Dahi 4 packets' },
            { id: 1765644100193, category: 'Healthcare', amount: 1048.0, date: '2018-07-20', note: 'Medicine - Cataract Medicine' },
            { id: 1765644100192, category: 'Healthcare', amount: 87.0, date: '2018-07-20', note: 'Medicine - Cataract Medicine' },
            { id: 1765644100191, category: 'Travel', amount: 155.0, date: '2018-07-20', note: 'Taxi - Ola cab - eye institute to Current Residence CHS' },
            { id: 1765644100190, category: 'Food', amount: 25.0, date: '2018-07-20', note: 'Onions - onion 1 kg' },
            { id: 1765644100189, category: 'Food', amount: 25.0, date: '2018-07-20', note: 'Potato - potato 1kg' },
            { id: 1765644100188, category: 'Food', amount: 20.0, date: '2018-07-20', note: 'Ice cream - chocobar' },
            { id: 1765644100187, category: 'Food', amount: 45.0, date: '2018-07-21', note: 'Biscuits - Toast packet' },
            { id: 1765644100186, category: 'Food', amount: 60.0, date: '2018-07-21', note: 'snacks - 2 Bhajipav + 2 vadapav' },
            { id: 1765644100185, category: 'Food', amount: 30.0, date: '2018-07-21', note: 'fruits - Khajur pav kg' },
            { id: 1765644100184, category: 'Utilities', amount: 368.0, date: '2018-07-21', note: 'Kirana - Supermart' },
            { id: 1765644100183, category: 'Food', amount: 100.0, date: '2018-07-23', note: 'breakfast - 4 plates poha' },
            { id: 1765644100180, category: 'Food', amount: 40.0, date: '2018-07-26', note: 'Biscuits - Toast packet' },
            { id: 1765644100178, category: 'Utilities', amount: 3750.0, date: '2018-07-28', note: 'Kirana - Supermart' },
            { id: 1765644100177, category: 'Food', amount: 195.0, date: '2018-07-28', note: 'vegetables' },
            { id: 1765644100174, category: 'Food', amount: 105.0, date: '2018-07-29', note: 'breakfast - Medu vada 3 plate' },
            { id: 1765644100173, category: 'Travel', amount: 40.0, date: '2018-07-29', note: 'Train - 2 Place 0 to Place A returns' },
            { id: 1765644100172, category: 'Travel', amount: 15.0, date: '2018-07-29', note: 'auto - Current Residence to Place 0' },
            { id: 1765644100171, category: 'Travel', amount: 50.0, date: '2018-07-29', note: 'auto - Decathlon Place A to Place A station' },
            { id: 1765644100170, category: 'Food', amount: 260.0, date: '2018-07-29', note: 'Eating out - Paneer pizza' },
            { id: 1765644100169, category: 'Food', amount: 25.0, date: '2018-07-30', note: 'breakfast - 1 plates poha' },
            { id: 1765644100168, category: 'Food', amount: 212.0, date: '2018-07-30', note: 'Lunch - Catering Service' },
            { id: 1765644100167, category: 'Healthcare', amount: 132.0, date: '2018-07-30', note: 'Medicine' },
            { id: 1765644100166, category: 'Healthcare', amount: 100.0, date: '2018-07-30', note: 'Medicine - Glucose D(50) + flora bc (40)+cyra 20(10)' },
            { id: 1765644100164, category: 'Food', amount: 10.0, date: '2018-07-31', note: 'chocolate - 10 melody' },
            { id: 1765644100161, category: 'Shopping', amount: 91.0, date: '2018-07-31', note: 'Laundry - 13 clothes ironing' },
            { id: 1765644100138, category: 'Food', amount: 20.0, date: '2018-08-13', note: 'Ice cream - chocobar' },
            { id: 1765644100137, category: 'Food', amount: 10.0, date: '2018-08-13', note: 'Ice cream - Vanila cup' },
            { id: 1765644100136, category: 'Utilities', amount: 594.0, date: '2018-08-13', note: 'Kirana - Supermart' },
            { id: 1765644100135, category: 'Food', amount: 45.0, date: '2018-08-13', note: 'Grocery - Half kg Lahsoon' },
            { id: 1765644100134, category: 'Utilities', amount: 220.0, date: '2018-08-13', note: 'home decor - Brass Puja plate and diva' },
            { id: 1765644100133, category: 'Utilities', amount: 100.0, date: '2018-08-13', note: 'Appliances - 5 litres can Distilled water' },
            { id: 1765644100132, category: 'Food', amount: 115.0, date: '2018-08-14', note: 'Ice cream - Vanila family pack' },
            { id: 1765644100131, category: 'Shopping', amount: 56.0, date: '2018-08-14', note: 'Laundry - 8 clothes ironing' },
            { id: 1765644100130, category: 'Utilities', amount: 160.0, date: '2018-08-14', note: 'Kirana - Toothpaste Patanjali' },
            { id: 1765644100129, category: 'Food', amount: 32.0, date: '2018-08-14', note: 'snacks - Dahi' },
            { id: 1765644100126, category: 'Food', amount: 216.0, date: '2018-08-15', note: 'flour mill - M D sure 4kg atta' },
            { id: 1765644100125, category: 'Food', amount: 290.0, date: '2018-08-15', note: 'Sweets - Warna Srikhand half kg' },
            { id: 1765644100122, category: 'Food', amount: 36.0, date: '2018-08-17', note: 'Milk - Half lit  milk' },
            { id: 1765644100121, category: 'Food', amount: 20.0, date: '2018-08-17', note: 'curd - Dahi 2 packets' },
            { id: 1765644100119, category: 'Food', amount: 36.0, date: '2018-08-21', note: 'Milk - Half lit  milk' },
            { id: 1765644100118, category: 'Food', amount: 12.0, date: '2018-08-21', note: 'Tea - cutting chai' },
            { id: 1765644100116, category: 'Food', amount: 37.0, date: '2018-08-22', note: 'Milk - Half lit  milk' },
            { id: 1765644100115, category: 'Food', amount: 60.0, date: '2018-08-23', note: 'Lunch - Catering Service' },
            { id: 1765644100114, category: 'Travel', amount: 1205.4, date: '2018-08-23', note: 'train - 2 Place 3 to Place 2 : Amritsar express 3AC' },
            { id: 1765644100113, category: 'Travel', amount: 1305.4, date: '2018-08-23', note: 'train - 2 Place 2 to Place 3 : Sevagram express 3AC' },
            { id: 1765644100111, category: 'Food', amount: 36.0, date: '2018-08-24', note: 'Milk - Half lit  milk' },
            { id: 1765644100110, category: 'Food', amount: 20.0, date: '2018-08-24', note: 'Rajgira ladu' },
            { id: 1765644100108, category: 'Food', amount: 1120.0, date: '2018-08-24', note: 'Dinner - Home Food Delivery' },
            { id: 1765644100107, category: 'Shopping', amount: 91.0, date: '2018-08-25', note: 'Laundry - 13 clothes ironing' },
            { id: 1765644100105, category: 'Food', amount: 36.0, date: '2018-08-27', note: 'Milk - Half lit  milk' },
            { id: 1765644100104, category: 'Food', amount: 45.0, date: '2018-08-27', note: 'Biscuits - Khari packet' },
            { id: 1765644100103, category: 'Food', amount: 60.0, date: '2018-08-27', note: 'breakfast - 2 plates poha' },
            { id: 1765644100102, category: 'Food', amount: 20.0, date: '2018-08-27', note: 'curd - Dahi 2 packets' },
            { id: 1765644100099, category: 'Food', amount: 36.0, date: '2018-08-29', note: 'Milk - Half lit  milk' },
            { id: 1765644100098, category: 'Food', amount: 15.0, date: '2018-08-29', note: 'Ice cream - chocobar' },
            { id: 1765644100097, category: 'Food', amount: 27.0, date: '2018-08-29', note: 'Grocery - Baking soda' },
            { id: 1765644100096, category: 'Utilities', amount: 343.0, date: '2018-08-30', note: 'Kirana - Supermart' },
            { id: 1765644100095, category: 'Food', amount: 78.0, date: '2018-08-30', note: 'Sweets - Warna Srikhand pav kg' },
            { id: 1765644100094, category: 'Food', amount: 36.0, date: '2018-08-31', note: 'Milk - Half lit  milk' },
            { id: 1765644100092, category: 'Food', amount: 510.85, date: '2018-08-31', note: 'Dinner - Domino\'s Pizza' },
            { id: 1765644100091, category: 'Entertainment', amount: 118.0, date: '2018-08-31', note: 'farewell contribution' }
            ];
            localStorage.setItem('expenses', JSON.stringify(sampleExpenses));
        }

        if (!localStorage.getItem('budget')) {
            localStorage.setItem('budget', JSON.stringify({ amount: 15000, month: new Date().getMonth() }));
        }

        if (!localStorage.getItem('theme')) {
            localStorage.setItem('theme', 'light');
        }
    },

    // Setup global event listeners
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', this.toggleTheme.bind(this));
        }

        // Sidebar toggle for mobile
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('show');
            });
        }

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.getElementById('sidebar');
            const sidebarToggle = document.getElementById('sidebarToggle');

            if (sidebar && sidebarToggle && window.innerWidth <= 991.98) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('show');
                }
            }
        });

        // Set active navigation
        this.setActiveNavigation();
    },

    // Toggle theme
    toggleTheme() {
        const currentTheme = localStorage.getItem('theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        this.applyTheme();
    },

    // Apply theme
    applyTheme() {
        const theme = localStorage.getItem('theme');
        const themeToggle = document.getElementById('themeToggle');

        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeToggle) themeToggle.checked = true;
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (themeToggle) themeToggle.checked = false;
        }
    },

    // Set active navigation based on current page
    setActiveNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.sidebar-menu a');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const listItem = link.parentElement;

            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                listItem.classList.add('active');
            } else {
                listItem.classList.remove('active');
            }
        });
    },

    // Hide loader
    hideLoader() {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }
        }, 1000);
    },

    // Utility functions
    getExpenses() {
        return JSON.parse(localStorage.getItem('expenses')) || [];
    },

    saveExpenses(expenses) {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    },

    getBudget() {
        return JSON.parse(localStorage.getItem('budget')) || { amount: 15000, month: new Date().getMonth() };
    },

    saveBudget(budget) {
        localStorage.setItem('budget', JSON.stringify(budget));
    },

    // Calculate total spent
    calculateTotalSpent() {
        const expenses = this.getExpenses();
        return expenses.reduce((total, expense) => total + expense.amount, 0);
    },

    // Get category totals
    getCategoryTotals() {
        const expenses = this.getExpenses();
        const totals = {};

        expenses.forEach(expense => {
            totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
        });

        return totals;
    },

    // Get highest spending category
    getHighestCategory() {
        const categoryTotals = this.getCategoryTotals();
        let highest = { category: 'None', amount: 0 };

        for (const [category, amount] of Object.entries(categoryTotals)) {
            if (amount > highest.amount) {
                highest = { category, amount };
            }
        }

        return highest.category;
    },

    // Show toast notification
    showToast(message, type = 'success') {
        const toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) return;

        const toastId = 'toast-' + Date.now();
        const toastHTML = `
            <div id="${toastId}" class="toast" role="alert">
                <div class="toast-header">
                    <i class="fas fa-${type === 'success' ? 'check-circle text-success' : 'exclamation-triangle text-warning'} me-2"></i>
                    <strong class="me-auto">${type === 'success' ? 'Success' : 'Warning'}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;

        toastContainer.insertAdjacentHTML('beforeend', toastHTML);
        const toast = new bootstrap.Toast(document.getElementById(toastId));
        toast.show();

        // Remove toast element after it's hidden
        document.getElementById(toastId).addEventListener('hidden.bs.toast', function() {
            this.remove();
        });
    },

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    },

    // Format date
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
};

