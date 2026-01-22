/* ====================================
   Premium Professional Charts JavaScript
   Created: 2025-11-30
   Features: Advanced Visualizations & Interactions
   ==================================== */

console.log('✅ premium-charts.js loaded successfully');

// Global chart instances
let departmentChartInstance = null;
let currentChartType = 'bar';
let currentChartData = null;

// Professional calm color palette - Government/Medical theme (Softer tones)
const PREMIUM_COLORS = [
    { start: '#2563eb', end: '#1e40af', solid: '#2563eb' }, // Professional Blue (Darker)
    { start: '#059669', end: '#047857', solid: '#059669' }, // Medical Green (Darker)
    { start: '#7c3aed', end: '#6d28d9', solid: '#7c3aed' }, // Calm Purple (Darker)
    { start: '#0891b2', end: '#0e7490', solid: '#0891b2' }, // Teal (Darker)
    { start: '#4f46e5', end: '#4338ca', solid: '#4f46e5' }, // Indigo (Darker)
    { start: '#0d9488', end: '#0f766e', solid: '#0d9488' }, // Cyan (Darker)
    { start: '#0284c7', end: '#0369a1', solid: '#0284c7' }, // Sky (Darker)
    { start: '#16a34a', end: '#15803d', solid: '#16a34a' }, // Green (Darker)
    { start: '#9333ea', end: '#7e22ce', solid: '#9333ea' }, // Purple (Darker)
    { start: '#14b8a6', end: '#0d9488', solid: '#14b8a6' }, // Turquoise (Darker)
    { start: '#22c55e', end: '#16a34a', solid: '#22c55e' }, // Light Green (Darker)
    { start: '#3b82f6', end: '#2563eb', solid: '#3b82f6' }  // Light Blue (Darker)
];

// Initialize all charts
function initializePremiumCharts() {
    console.log('🔄 initializePremiumCharts - Starting...');
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    console.log('📊 Found indicators:', indicators.length);
    
    if (indicators.length === 0) {
        console.warn('⚠️ No indicators found in localStorage');
        // Show empty state
        showEmptyChartsState();
        return;
    }
    
    currentChartData = prepareChartData(indicators);
    console.log('📈 Chart data prepared:', currentChartData);
    
    // Render main chart
    renderPremiumDepartmentChart(currentChartData);
    console.log('✅ Main chart rendered');
    
    // Update insights
    updateChartInsights(currentChartData);
    console.log('✅ Insights updated');
    
    // Create custom legend
    createCustomLegend(currentChartData);
    console.log('✅ Custom legend created');
    
    console.log('🎉 initializePremiumCharts - Completed successfully');
}

// Show empty charts state
function showEmptyChartsState() {
    const ctx = document.getElementById('departmentChart');
    if (ctx) {
        // Clear canvas
        const context = ctx.getContext('2d');
        context.clearRect(0, 0, ctx.width, ctx.height);
        
        // Draw empty state message
        context.font = '16px Cairo, Arial';
        context.fillStyle = '#6b7280';
        context.textAlign = 'center';
        context.fillText('لا توجد بيانات لعرضها - الرجاء إضافة مؤشرات', ctx.width / 2, ctx.height / 2);
    }
    
    // Clear insights
    const insights = document.querySelectorAll('.insight-value');
    insights.forEach(insight => {
        insight.textContent = '-';
    });
    
    // Clear legend
    const legendContainer = document.getElementById('custom-legend');
    if (legendContainer) {
        legendContainer.innerHTML = '<p style="color: #6b7280; text-align: center;">لا توجد بيانات</p>';
    }
}

// Prepare chart data from indicators
function prepareChartData(indicators) {
    console.log('🔧 prepareChartData - Processing', indicators.length, 'indicators');
    
    // Count indicators per department
    const departmentCounts = {};
    indicators.forEach(indicator => {
        const dept = indicator.department;
        if (dept) {
            departmentCounts[dept] = (departmentCounts[dept] || 0) + 1;
        }
    });
    
    console.log('📊 Department counts:', departmentCounts);
    
    // Sort by count (highest first)
    const sortedDepts = Object.entries(departmentCounts)
        .sort((a, b) => b[1] - a[1]);
    
    console.log('🔢 Sorted departments:', sortedDepts);
    
    // Use the global getTranslatedDepartment function
    const labels = sortedDepts.map(([dept]) => {
        const translated = typeof getTranslatedDepartment === 'function' 
            ? getTranslatedDepartment(dept) 
            : dept;
        console.log(`🌐 ${dept} -> ${translated}`);
        return translated;
    });
    const data = sortedDepts.map(([, count]) => count);
    const colors = PREMIUM_COLORS.slice(0, labels.length);
    
    const result = { labels, data, colors, raw: sortedDepts };
    console.log('✅ Chart data prepared:', result);
    
    return result;
}

