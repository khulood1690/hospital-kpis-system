// ==================== Global Variables ====================
// محاولة تحميل البيانات من localStorage
let indicators = [];
try {
    indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    
    // إذا كانت البيانات فارغة، حاول استرجاع النسخة الاحتياطية
    if (indicators.length === 0) {
        const backup = JSON.parse(localStorage.getItem('indicators_backup'));
        if (backup && backup.length > 0) {
            indicators = backup;
            console.log('📦 تم استرجاع البيانات من النسخة الاحتياطية:', indicators.length, 'مؤشر');
            // حفظ البيانات المسترجعة
            localStorage.setItem('indicators', JSON.stringify(indicators));
        }
    } else {
        console.log('✅ تم تحميل البيانات:', indicators.length, 'مؤشر');
    }
} catch (error) {
    console.error('❌ خطأ في تحميل البيانات:', error);
    indicators = [];
}

let currentFilter = {
    department: '',
    status: '',
    month: '',
    year: '',
    dateFrom: '',
    dateTo: ''
};
let userRole = sessionStorage.getItem('userRole');
let showCurrentMonthOnly = false; // عرض جميع البيانات افتراضياً / Show all data by default

// ==================== Get Language Helper ====================
function getCurrentLanguage() {
    return localStorage.getItem('appLanguage') || 'ar'; // Default to Arabic
}

function getLang() {
    return getCurrentLanguage();
}

// ==================== Get File Icon and Color ====================
function getFileIcon(fileName) {
    if (!fileName) {
        return { icon: 'fas fa-file', color: '#6c757d' }; // Default gray
    }
    
    const extension = fileName.split('.').pop().toLowerCase();
    
    switch(extension) {
        case 'pdf':
            return { icon: 'fas fa-file-pdf', color: '#dc3545' }; // Red for PDF
        case 'xlsx':
        case 'xls':
            return { icon: 'fas fa-file-excel', color: '#28a745' }; // Green for Excel
        case 'doc':
        case 'docx':
            return { icon: 'fas fa-file-word', color: '#2b579a' }; // Blue for Word
        default:
            return { icon: 'fas fa-file', color: '#6c757d' }; // Gray for unknown
    }
}

// ==================== Dark Mode Management ====================
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // Apply saved preference
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isNowDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isNowDark);
        });
    }
}

// ==================== Current Month Helpers ====================
function getCurrentMonthRange() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // أسماء الأشهر الميلادية بالعربية
    const monthNamesAr = [
        'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    // أسماء الأشهر الميلادية بالإنجليزية
    const monthNamesEn = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    return {
        start: firstDay,
        end: lastDay,
        month: month + 1,
        year: year,
        monthName: monthNamesAr[month],
        monthNameEn: monthNamesEn[month]
    };
}

function isInCurrentMonth(indicator) {
    // استخدام شهر المؤشر إذا كان موجوداً، وإلا استخدام تاريخ الإرسال
    if (indicator.indicatorMonth && indicator.indicatorYear) {
        const range = getCurrentMonthRange();
        return indicator.indicatorMonth === String(range.month).padStart(2, '0') && 
               indicator.indicatorYear === range.year;
    }
    // للمؤشرات القديمة التي لا تحتوي على indicatorMonth
    const date = new Date(indicator.sendDate);
    const range = getCurrentMonthRange();
    return date >= range.start && date <= range.end;
}

// ==================== Authentication Check ====================
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
}

function displayUserInfo() {
    const userName = sessionStorage.getItem('userName');
    const userRole = sessionStorage.getItem('userRole');
    const roleText = userRole === 'manager' ? 'مدير' : 'موظف';
    document.getElementById('user-name-display').textContent = `${roleText}`;
}

function setupRoleAccess() {
    const employeeTab = document.querySelector('[data-tab="employee"]');
    const managerTab = document.querySelector('[data-tab="manager"]');
    const employeeSection = document.getElementById('employee-section');
    const managerSection = document.getElementById('manager-section');
    
    if (userRole === 'employee') {
        // Employee can only access employee section
        if (managerTab) managerTab.style.display = 'none';
        if (employeeSection) employeeSection.classList.add('active');
        if (employeeTab) employeeTab.classList.add('active');
    } else {
        // Manager starts with manager section active
        if (managerSection) managerSection.classList.add('active');
        if (managerTab) managerTab.classList.add('active');
    }
}

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAuth()) return;
    
    initializeDarkMode();
    displayUserInfo();
    setupRoleAccess();
    initializeTabs();
    initializeEmployeeSection();
    initializeManagerSection();
    loadRecentSubmissions();
    updateDashboard();
    initializeLanguageToggle();
    updateCurrentMonthBanner();
    
    // Setup real-time updates listener
    setupRealTimeUpdates();
    
    // Show welcome toast
    setTimeout(() => {
        var userLang = getLang();
        const userName = sessionStorage.getItem('userName') || 'User';
        const userRole = sessionStorage.getItem('userRole');
        const roleText = userLang === 'ar' ? 
            (userRole === 'manager' ? 'مدير' : 'موظف') :
            (userRole === 'manager' ? 'Manager' : 'Employee');
        
        const count = indicators.length;
        const welcomeMsg = userLang === 'ar' ? 
            `مرحباً ${userName} (${roleText})! لديك ${count} مؤشر محفوظ` : 
            `Welcome ${userName} (${roleText})! You have ${count} saved indicators`;
        
        showToast(welcomeMsg, 'info', 5000);
        
        // If manager and showing current month only, show info
        if (userRole === 'manager' && showCurrentMonthOnly) {
            setTimeout(() => {
                const monthInfoMsg = userLang === 'ar' ? 
                    '💡 يتم عرض مؤشرات الشهر الحالي فقط. اضغط "عرض جميع البيانات" لرؤية الكل' : 
                    '💡 Showing current month indicators only. Click "Show All Data" to see everything';
                showToast(monthInfoMsg, 'info', 6000);
            }, 2000);
        }
    }, 500);
});

// ==================== Language Toggle ====================
function initializeLanguageToggle() {
    const languageToggle = document.getElementById('language-toggle');
    if (!languageToggle) return;
    
    languageToggle.addEventListener('click', () => {
        const currentLang = getCurrentLanguage();
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
        
        // Update language toggle button text
        const langText = document.getElementById('lang-text');
        if (langText) {
            langText.textContent = newLang === 'ar' ? 'English' : 'العربية';
        }
        
        // Update all UI elements
        translatePage();
        updateFilterMonthDropdown();
        updateIndicatorMonthDropdown();
        updateIndicatorYearDropdown();
        populateFilterDepartments();
        populateFilterYearDropdown();
        populateDepartments();
        updateDashboard();
        loadRecentSubmissions();
        updateCurrentMonthBanner();
    });
}

