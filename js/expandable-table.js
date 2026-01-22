/**
 * نظام الصفوف القابلة للطي في الجدول
 * Expandable Table Rows System
 * 
 * يوفر إمكانية إظهار وإخفاء تفاصيل إضافية لكل صف
 */

// ==================== وظائف الصفوف القابلة للطي ====================

/**
 * تفعيل خاصية الطي/الفتح للصف
 * @param {HTMLElement} row - صف الجدول
 * @param {string} detailsHTML - محتوى التفاصيل بصيغة HTML
 */
function makeRowExpandable(row, detailsHTML) {
    // إضافة class للصف
    row.classList.add('expandable-row');
    
    // إضافة أيقونة الطي/الفتح
    const firstCell = row.querySelector('td:first-child');
    if (firstCell) {
        const icon = document.createElement('span');
        icon.className = 'expand-icon';
        icon.innerHTML = '<i class="fas fa-chevron-down"></i>';
        firstCell.prepend(icon);
    }
    
    // إنشاء صف التفاصيل
    const detailRow = document.createElement('tr');
    detailRow.className = 'detail-row';
    
    // عدد الأعمدة
    const colCount = row.querySelectorAll('td').length;
    
    detailRow.innerHTML = `
        <td colspan="${colCount}">
            <div class="detail-content">
                ${detailsHTML}
            </div>
        </td>
    `;
    
    // إدراج صف التفاصيل بعد الصف الحالي
    row.parentNode.insertBefore(detailRow, row.nextSibling);
    
    // إضافة حدث النقر
    row.addEventListener('click', function(e) {
        // تجاهل النقر على الأزرار
        if (e.target.closest('.action-buttons')) {
            return;
        }
        
        toggleRowDetails(row, detailRow);
    });
}

/**
 * طي/فتح تفاصيل الصف
 * @param {HTMLElement} row - الصف الرئيسي
 * @param {HTMLElement} detailRow - صف التفاصيل
 */
function toggleRowDetails(row, detailRow) {
    const isExpanded = row.classList.contains('expanded');
    
    if (isExpanded) {
        // إخفاء التفاصيل
        row.classList.remove('expanded');
        detailRow.classList.remove('show');
        
        // تحديث الأيقونة
        const icon = row.querySelector('.expand-icon i');
        if (icon) {
            icon.className = 'fas fa-chevron-down';
        }
    } else {
        // إظهار التفاصيل
        row.classList.add('expanded');
        detailRow.classList.add('show');
        
        // تحديث الأيقونة
        const icon = row.querySelector('.expand-icon i');
        if (icon) {
            icon.className = 'fas fa-chevron-up';
        }
        
        // التمرير إلى الصف برفق
        setTimeout(() => {
            detailRow.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }, 100);
    }
}

/**
 * بناء HTML للتفاصيل من بيانات المؤشر
 * @param {Object} indicator - بيانات المؤشر
 * @returns {string} HTML التفاصيل
 */
function buildDetailsHTML(indicator) {
    return `
        <div class="detail-section">
            <span class="detail-label">📋 القسم:</span>
            <div class="detail-value">${indicator.department || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">📊 اسم المؤشر:</span>
            <div class="detail-value">${indicator.indicator || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">📅 شهر المؤشر:</span>
            <div class="detail-value">${indicator.indicatorMonth || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">📆 سنة المؤشر:</span>
            <div class="detail-value">${indicator.indicatorYear || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">👤 اليوزر الوزاري:</span>
            <div class="detail-value">${indicator.ministerialUser || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">📅 تاريخ الإرسال:</span>
            <div class="detail-value">${indicator.sendDate || 'غير محدد'}</div>
        </div>
        
        <div class="detail-section">
            <span class="detail-label">⏰ وقت الإرسال:</span>
            <div class="detail-value">${indicator.sendTime || 'غير محدد'}</div>
        </div>
        
        ${indicator.file ? `
            <div class="detail-section">
                <span class="detail-label">📎 الملف المرفق:</span>
                <div class="detail-value">
                    <a href="${indicator.file}" target="_blank" class="file-link">
                        <i class="fas fa-file-pdf"></i>
                        عرض الملف
                    </a>
                </div>
            </div>
        ` : ''}
        
        ${indicator.notes ? `
            <div class="detail-section">
                <span class="detail-label">📝 الملاحظات:</span>
                <div class="detail-value">${indicator.notes}</div>
            </div>
        ` : ''}
        
        <div class="detail-section">
            <span class="detail-label">✅ الحالة:</span>
            <div class="detail-value">
                <span class="status-badge ${indicator.status === 'مرسل' ? 'status-sent' : 'status-pending'}">
                    <i class="fas ${indicator.status === 'مرسل' ? 'fa-check-circle' : 'fa-clock'}"></i>
                    ${indicator.status || 'قيد الانتظار'}
                </span>
            </div>
        </div>
    `;
}

