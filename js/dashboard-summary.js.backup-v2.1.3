/**
 * لوحة التحليل المختصرة والاحترافية
 * Dashboard Summary - Compact & Professional
 * 
 * يعرض ملخص سريع لكل قسم:
 * - عدد المؤشرات المرسلة / الإجمالي
 * - النسبة المئوية
 * - تمثيل مرئي بسيط
 */

// ==================== إنشاء لوحة ملخص احترافية ====================

function createCompactDashboard() {
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    
    if (indicators.length === 0) {
        return `
            <div class="empty-dashboard">
                <div class="empty-icon">📊</div>
                <h3>لا توجد بيانات للتحليل</h3>
                <p>قم بإضافة مؤشرات لعرض التحليل التفصيلي</p>
            </div>
        `;
    }
    
    // تجميع البيانات حسب القسم
    const departmentStats = {};
    
    // حساب إجمالي المؤشرات لكل قسم من departmentsData
    Object.keys(departmentsData).forEach(dept => {
        departmentStats[dept] = {
            total: departmentsData[dept].indicators.length,
            sent: 0,
            indicators: departmentsData[dept].indicators
        };
    });
    
    // حساب المؤشرات المرسلة
    indicators.forEach(indicator => {
        const dept = indicator.department;
        if (departmentStats[dept]) {
            departmentStats[dept].sent++;
        }
    });
    
    // بناء HTML للوحة المختصرة
    let html = `
        <div class="compact-dashboard">
            <div class="departments-summary-grid">
    `;
    
    // ترتيب الأقسام حسب النسبة (الأعلى أولاً)
    const sortedDepts = Object.entries(departmentStats).sort((a, b) => {
        const percentA = (a[1].sent / a[1].total) * 100;
        const percentB = (b[1].sent / b[1].total) * 100;
        return percentB - percentA;
    });
    
    sortedDepts.forEach(([dept, stats]) => {
        const percentage = stats.total > 0 ? ((stats.sent / stats.total) * 100).toFixed(1) : 0;
        const statusClass = getStatusClass(percentage);
        const statusIcon = getStatusIcon(percentage);
        
        const cardId = `dept-card-${dept.replace(/\s+/g, '-')}`;
        html += `
            <div class="dept-summary-card ${statusClass}" id="${cardId}">
                <div class="dept-card-header">
                    <h3 class="dept-name">${dept}</h3>
                    <span class="status-badge ${statusClass}">${statusIcon}</span>
                </div>
                
                <div class="dept-progress">
                    <div class="progress-bar">
                        <div class="progress-fill ${statusClass}" style="width: ${percentage}%"></div>
                    </div>
                    <div class="progress-text">
                        <span class="sent-count">${stats.sent} / ${stats.total}</span>
                        <span class="percentage">${percentage}%</span>
                    </div>
                </div>
                
                <button class="toggle-details-btn" onclick="toggleCardDetails('${cardId}')">
                    <i class="fas fa-chevron-down" id="${cardId}-icon"></i>
                    <span id="${cardId}-text">عرض التفاصيل</span>
                </button>
                
                <div class="dept-details" id="${cardId}-details">
                    <div class="detail-item">
                        <span class="detail-label">✅ مرسل:</span>
                        <span class="detail-value sent">${stats.sent}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">⏳ متبقي:</span>
                        <span class="detail-value pending">${stats.total - stats.sent}</span>
                    </div>
                </div>
                
                <button class="view-details-btn" onclick="showDepartmentDetailsModal('${dept}')">
                    <i class="fas fa-list"></i> عرض قائمة المؤشرات
                </button>
            </div>
        `;
    });
    
    html += `
        </div>
    `;
    
    html += `
    </div>
    `;
    
    return html;
}

// ==================== الدوال المساعدة ====================

function getStatusClass(percentage) {
    if (percentage >= 80) return 'excellent';
    if (percentage >= 60) return 'good';
    if (percentage >= 40) return 'average';
    if (percentage >= 20) return 'poor';
    return 'critical';
}

function getStatusIcon(percentage) {
    if (percentage >= 80) return '🌟';
    if (percentage >= 60) return '✅';
    if (percentage >= 40) return '⚠️';
    if (percentage >= 20) return '⏰';
    return '❌';
}

function generateOverallStats(departmentStats) {
    let totalIndicators = 0;
    let totalSent = 0;
    let completedDepts = 0;
    let inProgressDepts = 0;
    let notStartedDepts = 0;
    
    Object.values(departmentStats).forEach(stats => {
        totalIndicators += stats.total;
        totalSent += stats.sent;
        
        const percentage = (stats.sent / stats.total) * 100;
        if (percentage === 100) completedDepts++;
        else if (percentage > 0) inProgressDepts++;
        else notStartedDepts++;
    });
    
    const overallPercentage = ((totalSent / totalIndicators) * 100).toFixed(1);
    
    return `
        <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-info">
                <h4>إجمالي المؤشرات</h4>
                <p class="stat-value">${totalIndicators}</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
                <h4>المرسل</h4>
                <p class="stat-value sent-color">${totalSent}</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">⏳</div>
            <div class="stat-info">
                <h4>المتبقي</h4>
                <p class="stat-value pending-color">${totalIndicators - totalSent}</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">📈</div>
            <div class="stat-info">
                <h4>نسبة الإنجاز</h4>
                <p class="stat-value percentage-color">${overallPercentage}%</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">🎯</div>
            <div class="stat-info">
                <h4>أقسام مكتملة</h4>
                <p class="stat-value">${completedDepts}</p>
            </div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">🔄</div>
            <div class="stat-info">
                <h4>أقسام قيد العمل</h4>
                <p class="stat-value">${inProgressDepts}</p>
            </div>
        </div>
    `;
}