// Render Premium Department Chart
function renderPremiumDepartmentChart(chartData) {
    const ctx = document.getElementById('departmentChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (departmentChartInstance) {
        departmentChartInstance.destroy();
    }
    
    // Create gradient backgrounds
    const gradients = chartData.colors.map(color => {
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, color.start);
        gradient.addColorStop(1, color.end);
        return gradient;
    });
    
    const config = getChartConfig(currentChartType, chartData, gradients);
    
    departmentChartInstance = new Chart(ctx, config);
}

// Get chart configuration based on type
function getChartConfig(type, chartData, gradients) {
    const baseConfig = {
        data: {
            labels: chartData.labels,
            datasets: [{
                label: 'عدد المؤشرات',
                data: chartData.data,
                backgroundColor: gradients,
                borderColor: chartData.colors.map(c => c.solid),
                borderWidth: 2,
                borderRadius: type === 'bar' ? 12 : 0,
                barThickness: type === 'bar' ? 'flex' : undefined,
                maxBarThickness: 50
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
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: '#2563eb',
                    borderWidth: 2,
                    padding: 16,
                    cornerRadius: 12,
                    titleFont: {
                        size: 15,
                        weight: 'bold',
                        family: 'Cairo'
                    },
                    bodyFont: {
                        size: 14,
                        family: 'Cairo'
                    },
                    displayColors: true,
                    boxWidth: 12,
                    boxHeight: 12,
                    boxPadding: 8,
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed.y || context.parsed || 0;
                            const total = chartData.data.reduce((a, b) => a + b, 0);
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                            return ` ${value} مؤشر (${percentage}%)`;
                        },
                        afterLabel: function(context) {
                            const value = context.parsed.y || context.parsed || 0;
                            if (value > 10) return '🏆 أداء ممتاز';
                            if (value > 5) return '✨ أداء جيد';
                            return '📊 يحتاج تحسين';
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart',
                delay: (context) => {
                    return context.dataIndex * 100;
                }
            }
        }
    };
    
    // Adjust config based on chart type
    if (type === 'bar') {
        baseConfig.type = 'bar';
        baseConfig.options.indexAxis = 'x';
        baseConfig.options.scales = {
            y: {
                beginAtZero: true,
                ticks: {
                    font: { size: 13, family: 'Cairo', weight: '600' },
                    color: '#64748b',
                    padding: 8
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                }
            },
            x: {
                ticks: {
                    font: { size: 12, family: 'Cairo', weight: '600' },
                    color: '#475569',
                    padding: 8
                },
                grid: {
                    display: false
                }
            }
        };
    } else if (type === 'horizontal') {
        baseConfig.type = 'bar';
        baseConfig.options.indexAxis = 'y';
        baseConfig.data.datasets[0].borderRadius = 8;
        baseConfig.options.scales = {
            x: {
                beginAtZero: true,
                ticks: {
                    font: { size: 13, family: 'Cairo', weight: '600' },
                    color: '#64748b'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            y: {
                ticks: {
                    font: { size: 12, family: 'Cairo', weight: '600' },
                    color: '#475569'
                },
                grid: {
                    display: false
                }
            }
        };
    } else if (type === 'doughnut') {
        baseConfig.type = 'doughnut';
        baseConfig.data.datasets[0].borderWidth = 4;
        baseConfig.data.datasets[0].borderColor = '#fff';
        baseConfig.data.datasets[0].hoverBorderWidth = 6;
        baseConfig.options.cutout = '60%';
        baseConfig.options.plugins.tooltip.callbacks.label = function(context) {
            const value = context.parsed;
            const total = chartData.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return ` ${context.label}: ${value} (${percentage}%)`;
        };
    } else if (type === 'radar') {
        baseConfig.type = 'radar';
        baseConfig.data.datasets[0].backgroundColor = 'rgba(37, 99, 235, 0.2)';
        baseConfig.data.datasets[0].borderColor = '#2563eb';
        baseConfig.data.datasets[0].borderWidth = 3;
        baseConfig.data.datasets[0].pointBackgroundColor = chartData.colors.map(c => c.solid);
        baseConfig.data.datasets[0].pointBorderColor = '#fff';
        baseConfig.data.datasets[0].pointBorderWidth = 2;
        baseConfig.data.datasets[0].pointRadius = 6;
        baseConfig.data.datasets[0].pointHoverRadius = 8;
        baseConfig.options.scales = {
            r: {
                beginAtZero: true,
                ticks: {
                    font: { size: 11, family: 'Cairo' },
                    color: '#64748b',
                    backdropColor: 'transparent'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                pointLabels: {
                    font: { size: 12, family: 'Cairo', weight: '600' },
                    color: '#475569'
                }
            }
        };
    }
    
    return baseConfig;
}

// Switch chart view type
function setChartView(type) {
    currentChartType = type;
    
    // Update active button
    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.view-toggle-btn[data-view="${type}"]`).classList.add('active');
    
    // Re-render chart
    renderPremiumDepartmentChart(currentChartData);
}

// Toggle between different chart types
function toggleChartType() {
    const types = ['bar', 'horizontal', 'doughnut', 'radar'];
    const currentIndex = types.indexOf(currentChartType);
    const nextIndex = (currentIndex + 1) % types.length;
    setChartView(types[nextIndex]);
}

// Download chart as image
function downloadChart() {
    if (departmentChartInstance) {
        const link = document.createElement('a');
        link.download = 'department-chart.png';
        link.href = departmentChartInstance.toBase64Image();
        link.click();
    }
}

// Create custom legend
function createCustomLegend(chartData) {
    const legendContainer = document.getElementById('chart-legend-premium');
    if (!legendContainer) return;
    
    legendContainer.innerHTML = '';
    
    chartData.labels.forEach((label, index) => {
        const item = document.createElement('div');
        item.className = 'legend-item';
        item.innerHTML = `
            <div class="legend-color" style="background: linear-gradient(135deg, ${chartData.colors[index].start}, ${chartData.colors[index].end})"></div>
            <span class="legend-label">${label}</span>
            <span class="legend-value">${chartData.data[index]}</span>
        `;
        legendContainer.appendChild(item);
    });
}

// Update chart insights
function updateChartInsights(chartData) {
    if (chartData.data.length === 0) return;
    
    const total = chartData.data.reduce((a, b) => a + b, 0);
    const avg = (total / chartData.data.length).toFixed(1);
    const topDept = chartData.labels[0];
    
    // Calculate growth rate (mock for now - would need historical data)
    const growthRate = '+15.5%';
    
    document.getElementById('top-department').textContent = topDept || '-';
    document.getElementById('avg-indicators').textContent = avg || '-';
    document.getElementById('growth-rate').textContent = growthRate;
}



// Refresh dashboard
function refreshDashboard() {
    const btn = event.target.closest('.chart-btn');
    const icon = btn.querySelector('i');
    
    icon.style.animation = 'spin 1s linear';
    
    setTimeout(() => {
        initializePremiumCharts();
        icon.style.animation = '';
    }, 1000);
}

// Render departments details
function renderDepartmentsDetails() {
    console.log('🏥 renderDepartmentsDetails - Starting...');
    
    const container = document.getElementById('departments-grid');
    if (!container) {
        console.error('❌ departments-grid container not found');
        return;
    }
    console.log('✅ Container found:', container);
    
    const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
    console.log('📊 Loaded indicators:', indicators.length);
    
    // Get departments - use global function if available
    let departments = [];
    if (typeof getAllDepartments === 'function') {
        departments = getAllDepartments();
        console.log('✅ Using getAllDepartments() - Found:', departments.length);
    } else {
        // Fallback: get unique departments from indicators
        departments = [...new Set(indicators.map(ind => ind.department))];
        console.log('⚠️ Fallback - extracted departments from indicators:', departments.length);
    }
    
    console.log('📋 Departments list:', departments);
    console.log('📈 Total indicators:', indicators.length);
    
    if (departments.length === 0) {
        container.innerHTML = `
            <div class="departments-empty" style="grid-column: 1 / -1;">
                <i class="fas fa-folder-open"></i>
                <p>لا توجد أقسام محددة في النظام</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    
    departments.forEach(dept => {
        const deptIndicators = indicators.filter(ind => ind.department === dept);
        const total = 87; // Total possible indicators per department
        const completed = deptIndicators.length;
        const pending = total - completed;
        const percentage = Math.round((completed / total) * 100);
        
        // Get latest period
        let latestPeriod = '-';
        if (deptIndicators.length > 0) {
            const sorted = deptIndicators.sort((a, b) => {
                return new Date(b.sendDate) - new Date(a.sendDate);
            });
            const latest = sorted[0];
            latestPeriod = `${getTranslatedMonth(latest.indicatorMonth)} ${latest.indicatorYear}`;
        }
        
        // Determine progress class
        let progressClass = 'low';
        if (percentage >= 80) progressClass = 'high';
        else if (percentage >= 50) progressClass = 'medium';
        
        // Get translated name
        const translatedName = typeof getTranslatedDepartment === 'function' 
            ? getTranslatedDepartment(dept) 
            : dept;
        
        const card = document.createElement('div');
        card.className = 'department-card';
        card.innerHTML = `
            <div class="department-header">
                <div class="department-icon">
                    <i class="fas fa-hospital"></i>
                </div>
                <div class="department-info">
                    <h4>${translatedName}</h4>
                    <span class="department-code">${dept}</span>
                </div>
            </div>
            <div class="department-stats">
                <div class="stat-item">
                    <span class="stat-label">المؤشرات المنجزة</span>
                    <span class="stat-value completed">${completed}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">المؤشرات المتبقية</span>
                    <span class="stat-value pending">${pending}</span>
                </div>
            </div>
            <div class="department-progress">
                <div class="progress-header">
                    <span class="progress-label">نسبة الإنجاز</span>
                    <span class="progress-percentage">${percentage}%</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill ${progressClass}" style="width: ${percentage}%"></div>
                </div>
            </div>
            <div class="period-info">
                <div class="period-label">
                    <i class="fas fa-calendar-alt"></i>
                    <span>آخر فترة</span>
                </div>
                <span class="period-value">${latestPeriod}</span>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Get translated month name
function getTranslatedMonth(month) {
    const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                     'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Try to get language
    let userLang = 'ar';
    if (typeof getCurrentLanguage === 'function') {
        userLang = getCurrentLanguage();
    } else if (typeof getLang === 'function') {
        userLang = getLang();
    }
    
    const monthNum = parseInt(month) - 1;
    if (monthNum >= 0 && monthNum < 12) {
        return userLang === 'ar' ? monthsAr[monthNum] : monthsEn[monthNum];
    }
    return month;
}

// Initialize on page load - with delay to ensure DOM is ready
function initializeAllCharts() {
    console.log('🎨 initializeAllCharts called');
    
    // Check if user is manager
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'manager') {
        console.log('ℹ️ Not a manager - skipping charts initialization');
        return;
    }
    
    console.log('✅ Manager logged in - initializing charts...');
    
    setTimeout(() => {
        const canvas = document.getElementById('departmentChart');
        const grid = document.getElementById('departments-grid');
        const indicators = JSON.parse(localStorage.getItem('indicators')) || [];
        
        console.log('📊 Canvas found:', !!canvas);
        console.log('📋 Grid found:', !!grid);
        console.log('📈 Indicators count:', indicators.length);
        
        if (canvas) {
            console.log('🎨 Initializing premium charts...');
            initializePremiumCharts();
        } else {
            console.warn('⚠️ departmentChart canvas not found');
        }
        
        if (grid) {
            console.log('🏥 Rendering departments details...');
            renderDepartmentsDetails();
        } else {
            console.warn('⚠️ departments-grid not found');
        }
    }, 200); // Increased delay to ensure DOM is fully ready
}

// Make it globally accessible
window.initializeAllCharts = initializeAllCharts;
window.initializePremiumCharts = initializePremiumCharts;
window.renderDepartmentsDetails = renderDepartmentsDetails;

// Auto-initialize only for managers
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAllCharts);
} else {
    // Check if we should initialize immediately
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.role === 'manager') {
        initializeAllCharts();
    }
}