// ==================== Tab Management ====================
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // If no tabs exist, skip initialization
    if (tabButtons.length === 0) {
        console.log('⚠️ No tabs found, skipping tab initialization');
        return;
    }
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetSection = document.getElementById(`${targetTab}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Update dashboard when switching to manager tab
            if (targetTab === 'manager') {
                updateDashboard();
            }
        });
    });
}

// ==================== Employee Section ====================
function initializeEmployeeSection() {
    const form = document.getElementById('indicator-form');
    if (!form) {
        console.log('⚠️ indicator-form not found, skipping employee section initialization');
        return;
    }
    
    const fileInput = document.getElementById('pdf-file');
    const fileNameDisplay = document.getElementById('file-name');
    const sendDateInput = document.getElementById('send-date');
    const sendTimeInput = document.getElementById('send-time');
    const departmentSelect = document.getElementById('department');
    const indicatorSelect = document.getElementById('indicator');
    const customDepartmentGroup = document.getElementById('custom-department-group');
    const customDepartmentInput = document.getElementById('custom-department');
    const customIndicatorGroup = document.getElementById('custom-indicator-group');
    const customIndicatorInput = document.getElementById('custom-indicator');
    
    // Set previous month as default for indicator month
    const now = new Date();
    const indicatorMonthSelect = document.getElementById('indicator-month');
    const indicatorYearSelect = document.getElementById('indicator-year');
    const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const monthValue = String(previousMonth.getMonth() + 1).padStart(2, '0');
    indicatorMonthSelect.value = monthValue;
    
    // Populate indicator year dropdown
    populateIndicatorYearDropdown();
    
    // Set current year as default for indicator year
    indicatorYearSelect.value = previousMonth.getFullYear().toString();
    
    // Populate departments dropdown
    populateDepartments();
    
    const indicatorGroup = document.getElementById('indicator-group');
    
    // Handle department change
    departmentSelect.addEventListener('change', (e) => {
        const selectedDept = e.target.value;
        
        if (selectedDept === 'أخرى') {
            // Show custom department field and custom indicator field
            customDepartmentGroup.style.display = 'block';
            customDepartmentInput.required = true;
            indicatorGroup.style.display = 'none';
            indicatorSelect.required = false;
            indicatorSelect.disabled = true;
            customIndicatorGroup.style.display = 'block';
            customIndicatorInput.required = true;
        } else if (selectedDept) {
            // Show indicator dropdown for selected department
            customDepartmentGroup.style.display = 'none';
            customDepartmentInput.required = false;
            customDepartmentInput.value = '';
            indicatorGroup.style.display = 'block';
            indicatorSelect.required = true;
            populateIndicators(selectedDept);
            indicatorSelect.disabled = false;
            customIndicatorGroup.style.display = 'none';
            customIndicatorInput.required = false;
            customIndicatorInput.value = '';
        } else {
            // Reset all fields
            customDepartmentGroup.style.display = 'none';
            customDepartmentInput.required = false;
            customDepartmentInput.value = '';
            indicatorGroup.style.display = 'block';
            indicatorSelect.required = true;
            indicatorSelect.disabled = true;
            indicatorSelect.innerHTML = '<option value="">-- اختر القسم أولاً --</option>';
            customIndicatorGroup.style.display = 'none';
            customIndicatorInput.required = false;
            customIndicatorInput.value = '';
        }
    });
    
    // Handle indicator change
    indicatorSelect.addEventListener('change', (e) => {
        const selectedIndicator = e.target.value;
        
        if (selectedIndicator === 'أخرى') {
            indicatorGroup.style.display = 'none';
            indicatorSelect.required = false;
            customIndicatorGroup.style.display = 'block';
            customIndicatorInput.required = true;
        } else {
            customIndicatorGroup.style.display = 'none';
            customIndicatorInput.required = false;
            customIndicatorInput.value = '';
        }
    });
    
    // Handle file input display
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        var userLang = getLang();
        
        if (file) {
            // Accept PDF and Excel files
            const allowedTypes = [
                'application/pdf',
                'application/vnd.ms-excel', // .xls
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' // .xlsx
            ];
            
            if (!allowedTypes.includes(file.type)) {
                const errorMsg = userLang === 'ar' ? 
                    'الرجاء اختيار ملف PDF أو Excel فقط' : 
                    'Please select PDF or Excel file only';
                showToast(errorMsg, 'error');
                fileInput.value = '';
                const placeholderText = userLang === 'ar' ? 
                    'اختر ملف PDF أو Excel' : 
                    'Choose PDF or Excel file';
                fileNameDisplay.textContent = placeholderText;
                return;
            }
            
            // 100MB limit
            if (file.size > 100 * 1024 * 1024) {
                const errorMsg = userLang === 'ar' ? 
                    'حجم الملف يجب أن يكون أقل من 100 ميجابايت' : 
                    'File size must be less than 100 MB';
                showToast(errorMsg, 'error');
                fileInput.value = '';
                const placeholderText = userLang === 'ar' ? 
                    'اختر ملف PDF أو Excel' : 
                    'Choose PDF or Excel file';
                fileNameDisplay.textContent = placeholderText;
                return;
            }
            
            fileNameDisplay.textContent = file.name;
        } else {
            const placeholderText = userLang === 'ar' ? 
                'اختر ملف PDF أو Excel' : 
                'Choose PDF or Excel file';
            fileNameDisplay.textContent = placeholderText;
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        var userLang = getLang();
        const file = fileInput.files[0];
        
        if (!file) {
            const errorMsg = userLang === 'ar' ? 
                'الرجاء اختيار ملف' : 
                'Please select a file';
            showToast(errorMsg, 'warning');
            return;
        }
        
        // Set current date and time automatically
        const now = new Date();
        if (sendDateInput) {
            sendDateInput.value = now.toISOString().split('T')[0];
        }
        if (sendTimeInput) {
            sendTimeInput.value = now.toTimeString().slice(0, 5);
        }
        
        // Read file as base64
        const fileBase64 = await readFileAsBase64(file);
        
        // Get department and indicator values
        const deptValue = document.getElementById('department').value;
        const finalDepartment = deptValue === 'أخرى' ? 
            document.getElementById('custom-department').value : deptValue;
        
        const indicatorValue = document.getElementById('indicator').value;
        const finalIndicator = indicatorValue === 'أخرى' ? 
            document.getElementById('custom-indicator').value : indicatorValue;
        
        // Create indicator object
        const indicator = {
            id: generateId(),
            department: finalDepartment,
            indicator: finalIndicator,
            indicatorMonth: document.getElementById('indicator-month').value,
            indicatorYear: parseInt(document.getElementById('indicator-year').value),
            employeeName: document.getElementById('employee-name').value,
            sendDate: document.getElementById('send-date').value,
            sendTime: document.getElementById('send-time').value,
            fileName: file.name,
            fileData: fileBase64,
            notes: document.getElementById('notes').value,
            status: 'sent',
            createdAt: new Date().toISOString()
        };
        
        // Add to indicators array
        indicators.push(indicator);
        console.log('✅ Indicator added to array');
        console.log('📦 Total indicators now:', indicators.length);
        console.log('💾 Indicator data:', indicator);
        
        saveToLocalStorage();
        console.log('💾 Saved to localStorage');
        
        // Verify save
        const saved = JSON.parse(localStorage.getItem('indicators') || '[]');
        console.log('✔️ Verified in localStorage:', saved.length, 'indicators');
        
        // Trigger real-time update for manager dashboard
        window.dispatchEvent(new CustomEvent('indicatorsUpdated', { 
            detail: { action: 'add', indicator: indicator } 
        }));
        console.log('📡 Dispatched indicatorsUpdated event');
        
        // Show success toast with details
        var userLang = getLang();
        const successMsg = userLang === 'ar' ? 
            `✨ تم إرسال مؤشر "${finalIndicator}" بنجاح!` : 
            `✨ Indicator "${finalIndicator}" submitted successfully!`;
        showToast(successMsg, 'success', 4000);
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        form.reset();
        var userLang = getLang();
        const placeholderText = userLang === 'ar' ? 
            'اختر ملف PDF أو Excel' : 
            'Choose PDF or Excel file';
        fileNameDisplay.textContent = placeholderText;
        
        // Update recent submissions
        loadRecentSubmissions();
        
        // Reset dropdowns
        indicatorSelect.disabled = true;
        indicatorSelect.innerHTML = '<option value="">-- اختر القسم أولاً --</option>';
        customDepartmentGroup.style.display = 'none';
        customIndicatorGroup.style.display = 'none';
    });
}

// ==================== Populate Indicator Year Dropdown (Employee Form) ====================
function populateIndicatorYearDropdown() {
    const yearSelect = document.getElementById('indicator-year');
    if (!yearSelect) return;
    
    var userLang = getLang();
    const selectYearText = userLang === 'ar' ? '-- اختر السنة --' : '-- Select Year --';
    yearSelect.innerHTML = `<option value="">${selectYearText}</option>`;
    
    // Generate years from 2025 onwards (current year + 5 years ahead)
    const currentYear = new Date().getFullYear();
    const startYear = 2025;
    const endYear = currentYear + 5;
    
    for (let year = endYear; year >= startYear; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }
}

// ==================== Update Indicator Year Dropdown on Language Change ====================
function updateIndicatorYearDropdown() {
    const yearSelect = document.getElementById('indicator-year');
    if (!yearSelect) return;
    
    var userLang = getLang();
    const currentValue = yearSelect.value;
    
    const selectYearText = userLang === 'ar' ? '-- اختر السنة --' : '-- Select Year --';
    
    // Save current selection
    const currentYear = new Date().getFullYear();
    const startYear = 2025;
    const endYear = currentYear + 5;
    
    yearSelect.innerHTML = `<option value="">${selectYearText}</option>`;
    
    for (let year = endYear; year >= startYear; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }
    
    // Restore previous selection
    if (currentValue) {
        yearSelect.value = currentValue;
    }
}

// ==================== Update Indicator Month Dropdown on Language Change ====================
function updateIndicatorMonthDropdown() {
    const monthSelect = document.getElementById('indicator-month');
    if (!monthSelect) return;
    
    var userLang = getLang();
    const currentValue = monthSelect.value;
    
    const monthNamesAr = [
        'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    const monthNamesEn = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const monthNames = userLang === 'ar' ? monthNamesAr : monthNamesEn;
    const selectMonthText = userLang === 'ar' ? '-- اختر الشهر --' : '-- Select Month --';
    
    monthSelect.innerHTML = `<option value="">${selectMonthText}</option>`;
    
    monthNames.forEach((monthName, index) => {
        const option = document.createElement('option');
        option.value = String(index + 1).padStart(2, '0');
        option.textContent = monthName;
        monthSelect.appendChild(option);
    });
    
    // Restore previous selection
    if (currentValue) {
        monthSelect.value = currentValue;
    }
}

// ==================== Populate Departments ====================
function populateDepartments() {
    const departmentSelect = document.getElementById('department');
    
    // Check if getAllDepartments function exists
    if (typeof getAllDepartments !== 'function') {
        console.error('getAllDepartments function not found! Make sure indicators-data.js is loaded.');
        return;
    }
    
    const departments = getAllDepartments();
    var userLang = getLang();
    
    const selectDeptText = userLang === 'ar' ? '-- اختر القسم --' : '-- Select Department --';
    departmentSelect.innerHTML = `<option value="">${selectDeptText}</option>`;
    
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = getTranslatedDepartment(dept);
        departmentSelect.appendChild(option);
    });
    
    // Add "أخرى" / "Other" option
    const otherOption = document.createElement('option');
    otherOption.value = 'أخرى';
    otherOption.textContent = userLang === 'ar' ? 'أخرى' : 'Other';
    departmentSelect.appendChild(otherOption);
}

// ==================== Populate Indicators ====================
function populateIndicators(department) {
    const indicatorSelect = document.getElementById('indicator');
    const indicators = getIndicatorsByDepartment(department);
    var userLang = getLang();
    
    const selectIndText = userLang === 'ar' ? '-- اختر المؤشر --' : '-- Select Indicator --';
    indicatorSelect.innerHTML = `<option value="">${selectIndText}</option>`;
    
    indicators.forEach(indicator => {
        const option = document.createElement('option');
        option.value = indicator;
        option.textContent = getTranslatedIndicator(indicator);
        indicatorSelect.appendChild(option);
    });
    
    // Add "أخرى" / "Other" option
    const otherOption = document.createElement('option');
    otherOption.value = 'أخرى';
    otherOption.textContent = userLang === 'ar' ? 'أخرى' : 'Other';
    indicatorSelect.appendChild(otherOption);
}

// ==================== Manager Section ====================
function initializeManagerSection() {
    // Check if manager elements exist
    const applyFiltersBtn = document.getElementById('apply-filters');
    if (!applyFiltersBtn) {
        console.log('⚠️ Manager section elements not found, skipping manager section initialization');
        return;
    }
    
    // Populate filter departments
    populateFilterDepartments();
    
    // Populate year dropdowns (both for sort and filter)
    populateYearDropdown();
    populateFilterYearDropdown();
    
    // Update filter month dropdown with translations
    updateFilterMonthDropdown();
    
    // Initialize current month banner
    updateCurrentMonthBanner();
    
    // Initialize filters
    applyFiltersBtn.addEventListener('click', applyFilters);
    document.getElementById('reset-filters').addEventListener('click', resetFilters);
    
    // Initialize sorting
    document.getElementById('sort-by').addEventListener('change', handleSortChange);
    document.getElementById('sort-month').addEventListener('change', updateTable);
    document.getElementById('sort-year').addEventListener('change', updateTable);
    
    // Initialize export buttons
    document.getElementById('export-excel').addEventListener('click', exportToExcel);
    document.getElementById('export-pdf').addEventListener('click', exportToPDF);
    
    // Initialize charts for manager section
    initializeCharts();
}

// ==================== Initialize Interactive Charts ====================
// Global chart instances
let departmentChartInstance = null;
let monthlyChartInstance = null;
let indicatorChartInstance = null;
let yearlyChartInstance = null;

function initializeCharts() {
    // Check if we're on manager dashboard
    const isManager = userRole === 'manager';
    if (!isManager) {
        console.log('❌ Not manager, skipping charts');
        return;
    }
    
    console.log('🎨 Initializing charts for manager...');
    console.log('User role:', userRole);
    
    // Update stats
    updateDashboardStats();
    
    // Use global initialization function if available
    if (typeof window.initializeAllCharts === 'function') {
        console.log('✅ Using window.initializeAllCharts');
        window.initializeAllCharts();
    } else if (typeof initializePremiumCharts === 'function') {
        console.log('✅ Using initializePremiumCharts');
        initializePremiumCharts();
        if (typeof renderDepartmentsDetails === 'function') {
            renderDepartmentsDetails();
        }
    } else {
        console.log('⚠️ Premium charts not found, using legacy');
        renderDepartmentChart();
    }
}

// Update Dashboard Statistics
function updateDashboardStats() {
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    const departments = getAllDepartments();
    
    // Total departments
    document.getElementById('stat-departments').textContent = departments.length;
    
    // Total indicators (all available indicators)
    document.getElementById('stat-indicators').textContent = '87';
    
    // Submitted indicators
    document.getElementById('stat-submitted').textContent = indicators.length;
    
    // Completion percentage
    const totalPossible = departments.length * 87;
    const completionRate = totalPossible > 0 ? Math.round((indicators.length / totalPossible) * 100) : 0;
    document.getElementById('stat-completion').textContent = completionRate + '%';
    
    // Update mini progress bars if exist
    const progressSubmitted = document.getElementById('progress-submitted-mini');
    if (progressSubmitted) {
        const submittedPercent = totalPossible > 0 ? (indicators.length / totalPossible) * 100 : 0;
        progressSubmitted.style.width = submittedPercent + '%';
    }
    
    const progressCompletion = document.getElementById('progress-completion-mini');
    if (progressCompletion) {
        progressCompletion.style.width = completionRate + '%';
    }
    
    // Update trend indicator
    const trendValue = document.getElementById('stat-trend-value');
    if (trendValue) {
        trendValue.textContent = indicators.length > 0 ? '+' + indicators.length + '%' : '0%';
    }
    
    // Update performance badge
    const perfBadge = document.getElementById('performance-badge');
    if (perfBadge) {
        if (completionRate >= 80) perfBadge.textContent = 'ممتاز';
        else if (completionRate >= 60) perfBadge.textContent = 'جيد جداً';
        else if (completionRate >= 40) perfBadge.textContent = 'جيد';
        else perfBadge.textContent = 'يحتاج تحسين';
    }
}

// Chart 1: Department Performance - DISABLED (Using Premium Version)
function renderDepartmentChart() {
    // This function is now handled by premium-charts.js
    return;
    
    const ctx = document.getElementById('departmentChart');
    if (!ctx) return;
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    const departments = getAllDepartments();
    var userLang = getLang();
    
    // Count indicators per department
    const departmentCounts = {};
    departments.forEach(dept => {
        departmentCounts[dept] = 0;
    });
    
    indicators.forEach(indicator => {
        if (departmentCounts.hasOwnProperty(indicator.department)) {
            departmentCounts[indicator.department]++;
        }
    });
    
    // Get top 8 departments only for cleaner visualization
    const sortedDepartments = departments
        .sort((a, b) => departmentCounts[b] - departmentCounts[a])
        .slice(0, 8);
    
    const translatedLabels = sortedDepartments.map(dept => getTranslatedDepartment(dept));
    const data = sortedDepartments.map(dept => departmentCounts[dept]);
    
    // Calculate total for percentage
    const total = data.reduce((sum, val) => sum + val, 0);
    
    // Destroy existing chart
    if (departmentChartInstance) {
        departmentChartInstance.destroy();
    }
    
    // Modern gradient colors - Premium design
    const createGradient = (ctx, color1, color2) => {
        const gradient = ctx.createLinearGradient(0, 0, ctx.canvas.width * 0.8, 0);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        return gradient;
    };
    
    const colorPairs = [
        ['#6366f1', '#8b5cf6'],  // Indigo to Purple
        ['#ec4899', '#f43f5e'],  // Pink to Rose
        ['#3b82f6', '#06b6d4'],  // Blue to Cyan
        ['#10b981', '#14b8a6'],  // Emerald to Teal
        ['#f59e0b', '#f97316'],  // Amber to Orange
        ['#8b5cf6', '#d946ef'],  // Purple to Fuchsia
        ['#06b6d4', '#0ea5e9'],  // Cyan to Sky
        ['#14b8a6', '#22c55e']   // Teal to Green
    ];
    
    const backgroundColors = data.map((_, index) => {
        const [color1, color2] = colorPairs[index % colorPairs.length];
        return createGradient(ctx.getContext('2d'), color1, color2);
    });
    
    departmentChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: translatedLabels,
            datasets: [{
                label: userLang === 'ar' ? 'عدد المؤشرات' : 'Indicators Count',
                data: data,
                backgroundColor: backgroundColors,
                borderWidth: 0,
                borderRadius: {
                    topLeft: 12,
                    topRight: 12,
                    bottomLeft: 12,
                    bottomRight: 12
                },
                barThickness: 45,
                hoverBackgroundColor: backgroundColors
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    left: 0,
                    right: 40,
                    top: 10,
                    bottom: 10
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: 'rgba(15, 23, 42, 0.96)',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(99, 102, 241, 0.5)',
                    borderWidth: 2,
                    padding: 20,
                    displayColors: false,
                    titleFont: {
                        size: 16,
                        weight: '700',
                        family: 'Cairo'
                    },
                    bodyFont: {
                        size: 15,
                        weight: '500',
                        family: 'Cairo'
                    },
                    cornerRadius: 12,
                    callbacks: {
                        title: function(context) {
                            return context[0].label;
                        },
                        label: function(context) {
                            const value = context.parsed.x;
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                            const indicatorText = userLang === 'ar' ? 'مؤشر' : 'indicator';
                            const percentText = userLang === 'ar' ? 'من الإجمالي' : 'of total';
                            return [
                                `${value} ${indicatorText}`,
                                `${percentage}% ${percentText}`
                            ];
                        }
                    }
                },
                datalabels: {
                    anchor: 'end',
                    align: 'end',
                    formatter: (value, context) => {
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(0) : 0;
                        return `${value} (${percentage}%)`;
                    },
                    color: '#1e293b',
                    font: {
                        weight: '700',
                        size: 13,
                        family: 'Cairo'
                    },
                    offset: 8,
                    padding: 4
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: Math.max(...data) * 1.15, // Add 15% space for labels
                    ticks: {
                        stepSize: Math.ceil(Math.max(...data) / 5),
                        font: {
                            size: 13,
                            weight: '600',
                            family: 'Cairo'
                        },
                        color: '#64748b',
                        padding: 8
                    },
                    grid: {
                        color: 'rgba(148, 163, 184, 0.08)',
                        lineWidth: 1,
                        drawBorder: false
                    },
                    border: {
                        display: false
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: 14,
                            weight: '700',
                            family: 'Cairo'
                        },
                        color: '#1e293b',
                        padding: 15,
                        crossAlign: 'far'
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    border: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart',
                onProgress: function(animation) {
                    // Add shimmer effect during animation
                    const chart = animation.chart;
                    const ctx = chart.ctx;
                    const chartArea = chart.chartArea;
                    
                    if (animation.currentStep / animation.numSteps < 1) {
                        ctx.save();
                        ctx.globalAlpha = 0.15;
                        const shimmerGradient = ctx.createLinearGradient(
                            chartArea.left,
                            0,
                            chartArea.right,
                            0
                        );
                        shimmerGradient.addColorStop(0, 'transparent');
                        shimmerGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
                        shimmerGradient.addColorStop(1, 'transparent');
                        
                        const shimmerX = (animation.currentStep / animation.numSteps) * chartArea.width;
                        ctx.fillStyle = shimmerGradient;
                        ctx.fillRect(shimmerX - 50, chartArea.top, 100, chartArea.bottom - chartArea.top);
                        ctx.restore();
                    }
                }
            }
        },
        plugins: [{
            afterDatasetsDraw: function(chart) {
                const ctx = chart.ctx;
                const meta = chart.getDatasetMeta(0);
                
                meta.data.forEach((bar, index) => {
                    const value = chart.data.datasets[0].data[index];
                    const percentage = total > 0 ? ((value / total) * 100).toFixed(0) : 0;
                    
                    // Draw value and percentage
                    ctx.save();
                    ctx.font = 'bold 14px Cairo';
                    ctx.fillStyle = '#1e293b';
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'middle';
                    
                    const text = `${value} (${percentage}%)`;
                    const x = bar.x + 10;
                    const y = bar.y;
                    
                    // Draw background for text
                    const textWidth = ctx.measureText(text).width;
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
                    ctx.fillRect(x - 5, y - 10, textWidth + 10, 20);
                    
                    // Draw text
                    ctx.fillStyle = '#1e293b';
                    ctx.fillText(text, x, y);
                    ctx.restore();
                });
            }
        }]
    });
}

// Chart 2: Monthly Trend (Line Chart)
function renderMonthlyChart() {
    const ctx = document.getElementById('monthlyChart');
    if (!ctx) return;
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    var userLang = getLang();
    
    // Get month names
    const monthNames = userLang === 'ar' 
        ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
        : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    // Count indicators per month
    const monthlyCounts = new Array(12).fill(0);
    
    indicators.forEach(indicator => {
        const month = parseInt(indicator.indicatorMonth) - 1; // 0-indexed
        if (month >= 0 && month < 12) {
            monthlyCounts[month]++;
        }
    });
    
    // Destroy existing chart
    if (monthlyChartInstance) {
        monthlyChartInstance.destroy();
    }
    
    monthlyChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthNames,
            datasets: [{
                label: userLang === 'ar' ? 'عدد الإرساليات' : 'Submissions Count',
                data: monthlyCounts,
                borderColor: 'rgba(102, 126, 234, 0.9)',
                backgroundColor: 'rgba(102, 126, 234, 0.15)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverBorderWidth: 3,
                borderWidth: 3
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
                    backgroundColor: 'rgba(31, 41, 55, 0.95)',
                    padding: 12,
                    titleFont: { size: 13, weight: '600' },
                    bodyFont: { size: 12 },
                    borderWidth: 0,
                    cornerRadius: 8,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        font: { size: 11 },
                        color: '#6b7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        lineWidth: 1
                    }
                },
                x: {
                    ticks: {
                        font: { size: 10 },
                        color: '#6b7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.03)'
                    }
                }
            },
            animation: {
                duration: 1200,
                easing: 'easeOutCubic',
                delay: function(context) {
                    return context.dataIndex * 50;
                }
            }
        }
    });
}

// Chart 3: Indicator Distribution (Doughnut Chart)
function renderIndicatorChart() {
    const ctx = document.getElementById('indicatorChart');
    if (!ctx) return;
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    var userLang = getLang();
    
    // Count each unique indicator
    const indicatorCounts = {};
    indicators.forEach(item => {
        const indicatorName = item.indicator;
        indicatorCounts[indicatorName] = (indicatorCounts[indicatorName] || 0) + 1;
    });
    
    // Get top 8 indicators
    const sortedIndicators = Object.entries(indicatorCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);
    
    const labels = sortedIndicators.map(item => getTranslatedIndicator(item[0]));
    const data = sortedIndicators.map(item => item[1]);
    
    // Destroy existing chart
    if (indicatorChartInstance) {
        indicatorChartInstance.destroy();
    }
    
    const colors = [
        'rgba(102, 126, 234, 0.9)',
        'rgba(240, 147, 251, 0.9)',
        'rgba(79, 172, 254, 0.9)',
        'rgba(67, 233, 123, 0.9)',
        'rgba(251, 146, 60, 0.9)',
        'rgba(236, 72, 153, 0.9)',
        'rgba(139, 92, 246, 0.9)',
        'rgba(56, 249, 215, 0.9)'
    ];
    
    indicatorChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#fff',
                borderWidth: 2,
                hoverOffset: 8,
                hoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        font: { size: 10 },
                        padding: 12,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        boxWidth: 8
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(31, 41, 55, 0.95)',
                    padding: 12,
                    titleFont: { size: 13, weight: '600' },
                    bodyFont: { size: 11 },
                    borderWidth: 0,
                    cornerRadius: 8,
                    displayColors: true,
                    boxWidth: 8,
                    boxHeight: 8,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return ` ${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                animateScale: false,
                duration: 1000,
                easing: 'easeOutCubic'
            }
        }
    });
}