/**
 * تطبيق الصفوف القابلة للطي على جميع صفوف الجدول
 */
function initializeExpandableTable() {
    // الحصول على جميع المؤشرات من localStorage
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    
    // الحصول على جميع صفوف الجدول (استبعاد صفوف التفاصيل)
    const tableRows = document.querySelectorAll('#indicators-table tbody tr:not(.detail-row)');
    
    // إزالة الصفوف القديمة القابلة للطي أولاً
    document.querySelectorAll('.detail-row').forEach(row => row.remove());
    
    tableRows.forEach((row, index) => {
        // إزالة الأيقونات القديمة
        const oldIcons = row.querySelectorAll('.expand-icon');
        oldIcons.forEach(icon => icon.remove());
        
        // إزالة class القديم
        row.classList.remove('expandable-row', 'expanded');
        
        // التأكد من وجود بيانات للمؤشر
        if (indicators[index]) {
            const detailsHTML = buildDetailsHTML(indicators[index]);
            makeRowExpandable(row, detailsHTML);
        }
    });
    
    console.log('✅ تم تفعيل الصفوف القابلة للطي للجدول - عدد الصفوف:', tableRows.length);
}

/**
 * طي جميع الصفوف
 */
function collapseAllRows() {
    const expandedRows = document.querySelectorAll('.expandable-row.expanded');
    expandedRows.forEach(row => {
        const detailRow = row.nextElementSibling;
        if (detailRow && detailRow.classList.contains('detail-row')) {
            toggleRowDetails(row, detailRow);
        }
    });
}

/**
 * فتح جميع الصفوف
 */
function expandAllRows() {
    const collapsedRows = document.querySelectorAll('.expandable-row:not(.expanded)');
    collapsedRows.forEach(row => {
        const detailRow = row.nextElementSibling;
        if (detailRow && detailRow.classList.contains('detail-row')) {
            toggleRowDetails(row, detailRow);
        }
    });
}

// ==================== التهيئة ====================

// تفعيل عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔄 بدء تحميل نظام الصفوف القابلة للطي...');
    
    // انتظار تحميل الجدول
    const checkTableInterval = setInterval(() => {
        const tableBody = document.querySelector('#indicators-table tbody');
        const rows = tableBody ? tableBody.querySelectorAll('tr:not(.detail-row)') : [];
        
        if (rows.length > 0) {
            clearInterval(checkTableInterval);
            console.log('✅ تم العثور على الجدول، جاري التفعيل...');
            initializeExpandableTable();
        }
    }, 200);
    
    // إيقاف التحقق بعد 10 ثواني
    setTimeout(() => {
        clearInterval(checkTableInterval);
    }, 10000);
});

// إعادة تفعيل عند تحديث الجدول
window.addEventListener('tableUpdated', function() {
    console.log('🔄 تحديث الجدول، إعادة تفعيل النظام...');
    setTimeout(() => {
        initializeExpandableTable();
    }, 300);
});

// إعادة تفعيل عند تحديث المؤشرات
window.addEventListener('indicatorsUpdated', function() {
    console.log('🔄 تحديث المؤشرات، إعادة تفعيل النظام...');
    setTimeout(() => {
        initializeExpandableTable();
    }, 300);
});

// تصدير الدوال للاستخدام الخارجي
window.initializeExpandableTable = initializeExpandableTable;
window.collapseAllRows = collapseAllRows;
window.expandAllRows = expandAllRows;

console.log('✅ Expandable Table Module loaded successfully');
