/**
 * Month/Year Selector - Professional Date Filter
 * محدد الشهر والسنة - فلتر احترافي للتاريخ
 */

let selectedYear = new Date().getFullYear();
let selectedMonth = null;
let tempSelectedYear = new Date().getFullYear();
let tempSelectedMonth = null;

// Toggle dropdown visibility
function toggleMonthYearDropdown() {
    const dropdown = document.getElementById('month-year-dropdown');
    const btn = document.getElementById('month-year-dropdown-btn');
    
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
        btn.classList.remove('open');
    } else {
        dropdown.classList.add('show');
        btn.classList.add('open');
        highlightCurrentMonth();
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('month-year-dropdown');
    const btn = document.getElementById('month-year-dropdown-btn');
    const dropdownContainer = document.querySelector('.selector-dropdown');
    
    if (dropdown && btn && dropdownContainer) {
        if (!dropdownContainer.contains(event.target)) {
            dropdown.classList.remove('show');
            btn.classList.remove('open');
        }
    }
});

// Select year (temporary - doesn't apply filter)
function selectYear(year) {
    tempSelectedYear = year;
    
    // Update UI
    document.querySelectorAll('.year-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.textContent == year) {
            btn.classList.add('selected');
        }
    });
    
    highlightCurrentMonth();
}

// Select month (temporary - doesn't apply filter)
function selectMonthTemp(month) {
    tempSelectedMonth = month;
    
    // Update UI
    document.querySelectorAll('.month-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // Update button text preview
    const monthNames = {
        ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
             'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
        en: ['January', 'February', 'March', 'April', 'May', 'June',
             'July', 'August', 'September', 'October', 'November', 'December']
    };
    
    const userLang = getLang();
    const monthName = monthNames[userLang][month - 1];
    document.getElementById('selected-period-text').textContent = `${monthName} ${tempSelectedYear}`;
}

// Apply month/year filter (called by search button)
function applyMonthYearFilter() {
    if (tempSelectedMonth === null) {
        const userLang = getLang();
        alert(userLang === 'ar' ? 'الرجاء اختيار شهر' : 'Please select a month');
        return;
    }
    
    // Apply the selection
    selectedMonth = tempSelectedMonth;
    selectedYear = tempSelectedYear;
    
    // Close dropdown
    toggleMonthYearDropdown();
    
    // Update active button
    updateActiveButton('dropdown');
    
    // Filter data
    filterByMonthYear(selectedMonth, selectedYear);
}

// Select current month
function selectCurrentMonth() {
    const now = new Date();
    selectedMonth = now.getMonth() + 1;
    selectedYear = now.getFullYear();
    
    updateActiveButton('current');
    
    // Reset to current month view
    showCurrentMonthOnly = true;
    currentFilter = {};
    updateTable();
    updateDashboard();
}

// Show all data
function showAllData() {
    selectedMonth = null;
    selectedYear = null;
    
    updateActiveButton('all');
    
    // Reset filters
    showCurrentMonthOnly = false;
    currentFilter = {};
    updateTable();
    updateDashboard();
    
    const userLang = getLang();
    document.getElementById('selected-period-text').textContent = 
        userLang === 'ar' ? 'اختر شهر وسنة' : 'Select month & year';
}

// Update active button state
function updateActiveButton(type) {
    document.querySelectorAll('.selector-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    if (type === 'current') {
        document.getElementById('btn-current-month').classList.add('active');
    } else if (type === 'dropdown') {
        document.getElementById('month-year-dropdown-btn').classList.add('active');
    } else if (type === 'all') {
        document.getElementById('btn-all-data').classList.add('active');
    }
}

// Filter by month and year
function filterByMonthYear(month, year) {
    // Calculate date range for the selected month
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0); // Last day of month
    
    // Format dates
    const formatDate = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };
    
    currentFilter = {
        dateFrom: formatDate(startDate),
        dateTo: formatDate(endDate)
    };
    
    showCurrentMonthOnly = false;
    updateTable();
    updateDashboard();
}

// Highlight current month in the grid
function highlightCurrentMonth() {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    document.querySelectorAll('.month-btn').forEach(btn => {
        btn.classList.remove('current');
        const btnMonth = parseInt(btn.dataset.month);
        if (btnMonth === currentMonth && selectedYear === currentYear) {
            btn.classList.add('current');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set default selected year
    selectYear(selectedYear);
    
    // Set current month button as active by default
    updateActiveButton('current');
});

// Export functions for use in main.js
if (typeof window !== 'undefined') {
    window.toggleMonthYearDropdown = toggleMonthYearDropdown;
    window.selectYear = selectYear;
    window.selectMonthTemp = selectMonthTemp;
    window.applyMonthYearFilter = applyMonthYearFilter;
    window.selectCurrentMonth = selectCurrentMonth;
    window.showAllData = showAllData;
}