// Chart 4: Yearly Comparison (Bar Chart)
function renderYearlyChart() {
    const ctx = document.getElementById('yearlyChart');
    if (!ctx) return;
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    var userLang = getLang();
    
    // Count indicators per year
    const yearlyCounts = {};
    indicators.forEach(indicator => {
        const year = indicator.indicatorYear;
        yearlyCounts[year] = (yearlyCounts[year] || 0) + 1;
    });
    
    // Sort years
    const years = Object.keys(yearlyCounts).sort();
    const data = years.map(year => yearlyCounts[year]);
    
    // Destroy existing chart
    if (yearlyChartInstance) {
        yearlyChartInstance.destroy();
    }
    
    yearlyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: userLang === 'ar' ? 'عدد المؤشرات' : 'Indicators Count',
                data: data,
                backgroundColor: 'rgba(67, 233, 123, 0.85)',
                borderColor: 'rgba(67, 233, 123, 1)',
                borderWidth: 1,
                borderRadius: 6,
                barThickness: 50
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
                    backgroundColor: 'rgba(31, 41, 55, 0.95)',
                    padding: 12,
                    titleFont: { size: 13, weight: '600' },
                    bodyFont: { size: 12 },
                    borderWidth: 0,
                    cornerRadius: 8,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        font: { size: 11 },
                        color: '#6b7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        lineWidth: 1
                    }
                },
                x: {
                    ticks: {
                        font: { size: 11 },
                        color: '#6b7280'
                    },
                    grid: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutCubic'
            }
        }
    });
}