// ==================== إظهار/إخفاء تفاصيل البطاقة ====================

function toggleCardDetails(cardId) {
    const detailsDiv = document.getElementById(`${cardId}-details`);
    const iconElement = document.getElementById(`${cardId}-icon`);
    const textElement = document.getElementById(`${cardId}-text`);
    
    if (!detailsDiv || !iconElement || !textElement) {
        console.error('Elements not found for card:', cardId);
        return;
    }
    
    // Toggle visibility
    if (detailsDiv.classList.contains('show')) {
        detailsDiv.classList.remove('show');
        iconElement.className = 'fas fa-chevron-down';
        textElement.textContent = 'عرض التفاصيل';
    } else {
        detailsDiv.classList.add('show');
        iconElement.className = 'fas fa-chevron-up';
        textElement.textContent = 'إخفاء التفاصيل';
    }
}

// ==================== عرض تفاصيل القسم في Modal ====================

function showDepartmentDetailsModal(departmentName) {
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    const deptData = departmentsData[departmentName];
    
    if (!deptData) {
        showNotification('القسم غير موجود', 'error');
        return;
    }
    
    const sentIndicators = indicators.filter(ind => ind.department === departmentName);
    const allIndicators = deptData.indicators;
    
    // تحديد المؤشرات المرسلة وغير المرسلة
    const sentNames = sentIndicators.map(ind => ind.indicator);
    const notSentIndicators = allIndicators.filter(ind => !sentNames.includes(ind));
    
    let html = `
        <div class="department-details-modal">
            <div class="modal-header">
                <h2>${departmentName}</h2>
                <button onclick="closeDepartmentDetails()" class="close-btn">×</button>
            </div>
            
            <div class="modal-body">
                <div class="detail-section">
                    <h3>✅ المؤشرات المرسلة (${sentIndicators.length})</h3>
                    <ul class="indicators-list sent-list">
                        ${sentIndicators.length > 0 
                            ? sentIndicators.map(ind => `
                                <li>
                                    <span class="indicator-name">${ind.indicator}</span>
                                    <span class="indicator-date">${ind.sendDate || 'غير محدد'}</span>
                                </li>
                            `).join('')
                            : '<li class="empty-message">لا توجد مؤشرات مرسلة</li>'
                        }
                    </ul>
                </div>
                
                <div class="detail-section">
                    <h3>⏳ المؤشرات المتبقية (${notSentIndicators.length})</h3>
                    <ul class="indicators-list pending-list">
                        ${notSentIndicators.length > 0
                            ? notSentIndicators.map(ind => `<li>${ind}</li>`).join('')
                            : '<li class="success-message">🎉 تم إرسال جميع المؤشرات!</li>'
                        }
                    </ul>
                </div>
            </div>
        </div>
        <div class="modal-overlay" onclick="closeDepartmentDetails()"></div>
    `;
    
    // إضافة Modal إلى الصفحة
    const modalContainer = document.createElement('div');
    modalContainer.id = 'departmentDetailsModal';
    modalContainer.innerHTML = html;
    document.body.appendChild(modalContainer);
}

function closeDepartmentDetails() {
    const modal = document.getElementById('departmentDetailsModal');
    if (modal) {
        modal.remove();
    }
}

// ==================== تحديث لوحة المراقبة ====================

function updateManagerDashboard() {
    const dashboardContainer = document.querySelector('.manager-dashboard-content');
    
    if (!dashboardContainer) {
        console.warn('Dashboard container not found');
        return;
    }
    
    // إنشاء اللوحة المختصرة
    const compactDashboard = createCompactDashboard();
    
    dashboardContainer.innerHTML = compactDashboard;
    
    console.log('✅ تم تحديث لوحة المراقبة بنجاح');
}

// ==================== التهيئة ====================

// تحديث اللوحة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من دور المستخدم
    const userRole = sessionStorage.getItem('userRole');
    
    if (userRole === 'manager') {
        console.log('🎯 تحميل لوحة المدير...');
        
        // تحديث اللوحة بعد ثانية لضمان تحميل كل شيء
        setTimeout(() => {
            updateManagerDashboard();
        }, 1000);
    }
});

// الاستماع لأحداث تحديث المؤشرات
window.addEventListener('indicatorsUpdated', function() {
    const userRole = sessionStorage.getItem('userRole');
    if (userRole === 'manager') {
        console.log('🔄 تحديث لوحة المراقبة بعد تعديل المؤشرات...');
        updateManagerDashboard();
    }
});

// تصدير الدوال
window.updateManagerDashboard = updateManagerDashboard;
window.showDepartmentDetailsModal = showDepartmentDetailsModal;
window.closeDepartmentDetails = closeDepartmentDetails;
window.toggleCardDetails = toggleCardDetails;

console.log('✅ Dashboard Summary Module loaded successfully');