// Update charts when data changes
function updateCharts() {
    if (userRole === 'manager') {
        updateDashboardStats();
        // Use global initialization function
        if (typeof window.initializeAllCharts === 'function') {
            console.log('🔄 Refreshing charts via initializeAllCharts');
            window.initializeAllCharts();
        } else if (typeof initializePremiumCharts === 'function') {
            console.log('🔄 Refreshing charts via initializePremiumCharts');
            initializePremiumCharts();
            if (typeof renderDepartmentsDetails === 'function') {
                renderDepartmentsDetails();
            }
        }
    }
}

// ==================== Populate Filter Departments ====================
function populateFilterDepartments() {
    const filterDepartment = document.getElementById('filter-department');
    const departments = getAllDepartments();
    var userLang = getLang();
    
    const allDeptsText = userLang === 'ar' ? 'جميع الأقسام' : 'All Departments';
    filterDepartment.innerHTML = `<option value="">${allDeptsText}</option>`;
    
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = getTranslatedDepartment(dept);
        filterDepartment.appendChild(option);
    });
}

// ==================== Populate Year Dropdown ====================
function populateYearDropdown() {
    const yearSelect = document.getElementById('sort-year');
    var userLang = getLang();
    const allYearsText = userLang === 'ar' ? 'جميع السنوات' : 'All Years';
    
    yearSelect.innerHTML = `<option value="">${allYearsText}</option>`;
    
    // Get unique years from indicators
    const years = new Set();
    indicators.forEach(ind => {
        const year = new Date(ind.sendDate).getFullYear();
        years.add(year);
    });
    
    // Sort years descending
    const sortedYears = Array.from(years).sort((a, b) => b - a);
    
    sortedYears.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    });
}

// ==================== Populate Filter Year Dropdown ====================
function populateFilterYearDropdown() {
    const yearSelect = document.getElementById('filter-year');
    if (!yearSelect) return;
    
    var userLang = getLang();
    const allYearsText = userLang === 'ar' ? 'جميع السنوات' : 'All Years';
    yearSelect.innerHTML = `<option value="">${allYearsText}</option>`;
    
    // Get unique years from indicators
    const years = new Set();
    indicators.forEach(ind => {
        if (ind.indicatorYear) {
            years.add(ind.indicatorYear);
        } else if (ind.sendDate) {
            const year = new Date(ind.sendDate).getFullYear();
            years.add(year);
        }
    });
    
    // Sort years descending
    const sortedYears = Array.from(years).sort((a, b) => b - a);
    
    sortedYears.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    });
}

// ==================== Update Filter Month Dropdown ====================
function updateFilterMonthDropdown() {
    const monthSelect = document.getElementById('filter-month');
    if (!monthSelect) return;
    
    var userLang = getLang();
    const currentValue = monthSelect.value;
    
    const monthNamesAr = [
        'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
        'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    const monthNamesEn = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const monthNames = userLang === 'ar' ? monthNamesAr : monthNamesEn;
    const allMonthsText = userLang === 'ar' ? 'جميع الأشهر' : 'All Months';
    
    monthSelect.innerHTML = `<option value="">${allMonthsText}</option>`;
    
    monthNames.forEach((monthName, index) => {
        const option = document.createElement('option');
        option.value = String(index + 1).padStart(2, '0');
        option.textContent = monthName;
        monthSelect.appendChild(option);
    });
    
    // Restore previous selection
    if (currentValue) {
        monthSelect.value = currentValue;
    }
}

// ==================== Handle Sort Change ====================
function handleSortChange() {
    const sortBy = document.getElementById('sort-by').value;
    const monthGroup = document.getElementById('month-filter-group');
    const yearGroup = document.getElementById('year-filter-group');
    
    // Show/hide month and year filters based on sort type
    if (sortBy === 'month') {
        monthGroup.style.display = 'block';
        yearGroup.style.display = 'block';
    } else {
        monthGroup.style.display = 'none';
        yearGroup.style.display = 'none';
    }
    
    // Update table with new sorting
    updateTable();
}

// ==================== Current Month Banner Management ====================
function updateCurrentMonthBanner() {
    const banner = document.getElementById('current-month-banner');
    const monthText = document.getElementById('current-month-text');
    const btn = document.getElementById('show-all-data-btn');
    
    if (!banner || !monthText || !btn) return;
    
    const range = getCurrentMonthRange();
    var userLang = getLang();
    
    if (showCurrentMonthOnly && !currentFilter.dateFrom && !currentFilter.dateTo) {
        // Show banner with current month
        banner.classList.remove('hidden');
        monthText.textContent = userLang === 'ar' ? 
            `${range.monthName} ${range.year}` : 
            `${range.monthNameEn} ${range.year}`;
        
        btn.innerHTML = userLang === 'ar' ? 
            '<i class="fas fa-eye"></i> عرض جميع البيانات' :
            '<i class="fas fa-eye"></i> Show All Data';
    } else {
        // Hide banner when showing all data or custom date filter
        banner.classList.add('hidden');
    }
}

function showAllData() {
    showCurrentMonthOnly = false;
    updateCurrentMonthBanner();
    updateDashboard();
}

function showCurrentMonthData() {
    showCurrentMonthOnly = true;
    // Clear date filters
    currentFilter.dateFrom = '';
    currentFilter.dateTo = '';
    document.getElementById('filter-date-from').value = '';
    document.getElementById('filter-date-to').value = '';
    updateCurrentMonthBanner();
    updateDashboard();
}

// ==================== Load Recent Submissions ====================
function loadRecentSubmissions() {
    const recentList = document.getElementById('recent-list');
    if (!recentList) {
        console.log('⚠️ recent-list element not found, skipping loadRecentSubmissions');
        return;
    }
    
    const recentIndicators = [...indicators].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
    ).slice(0, 5);
    
    var userLang = getLang();
    const noSubmissionsText = userLang === 'ar' ? 'لا توجد إرسالات حديثة' : 'No recent submissions';
    const byText = userLang === 'ar' ? 'بواسطة:' : 'By:';
    
    if (recentIndicators.length === 0) {
        recentList.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #6c757d;">
                <i class="fas fa-inbox" style="font-size: 3rem; opacity: 0.5; margin-bottom: 1rem;"></i>
                <p>${noSubmissionsText}</p>
            </div>
        `;
        return;
    }
    
    recentList.innerHTML = recentIndicators.map(indicator => {
        const translatedDept = getTranslatedDepartment(indicator.department);
        const fileInfo = getFileIcon(indicator.fileName);
        return `
            <div class="recent-item">
                <div class="recent-icon">
                    <i class="${fileInfo.icon}" style="color: ${fileInfo.color};"></i>
                </div>
                <div class="recent-info">
                    <h4>${translatedDept}</h4>
                    <p>${byText} ${indicator.employeeName}</p>
                </div>
                <div class="recent-time">
                    <p>${formatDate(indicator.sendDate)}</p>
                    <p>${indicator.sendTime}</p>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== Update Dashboard ====================
function updateDashboard() {
    // Check if dashboard elements exist
    if (!document.getElementById('total-departments')) {
        console.log('⚠️ Dashboard elements not found, skipping updateDashboard');
        return;
    }
    
    console.log('📊 updateDashboard called');
    console.log('📦 Total indicators:', indicators.length);
    console.log('📋 Indicators data:', indicators);
    updateStatistics();
    updateTable();
    updateCharts(); // Update visual analytics charts
}

function updateStatistics() {
    const totalDepartmentsElement = document.getElementById('total-departments');
    if (!totalDepartmentsElement) {
        console.log('⚠️ Statistics elements not found, skipping updateStatistics');
        return;
    }
    
    const departments = getAllDepartments();
    const totalDepartments = departments.length;
    
    // Filter indicators based on current month if enabled
    let relevantIndicators = indicators;
    if (showCurrentMonthOnly && !currentFilter.dateFrom && !currentFilter.dateTo) {
        relevantIndicators = indicators.filter(ind => isInCurrentMonth(ind));
    }
    
    const totalIndicatorsSent = relevantIndicators.length;
    const totalPossibleIndicators = getTotalIndicatorsCount();
    
    const completionRate = totalPossibleIndicators > 0 ? 
        Math.round((totalIndicatorsSent / totalPossibleIndicators) * 100) : 0;
    
    document.getElementById('total-departments').textContent = totalDepartments;
    document.getElementById('sent-count').textContent = totalIndicatorsSent;
    document.getElementById('pending-count').textContent = Math.max(0, totalPossibleIndicators - totalIndicatorsSent);
    document.getElementById('completion-rate').textContent = completionRate + '%';
    
    // Update smart analytics
    updateSmartAnalytics();
}

function updateSmartAnalytics() {
    var userLang = getLang();
    const indicatorText = userLang === 'ar' ? 'مؤشر' : 'indicator';
    const indicatorsText = userLang === 'ar' ? 'مؤشر' : 'indicators';
    
    // Filter indicators based on current month if enabled
    let relevantIndicators = indicators;
    if (showCurrentMonthOnly && !currentFilter.dateFrom && !currentFilter.dateTo) {
        relevantIndicators = indicators.filter(ind => isInCurrentMonth(ind));
    }
    
    // Top department (most submissions)
    const departmentCounts = {};
    relevantIndicators.forEach(ind => {
        departmentCounts[ind.department] = (departmentCounts[ind.department] || 0) + 1;
    });
    
    let topDept = '-';
    let maxCount = 0;
    for (const [dept, count] of Object.entries(departmentCounts)) {
        if (count > maxCount) {
            maxCount = count;
            topDept = dept;
        }
    }
    
    const translatedTopDept = topDept !== '-' ? getTranslatedDepartment(topDept) : '-';
    document.getElementById('top-department').textContent = translatedTopDept;
    document.getElementById('top-department-count').textContent = maxCount > 0 ? `${maxCount} ${maxCount === 1 ? indicatorText : indicatorsText}` : '';
    
    // Pending departments
    const allDepts = getAllDepartments();
    const deptsWithSubmissions = new Set(relevantIndicators.map(ind => ind.department));
    const pendingCount = allDepts.filter(dept => !deptsWithSubmissions.has(dept)).length;
    document.getElementById('pending-departments').textContent = pendingCount;
    
    // Daily average
    if (relevantIndicators.length > 0) {
        const dates = relevantIndicators.map(ind => new Date(ind.createdAt));
        const oldestDate = new Date(Math.min(...dates));
        const newestDate = new Date(Math.max(...dates));
        const daysDiff = Math.max(1, Math.ceil((newestDate - oldestDate) / (1000 * 60 * 60 * 24)));
        const dailyAvg = (relevantIndicators.length / daysDiff).toFixed(1);
        document.getElementById('daily-average').textContent = dailyAvg;
    } else {
        document.getElementById('daily-average').textContent = '0';
    }
    
    // Last submission
    if (relevantIndicators.length > 0) {
        const sortedIndicators = [...relevantIndicators].sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
        );
        const lastInd = sortedIndicators[0];
        const lastDate = new Date(lastInd.createdAt);
        const now = new Date();
        const hoursDiff = Math.floor((now - lastDate) / (1000 * 60 * 60));
        
        let timeText = '';
        if (hoursDiff < 1) {
            timeText = userLang === 'ar' ? 'منذ دقائق' : 'Minutes ago';
        } else if (hoursDiff < 24) {
            const hourText = userLang === 'ar' ? 
                (hoursDiff === 1 ? 'ساعة' : 'ساعات') : 
                (hoursDiff === 1 ? 'hour ago' : 'hours ago');
            timeText = userLang === 'ar' ? `منذ ${hoursDiff} ${hourText}` : `${hoursDiff} ${hourText}`;
        } else {
            const daysDiff = Math.floor(hoursDiff / 24);
            const dayText = userLang === 'ar' ? 
                (daysDiff === 1 ? 'يوم' : 'أيام') : 
                (daysDiff === 1 ? 'day ago' : 'days ago');
            timeText = userLang === 'ar' ? `منذ ${daysDiff} ${dayText}` : `${daysDiff} ${dayText}`;
        }
        
        const translatedLastDept = getTranslatedDepartment(lastInd.department);
        document.getElementById('last-submission').textContent = timeText;
        document.getElementById('last-submission-dept').textContent = translatedLastDept;
    } else {
        document.getElementById('last-submission').textContent = '-';
        document.getElementById('last-submission-dept').textContent = '';
    }
}

function updateTable() {
    console.log('📋 updateTable called');
    console.log('📦 indicators.length:', indicators.length);
    
    // Get all indicators and apply filters
    let filteredIndicators = [...indicators];
    console.log('🔍 filteredIndicators (before filters):', filteredIndicators.length);
    
    // Apply current month filter if enabled
    console.log('📅 showCurrentMonthOnly:', showCurrentMonthOnly);
    if (showCurrentMonthOnly && !currentFilter.dateFrom && !currentFilter.dateTo) {
        console.log('🔍 Filtering by current month...');
        const beforeFilter = filteredIndicators.length;
        filteredIndicators = filteredIndicators.filter(ind => isInCurrentMonth(ind));
        console.log(`📊 Filtered from ${beforeFilter} to ${filteredIndicators.length} (current month only)`);
    }
    
    if (currentFilter.department) {
        filteredIndicators = filteredIndicators.filter(ind => 
            ind.department === currentFilter.department
        );
    }
    
    if (currentFilter.status) {
        // Status filter doesn't apply since we're showing all sent indicators
        if (currentFilter.status === 'pending') {
            filteredIndicators = []; // No pending indicators in this view
        }
    }
    
    // Apply month filter
    if (currentFilter.month) {
        filteredIndicators = filteredIndicators.filter(ind => {
            // Use indicatorMonth if available, otherwise use sendDate
            if (ind.indicatorMonth) {
                return ind.indicatorMonth === currentFilter.month;
            } else if (ind.sendDate) {
                const date = new Date(ind.sendDate);
                const month = String(date.getMonth() + 1).padStart(2, '0');
                return month === currentFilter.month;
            }
            return false;
        });
    }
    
    // Apply year filter
    if (currentFilter.year) {
        filteredIndicators = filteredIndicators.filter(ind => {
            // Use indicatorYear if available, otherwise use sendDate
            if (ind.indicatorYear) {
                return String(ind.indicatorYear) === String(currentFilter.year);
            } else if (ind.sendDate) {
                const date = new Date(ind.sendDate);
                const year = String(date.getFullYear());
                return year === String(currentFilter.year);
            }
            return false;
        });
    }
    
    if (currentFilter.dateFrom || currentFilter.dateTo) {
        filteredIndicators = filteredIndicators.filter(ind => {
            const sendDate = new Date(ind.sendDate);
            const from = currentFilter.dateFrom ? new Date(currentFilter.dateFrom) : null;
            const to = currentFilter.dateTo ? new Date(currentFilter.dateTo) : null;
            
            if (from && sendDate < from) return false;
            if (to && sendDate > to) return false;
            
            return true;
        });
    }
    
    // Apply sorting based on selected sort option
    const sortBy = document.getElementById('sort-by') ? document.getElementById('sort-by').value : 'date-desc';
    const sortMonth = document.getElementById('sort-month') ? document.getElementById('sort-month').value : '';
    const sortYear = document.getElementById('sort-year') ? document.getElementById('sort-year').value : '';
    
    // If month sorting is selected, filter by month and year
    if (sortBy === 'month') {
        if (sortMonth) {
            filteredIndicators = filteredIndicators.filter(ind => {
                const date = new Date(ind.sendDate);
                const month = String(date.getMonth() + 1).padStart(2, '0');
                return month === sortMonth;
            });
        }
        if (sortYear) {
            filteredIndicators = filteredIndicators.filter(ind => {
                const date = new Date(ind.sendDate);
                const year = String(date.getFullYear());
                return year === sortYear;
            });
        }
        // Sort by date descending within the month
        filteredIndicators.sort((a, b) => new Date(b.sendDate) - new Date(a.sendDate));
    } else if (sortBy === 'date-desc') {
        // Sort by date (newest first)
        filteredIndicators.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'date-asc') {
        // Sort by date (oldest first)
        filteredIndicators.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === 'department') {
        // Sort by department alphabetically
        var userLang = getLang();
        filteredIndicators.sort((a, b) => {
            const deptA = userLang === 'ar' ? a.department : getTranslatedDepartment(a.department);
            const deptB = userLang === 'ar' ? b.department : getTranslatedDepartment(b.department);
            return deptA.localeCompare(deptB, userLang === 'ar' ? 'ar' : 'en');
        });
    } else if (sortBy === 'indicator') {
        // Sort by indicator alphabetically
        var userLang = getLang();
        filteredIndicators.sort((a, b) => {
            const indA = userLang === 'ar' ? a.indicator : getTranslatedIndicator(a.indicator);
            const indB = userLang === 'ar' ? b.indicator : getTranslatedIndicator(b.indicator);
            return indA.localeCompare(indB, userLang === 'ar' ? 'ar' : 'en');
        });
    }
    
    const tableBody = document.getElementById('table-body');
    const noData = document.getElementById('no-data');
    
    console.log('🔍 filteredIndicators (after all filters):', filteredIndicators.length);
    console.log('📋 Filtered data:', filteredIndicators);
    
    if (filteredIndicators.length === 0) {
        console.log('⚠️ No data to display - showing empty state');
        tableBody.innerHTML = '';
        noData.style.display = 'block';
        return;
    }
    
    console.log('✅ Displaying', filteredIndicators.length, 'indicators in table');
    noData.style.display = 'none';
    
    var userLang = getLang();
    const sentText = userLang === 'ar' ? 'تم الإرسال' : 'Sent';
    const viewText = userLang === 'ar' ? 'عرض' : 'View';
    const downloadText = userLang === 'ar' ? 'عرض/تحميل' : 'View/Download';
    const deleteText = userLang === 'ar' ? 'حذف' : 'Delete';
    
    tableBody.innerHTML = filteredIndicators.map(indicator => {
        const translatedDept = getTranslatedDepartment(indicator.department);
        const translatedInd = getTranslatedIndicator(indicator.indicator);
        
        // Format indicator month
        let indicatorMonthText = '-';
        if (indicator.indicatorMonth && indicator.indicatorYear) {
            const monthNames = userLang === 'ar' ? 
                ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] :
                ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            const monthIndex = parseInt(indicator.indicatorMonth) - 1;
            indicatorMonthText = `${monthNames[monthIndex]} ${indicator.indicatorYear}`;
        }
        
        return `
            <tr>
                <td><strong>${translatedDept}</strong></td>
                <td>${translatedInd || '-'}</td>
                <td><strong style="color: var(--primary-color);">${indicatorMonthText}</strong></td>
                <td>
                    <span class="status-badge status-sent">
                        <i class="fas fa-check-circle"></i>
                        ${sentText}
                    </span>
                </td>
                <td>${indicator.employeeName}</td>
                <td>${formatDate(indicator.sendDate)}</td>
                <td>${indicator.sendTime}</td>
                <td>
                    ${(() => {
                        const fileInfo = getFileIcon(indicator.fileName);
                        return `<i class="${fileInfo.icon}" style="color: ${fileInfo.color}; margin-${userLang === 'ar' ? 'left' : 'right'}: 0.5rem;"></i>`;
                    })()}
                    ${indicator.fileName}
                </td>
                <td>${indicator.notes || '-'}</td>
                <td class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="viewDetails('${indicator.id}')">
                        <i class="fas fa-eye"></i>
                        ${viewText}
                    </button>
                    <button class="btn btn-success btn-sm" onclick="downloadPDF('${indicator.id}')">
                        <i class="fas fa-external-link-alt"></i>
                        ${downloadText}
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteIndicator('${indicator.id}')">
                        <i class="fas fa-trash"></i>
                        ${deleteText}
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    // 🎯 إعادة تفعيل نظام الصفوف القابلة للطي بعد تحديث الجدول
    // استخدام requestAnimationFrame للتأكد من تحديث DOM
    requestAnimationFrame(() => {
        if (typeof initializeExpandableTable === 'function') {
            initializeExpandableTable();
            console.log('✅ تم تفعيل الصفوف القابلة للطي بعد تحديث الجدول');
        }
    });
}

// ==================== Filter Functions ====================
function applyFilters() {
    currentFilter.department = document.getElementById('filter-department').value;
    currentFilter.status = document.getElementById('filter-status').value;
    currentFilter.month = document.getElementById('filter-month').value;
    currentFilter.year = document.getElementById('filter-year').value;
    currentFilter.dateFrom = document.getElementById('filter-date-from').value;
    currentFilter.dateTo = document.getElementById('filter-date-to').value;
    
    // If custom filters are applied, show all data
    if (currentFilter.month || currentFilter.year || currentFilter.dateFrom || currentFilter.dateTo) {
        showCurrentMonthOnly = false;
    }
    
    updateCurrentMonthBanner();
    updateTable();
}

function resetFilters() {
    document.getElementById('filter-department').value = '';
    document.getElementById('filter-status').value = '';
    document.getElementById('filter-month').value = '';
    document.getElementById('filter-year').value = '';
    document.getElementById('filter-date-from').value = '';
    document.getElementById('filter-date-to').value = '';
    
    currentFilter = {
        department: '',
        status: '',
        month: '',
        year: '',
        dateFrom: '',
        dateTo: ''
    };
    
    // Return to current month view
    showCurrentMonthData();
}

// ==================== View Details ====================
function viewDetails(id) {
    const indicator = indicators.find(ind => ind.id === id);
    if (!indicator) return;
    
    var userLang = getLang();
    const labels = userLang === 'ar' ? {
        department: 'القسم:',
        indicator: 'المؤشر:',
        indicatorMonth: 'شهر المؤشر:',
        employee: 'اليوزر الوزاري:',
        sendDate: 'تاريخ الإرسال:',
        sendTime: 'وقت الإرسال:',
        fileName: 'اسم الملف:',
        notes: 'الملاحظات:',
        created: 'تاريخ الإنشاء:',
        noNotes: 'لا توجد ملاحظات'
    } : {
        department: 'Department:',
        indicator: 'Indicator:',
        indicatorMonth: 'Indicator Month:',
        employee: 'Ministerial Username:',
        sendDate: 'Submission Date:',
        sendTime: 'Submission Time:',
        fileName: 'File Name:',
        notes: 'Notes:',
        created: 'Created At:',
        noNotes: 'No notes'
    };
    
    const translatedDept = getTranslatedDepartment(indicator.department);
    const translatedInd = getTranslatedIndicator(indicator.indicator);
    
    // Format indicator month
    let indicatorMonthText = '-';
    if (indicator.indicatorMonth && indicator.indicatorYear) {
        const monthNames = userLang === 'ar' ? 
            ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] :
            ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const monthIndex = parseInt(indicator.indicatorMonth) - 1;
        indicatorMonthText = `${monthNames[monthIndex]} ${indicator.indicatorYear}`;
    }
    
    const detailsContent = document.getElementById('details-content');
    detailsContent.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">${labels.department}</div>
            <div class="detail-value">${translatedDept}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.indicator}</div>
            <div class="detail-value">${translatedInd || '-'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.indicatorMonth}</div>
            <div class="detail-value"><strong style="color: var(--primary-color);">${indicatorMonthText}</strong></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.employee}</div>
            <div class="detail-value">${indicator.employeeName}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.sendDate}</div>
            <div class="detail-value">${formatDate(indicator.sendDate)}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.sendTime}</div>
            <div class="detail-value">${indicator.sendTime}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.fileName}</div>
            <div class="detail-value">${indicator.fileName}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.notes}</div>
            <div class="detail-value">${indicator.notes || labels.noNotes}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">${labels.created}</div>
            <div class="detail-value">${formatDateTime(indicator.createdAt)}</div>
        </div>
        <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
            <button class="btn btn-success" onclick="downloadPDF('${indicator.id}')">
                <i class="fas fa-external-link-alt"></i>
                ${userLang === 'ar' ? 'عرض/تحميل الملف' : 'View/Download File'}
            </button>
            <button class="btn btn-secondary" onclick="closeDetailsModal()">
                <i class="fas fa-times"></i>
                إغلاق
            </button>
        </div>
    `;
    
    document.getElementById('details-modal').classList.add('active');
}

function closeDetailsModal() {
    document.getElementById('details-modal').classList.remove('active');
}

// ==================== Download/View File ====================
function downloadPDF(id) {
    const indicator = indicators.find(ind => ind.id === id);
    if (!indicator) return;
    
    try {
        // Try to open in new tab first (better for viewing)
        const newWindow = window.open(indicator.fileData, '_blank');
        
        // If popup blocked or failed, fallback to download
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
            // Fallback: direct download
            const link = document.createElement('a');
            link.href = indicator.fileData;
            link.download = indicator.fileName;
            link.target = '_blank'; // Try to open in new tab
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } catch (error) {
        console.error('Error opening file:', error);
        // Fallback: direct download
        const link = document.createElement('a');
        link.href = indicator.fileData;
        link.download = indicator.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// ==================== Delete Indicator ====================
function deleteIndicator(id) {
    if (!confirm('هل أنت متأكد من حذف هذا المؤشر؟')) return;
    
    indicators = indicators.filter(ind => ind.id !== id);
    saveToLocalStorage();
    updateDashboard();
    loadRecentSubmissions();
    
    var userLang = getLang();
    const successMsg = userLang === 'ar' ? 'تم حذف المؤشر بنجاح' : 'Indicator deleted successfully';
    showToast(successMsg, 'success');
    
    // Trigger real-time update
    window.dispatchEvent(new CustomEvent('indicatorsUpdated', { 
        detail: { action: 'delete', indicatorId: id } 
    }));
}

// ==================== Real-Time Updates ====================
function setupRealTimeUpdates() {
    // Listen for custom events (same page/tab)
    window.addEventListener('indicatorsUpdated', function(e) {
        console.log('📡 Received indicatorsUpdated event:', e.detail);
        
        // Reload indicators from localStorage
        indicators = JSON.parse(localStorage.getItem('indicators')) || [];
        
        // Update all relevant sections
        if (userRole === 'manager') {
            updateDashboard();
            updateCharts();
            
            var userLang = getLang();
            const message = e.detail.action === 'add' ? 
                (userLang === 'ar' ? '🔄 تم إضافة مؤشر جديد' : '🔄 New indicator added') :
                (userLang === 'ar' ? '🔄 تم حذف مؤشر' : '🔄 Indicator deleted');
            
            // Show subtle notification
            console.log(message);
        }
        
        // Update recent submissions for all users
        loadRecentSubmissions();
    });
    
    // Listen for storage events (different tabs/windows)
    window.addEventListener('storage', function(e) {
        if (e.key === 'indicators' && e.newValue !== e.oldValue) {
            console.log('📡 Storage event detected - indicators changed in another tab');
            
            // Reload indicators from localStorage
            indicators = JSON.parse(e.newValue || '[]');
            
            // Update all relevant sections
            if (userRole === 'manager') {
                updateDashboard();
                updateCharts();
            }
            
            loadRecentSubmissions();
            
            var userLang = getLang();
            const message = userLang === 'ar' ? 
                '🔄 تم تحديث البيانات من نافذة أخرى' : 
                '🔄 Data updated from another window';
            showToast(message, 'info', 2000);
        }
    });
    
    console.log('✅ Real-time updates system initialized');
}

// ==================== Manager Actions: Assign & Add ====================

function openAssignModal() {
    const modal = document.getElementById('assign-modal');
    modal.style.display = 'flex';
    
    // Reset form
    document.getElementById('assign-form').reset();
    
    // Populate year dropdown only
    populateAssignDepartments();
    populateAssignYears();
    
    // Setup form
    const form = document.getElementById('assign-form');
    form.reset();
    
    // Hide custom indicator by default
    document.getElementById('assign-custom-indicator-group').style.display = 'none';
    
    // Setup department change listener
    document.getElementById('assign-department').addEventListener('change', function() {
        populateAssignIndicators(this.value);
    });
}

function closeAssignModal() {
    document.getElementById('assign-modal').style.display = 'none';
}

// Toggle custom duration fields
function toggleCustomDuration() {
    const durationType = document.getElementById('assign-duration-type').value;
    const customFields = document.getElementById('custom-duration-fields');
    const startDate = document.getElementById('assign-start-date');
    const endDate = document.getElementById('assign-end-date');
    
    if (durationType === 'custom') {
        customFields.style.display = 'block';
        startDate.required = true;
        endDate.required = true;
    } else {
        customFields.style.display = 'none';
        startDate.required = false;
        endDate.required = false;
        startDate.value = '';
        endDate.value = '';
    }
}

function populateAssignDepartments() {
    const select = document.getElementById('assign-department');
    const departments = getAllDepartments();
    var userLang = getLang();
    
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر القسم --' : '-- Select Department --'}</option>`;
    
    departments.forEach(dept => {
        const translated = getTranslatedDepartment(dept);
        select.innerHTML += `<option value="${dept}">${translated}</option>`;
    });
}

function populateAssignIndicators(department) {
    const select = document.getElementById('assign-indicator');
    const customGroup = document.getElementById('assign-custom-indicator-group');
    var userLang = getLang();
    
    if (!department) {
        select.disabled = true;
        select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر القسم أولاً --' : '-- Select Department First --'}</option>`;
        customGroup.style.display = 'none';
        return;
    }
    
    const indicators = getIndicatorsForDepartment(department);
    select.disabled = false;
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر المؤشر --' : '-- Select Indicator --'}</option>`;
    
    indicators.forEach(ind => {
        const translated = getTranslatedIndicator(ind);
        select.innerHTML += `<option value="${ind}">${translated}</option>`;
    });
    
    // Add "Other" option
    select.innerHTML += `<option value="أخرى">${userLang === 'ar' ? 'أخرى' : 'Other'}</option>`;
    
    // Handle "Other" selection
    select.addEventListener('change', function() {
        if (this.value === 'أخرى') {
            customGroup.style.display = 'block';
            document.getElementById('assign-custom-indicator').required = true;
        } else {
            customGroup.style.display = 'none';
            document.getElementById('assign-custom-indicator').required = false;
        }
    });
}



function populateAssignYears() {
    const select = document.getElementById('assign-indicator-year');
    const currentYear = new Date().getFullYear();
    var userLang = getLang();
    
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر السنة --' : '-- Select Year --'}</option>`;
    
    for (let year = 2020; year <= currentYear + 1; year++) {
        select.innerHTML += `<option value="${year}">${year}</option>`;
    }
}

// Handle assignment form submission
document.addEventListener('DOMContentLoaded', function() {
    const assignForm = document.getElementById('assign-form');
    if (assignForm) {
        assignForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate ministerial user email
            const ministerialUser = document.getElementById('assign-ministerial-user').value;
            const emailPattern = /^[a-zA-Z0-9._%+-]+@moh\.gov\.sa$/i;
            
            if (!emailPattern.test(ministerialUser)) {
                var userLang = getLang();
                const errorMsg = userLang === 'ar' ? 
                    '❌ يجب أن يكون الإيميل الوزاري بصيغة: username@moh.gov.sa' :
                    '❌ Email must be in format: username@moh.gov.sa';
                showToast(errorMsg, 'error', 5000);
                return;
            }
            
            // Get duration info
            const durationType = document.getElementById('assign-duration-type').value;
            let durationInfo = {};
            
            if (durationType === '6months') {
                durationInfo = {
                    type: '6months',
                    label: '6 أشهر',
                    duration: 6
                };
            } else if (durationType === '1year') {
                durationInfo = {
                    type: '1year',
                    label: 'سنة واحدة',
                    duration: 12
                };
            } else if (durationType === 'custom') {
                const startDate = document.getElementById('assign-start-date').value;
                const endDate = document.getElementById('assign-end-date').value;
                
                if (!startDate || !endDate) {
                    const errorMsg = getLang() === 'ar' ? 
                        '❌ يرجى تحديد تاريخ البداية والنهاية' :
                        '❌ Please select start and end dates';
                    showToast(errorMsg, 'error', 5000);
                    return;
                }
                
                durationInfo = {
                    type: 'custom',
                    label: 'فترة مخصصة',
                    startDate: startDate,
                    endDate: endDate
                };
            }
            
            const assignment = {
                id: generateId(),
                type: 'assignment',
                ministerialUser: ministerialUser,
                indicator: document.getElementById('assign-indicator-name').value,
                indicatorDescription: document.getElementById('assign-indicator-description').value,
                duration: durationInfo,
                notes: document.getElementById('assign-notes').value,
                assignedBy: sessionStorage.getItem('userName') || 'المدير',
                assignedAt: new Date().toISOString(),
                status: 'pending'
            };
            
            // Save assignment to localStorage
            let assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
            assignments.push(assignment);
            localStorage.setItem('assignments', JSON.stringify(assignments));
            
            var userLang = getLang();
            const successMsg = userLang === 'ar' ? 
                `✅ تم تكليف ${assignment.ministerialUser} بمؤشر "${assignment.indicator}" بنجاح` :
                `✅ Assignment sent to ${assignment.ministerialUser} for "${assignment.indicator}"`;
            
            showToast(successMsg, 'success', 5000);
            closeAssignModal();
            
            // Trigger update
            window.dispatchEvent(new CustomEvent('assignmentsUpdated'));
        });
    }
});

// Manager Add Indicator Modal
function openManagerAddModal() {
    const modal = document.getElementById('manager-add-modal');
    modal.style.display = 'flex';
    
    // Populate month and year dropdowns
    populateManagerAddMonths();
    populateManagerAddYears();
    
    // Reset form
    const form = document.getElementById('manager-add-form');
    form.reset();
}

function closeManagerAddModal() {
    document.getElementById('manager-add-modal').style.display = 'none';
}

function populateManagerAddDepartments() {
    const select = document.getElementById('manager-department');
    const departments = getAllDepartments();
    var userLang = getLang();
    
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر القسم --' : '-- Select Department --'}</option>`;
    
    departments.forEach(dept => {
        const translated = getTranslatedDepartment(dept);
        select.innerHTML += `<option value="${dept}">${translated}</option>`;
    });
}

function populateManagerAddIndicators(department) {
    const select = document.getElementById('manager-indicator');
    var userLang = getLang();
    
    if (!department) {
        select.disabled = true;
        select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر القسم أولاً --' : '-- Select Department First --'}</option>`;
        return;
    }
    
    const indicators = getIndicatorsForDepartment(department);
    select.disabled = false;
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر المؤشر --' : '-- Select Indicator --'}</option>`;
    
    indicators.forEach(ind => {
        const translated = getTranslatedIndicator(ind);
        select.innerHTML += `<option value="${ind}">${translated}</option>`;
    });
}

function populateManagerAddMonths() {
    const select = document.getElementById('manager-indicator-month');
    var userLang = getLang();
    
    const months = userLang === 'ar' ? 
        ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] :
        ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر الشهر --' : '-- Select Month --'}</option>`;
    
    months.forEach((month, index) => {
        select.innerHTML += `<option value="${index + 1}">${month}</option>`;
    });
}

function populateManagerAddYears() {
    const select = document.getElementById('manager-indicator-year');
    const currentYear = new Date().getFullYear();
    var userLang = getLang();
    
    select.innerHTML = `<option value="">${userLang === 'ar' ? '-- اختر السنة --' : '-- Select Year --'}</option>`;
    
    // Start from 2025 onwards (5 years ahead)
    const startYear = 2025;
    const endYear = currentYear + 5;
    for (let year = endYear; year >= startYear; year--) {
        select.innerHTML += `<option value="${year}">${year}</option>`;
    }
}

// Handle manager add form submission
document.addEventListener('DOMContentLoaded', function() {
    const managerAddForm = document.getElementById('manager-add-form');
    if (managerAddForm) {
        managerAddForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const file = document.getElementById('manager-file').files[0];
            if (!file) {
                var userLang = getLang();
                showToast(userLang === 'ar' ? 'الرجاء اختيار ملف' : 'Please select a file', 'warning');
                return;
            }
            
            // Validate file
            const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
            if (!allowedTypes.includes(file.type)) {
                var userLang = getLang();
                showToast(userLang === 'ar' ? '⚠️ الرجاء اختيار ملف PDF أو Excel فقط' : '⚠️ Please select PDF or Excel file only', 'error');
                return;
            }
            
            if (file.size > 100 * 1024 * 1024) {
                var userLang = getLang();
                showToast(userLang === 'ar' ? '⚠️ حجم الملف يجب أن يكون أقل من 100 ميجابايت' : '⚠️ File size must be less than 100MB', 'error');
                return;
            }
            
            // Read file
            const fileBase64 = await readFileAsBase64(file);
            
            // Create indicator
            const now = new Date();
            const indicator = {
                id: generateId(),
                department: 'إدخال مباشر (مدير)',
                indicator: document.getElementById('manager-indicator-name').value,
                indicatorDescription: document.getElementById('manager-indicator-description').value,
                indicatorMonth: document.getElementById('manager-indicator-month').value,
                indicatorYear: parseInt(document.getElementById('manager-indicator-year').value),
                employeeName: 'المدير',
                sendDate: now.toISOString().split('T')[0],
                sendTime: now.toTimeString().slice(0, 5),
                fileName: file.name,
                fileData: fileBase64,
                notes: document.getElementById('manager-data').value,
                status: 'sent',
                addedBy: 'manager',
                createdAt: now.toISOString()
            };
            
            // Add to indicators
            indicators.push(indicator);
            saveToLocalStorage();
            
            var userLang = getLang();
            const successMsg = userLang === 'ar' ? 
                `✅ تم إضافة مؤشر "${indicator.indicator}" بنجاح (كمدير)` :
                `✅ Indicator "${indicator.indicator}" added successfully (as manager)`;
            
            showToast(successMsg, 'success', 5000);
            closeManagerAddModal();
            
            // Trigger updates
            window.dispatchEvent(new CustomEvent('indicatorsUpdated', { 
                detail: { action: 'add', indicator: indicator } 
            }));
            
            // Update dashboard
            updateDashboard();
            updateCharts();
            loadRecentSubmissions();
        });
    }
});

// ==================== Export Functions ====================
function exportToExcel() {
    let csvContent = '\uFEFF'; // BOM for UTF-8
    csvContent += 'القسم,المؤشر,شهر المؤشر,الحالة,الموظف,تاريخ الإرسال,وقت الإرسال,اسم الملف,الملاحظات\n';
    
    // Export all indicators sorted by creation date
    const sortedIndicators = [...indicators].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
    );
    
    sortedIndicators.forEach(ind => {
        // Format indicator month
        let indicatorMonthText = '-';
        if (ind.indicatorMonth && ind.indicatorYear) {
            const monthNames = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
            const monthIndex = parseInt(ind.indicatorMonth) - 1;
            indicatorMonthText = `${monthNames[monthIndex]} ${ind.indicatorYear}`;
        }
        
        csvContent += `"${ind.department}","${ind.indicator || '-'}","${indicatorMonthText}","تم الإرسال","${ind.employeeName}","${formatDate(ind.sendDate)}","${ind.sendTime}","${ind.fileName}","${ind.notes || '-'}"\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `تقرير_المؤشرات_مستشفى_بلسمر_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}

function exportToPDF() {
    window.print();
}

// ==================== Modal Functions ====================
function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.add('active');
    
    setTimeout(() => {
        modal.classList.remove('active');
    }, 3000);
}

function closeModal() {
    document.getElementById('success-modal').classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ==================== Helper Functions ====================
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function saveToLocalStorage() {
    try {
        // حفظ البيانات
        localStorage.setItem('indicators', JSON.stringify(indicators));
        
        // نسخة احتياطية في حالة الطوارئ
        localStorage.setItem('indicators_backup', JSON.stringify(indicators));
        localStorage.setItem('indicators_last_update', new Date().toISOString());
        
        console.log('✅ تم حفظ البيانات بنجاح:', indicators.length, 'مؤشر');
    } catch (error) {
        console.error('❌ خطأ في حفظ البيانات:', error);
        alert('تحذير: حدث خطأ في حفظ البيانات. يرجى المحاولة مرة أخرى.');
    }
}

function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    var userLang = getLang();
    
    // استخدام التقويم الميلادي
    const day = date.getDate();
    const monthNames = userLang === 'ar' ? 
        ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] :
        ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    
    return userLang === 'ar' ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`;
}

function formatDateTime(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    var userLang = getLang();
    
    // استخدام التقويم الميلادي
    const day = date.getDate();
    const monthNames = userLang === 'ar' ? 
        ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] :
        ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    const dateStr = userLang === 'ar' ? `${day} ${month} ${year}` : `${month} ${day}, ${year}`;
    return `${dateStr} ${hours}:${minutes}`;
}
