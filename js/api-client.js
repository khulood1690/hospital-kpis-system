/**
 * API Client - نظام هجين للحفظ على السيرفر أو localStorage
 * Balsamer Hospital Indicators System
 * 
 * هذا الملف يوفر نظام ذكي:
 * - إذا كان السيرفر متوفر → يحفظ على السيرفر
 * - إذا كان السيرفر غير متوفر → يحفظ على localStorage
 * - تلقائي بالكامل - لا يحتاج تدخل يدوي
 * 
 * تاريخ الإنشاء: 1 ديسمبر 2025
 * الإصدار: 1.0
 */

// ====================================================================
// إعدادات API
// ====================================================================

const API_CONFIG = {
    // عنوان API (غيّره حسب موقع السيرفر)
    baseURL: 'http://localhost/balsamer/api',
    
    // المهلة الزمنية للطلبات (بالثواني)
    timeout: 10000,
    
    // وضع التشغيل: 'auto' | 'server' | 'local'
    // auto: تلقائي (يجرب السيرفر أولاً، ثم localStorage)
    // server: السيرفر فقط
    // local: localStorage فقط
    mode: 'auto',
    
    // تفعيل سجل النشاط (console.log)
    debug: true
};

// حالة الاتصال بالسيرفر
let serverAvailable = null; // null = لم يتم الفحص بعد

// ====================================================================
// دوال مساعدة
// ====================================================================

/**
 * طباعة رسالة في الكونسول (إذا كان debug مفعل)
 */
function debugLog(message, data = null) {
    if (API_CONFIG.debug) {
        console.log(`[API Client] ${message}`, data || '');
    }
}

/**
 * طباعة خطأ في الكونسول
 */
function debugError(message, error = null) {
    console.error(`[API Client] ❌ ${message}`, error || '');
}

/**
 * فحص توفر السيرفر
 */
async function checkServerAvailability() {
    // إذا كان الوضع local فقط، لا حاجة للفحص
    if (API_CONFIG.mode === 'local') {
        serverAvailable = false;
        debugLog('الوضع: localStorage فقط');
        return false;
    }
    
    // إذا كان الوضع server فقط، افترض أنه متوفر
    if (API_CONFIG.mode === 'server') {
        serverAvailable = true;
        debugLog('الوضع: Server فقط');
        return true;
    }
    
    // الوضع التلقائي: فحص السيرفر
    try {
        debugLog('فحص توفر السيرفر...');
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 ثواني فقط
        
        const response = await fetch(`${API_CONFIG.baseURL}/departments.php`, {
            method: 'GET',
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        clearTimeout(timeoutId);
        
        if (response.ok) {
            serverAvailable = true;
            debugLog('✅ السيرفر متوفر!');
            return true;
        } else {
            throw new Error(`Server responded with status: ${response.status}`);
        }
        
    } catch (error) {
        serverAvailable = false;
        debugLog('⚠️ السيرفر غير متوفر - سيتم استخدام localStorage');
        return false;
    }
}

/**
 * إرسال طلب إلى API
 */
async function apiRequest(endpoint, options = {}) {
    const url = `${API_CONFIG.baseURL}/${endpoint}`;
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json'
        },
        timeout: API_CONFIG.timeout
    };
    
    // دمج الخيارات
    const finalOptions = { ...defaultOptions, ...options };
    
    // إضافة Token إذا كان موجوداً
    const token = localStorage.getItem('serverToken');
    if (token) {
        finalOptions.headers['Authorization'] = `Bearer ${token}`;
    }
    
    try {
        debugLog(`📤 طلب ${finalOptions.method || 'GET'} إلى: ${endpoint}`);
        
        const response = await fetch(url, finalOptions);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || `HTTP Error: ${response.status}`);
        }
        
        debugLog(`📥 استجابة ناجحة من: ${endpoint}`, data);
        return data;
        
    } catch (error) {
        debugError(`فشل الطلب إلى ${endpoint}`, error);
        throw error;
    }
}

// ====================================================================
// API: تسجيل الدخول
// ====================================================================

/**
 * تسجيل الدخول
 */
async function loginAPI(username, password) {
    // فحص السيرفر أولاً
    const isServerAvailable = await checkServerAvailability();
    
    if (isServerAvailable) {
        try {
            const data = await apiRequest('login.php', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            
            if (data.success) {
                // حفظ Token والمستخدم
                localStorage.setItem('serverToken', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                localStorage.setItem('dataSource', 'server');
                
                debugLog('✅ تسجيل دخول ناجح عبر السيرفر', data.user);
                return { success: true, user: data.user, source: 'server' };
            }
            
        } catch (error) {
            debugError('فشل تسجيل الدخول عبر السيرفر - التحويل إلى localStorage', error);
        }
    }
    
    // Fallback: استخدام localStorage
    return loginLocalStorage(username, password);
}

/**
 * تسجيل الدخول عبر localStorage (احتياطي)
 */
function loginLocalStorage(username, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        const userWithoutPassword = { ...user };
        delete userWithoutPassword.password;
        
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        localStorage.setItem('dataSource', 'local');
        
        debugLog('✅ تسجيل دخول ناجح عبر localStorage', userWithoutPassword);
        return { success: true, user: userWithoutPassword, source: 'local' };
    }
    
    return { success: false, error: 'اسم المستخدم أو كلمة المرور غير صحيحة' };
}

/**
 * تسجيل الخروج
 */
function logoutAPI() {
    localStorage.removeItem('serverToken');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('dataSource');
    debugLog('✅ تم تسجيل الخروج');
}

// ====================================================================
// API: المؤشرات (Indicators)
// ====================================================================

/**
 * جلب جميع المؤشرات
 */
async function getIndicatorsAPI(filters = {}) {
    const isServerAvailable = await checkServerAvailability();
    
    if (isServerAvailable) {
        try {
            // بناء query string
            const params = new URLSearchParams(filters).toString();
            const endpoint = params ? `indicators.php?${params}` : 'indicators.php';
            
            const data = await apiRequest(endpoint, { method: 'GET' });
            
            if (data.success) {
                debugLog('✅ تم جلب المؤشرات من السيرفر', data.data.length);
                return { success: true, data: data.data, source: 'server' };
            }
            
        } catch (error) {
            debugError('فشل جلب المؤشرات من السيرفر - التحويل إلى localStorage', error);
        }
    }
    
    // Fallback: localStorage
    return getIndicatorsLocalStorage(filters);
}

/**
 * جلب المؤشرات من localStorage
 */
function getIndicatorsLocalStorage(filters = {}) {
    let indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    
    // تطبيق الفلاتر
    if (filters.department) {
        indicators = indicators.filter(i => i.department === filters.department);
    }
    if (filters.month) {
        indicators = indicators.filter(i => i.indicatorMonth === filters.month);
    }
    if (filters.year) {
        indicators = indicators.filter(i => i.indicatorYear === filters.year);
    }
    
    debugLog('✅ تم جلب المؤشرات من localStorage', indicators.length);
    return { success: true, data: indicators, source: 'local' };
}

/**
 * إضافة مؤشر جديد
 */
async function addIndicatorAPI(indicatorData) {
    const isServerAvailable = await checkServerAvailability();
    
    if (isServerAvailable) {
        try {
            // تحويل البيانات إلى FormData (لدعم رفع الملفات)
            const formData = new FormData();
            for (const key in indicatorData) {
                formData.append(key, indicatorData[key]);
            }
            
            const data = await apiRequest('indicators.php', {
                method: 'POST',
                headers: {}, // حذف Content-Type لأن FormData يضيفه تلقائياً
                body: formData
            });
            
            if (data.success) {
                debugLog('✅ تمت إضافة المؤشر عبر السيرفر', data.data);
                
                // تحديث cache المحلي أيضاً
                const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
                indicators.push(data.data);
                localStorage.setItem('indicators', JSON.stringify(indicators));
                
                return { success: true, data: data.data, source: 'server' };
            }
            
        } catch (error) {
            debugError('فشل إضافة المؤشر عبر السيرفر - التحويل إلى localStorage', error);
        }
    }
    
    // Fallback: localStorage
    return addIndicatorLocalStorage(indicatorData);
}

/**
 * إضافة مؤشر إلى localStorage
 */
function addIndicatorLocalStorage(indicatorData) {
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    
    const newIndicator = {
        id: Date.now().toString(),
        ...indicatorData,
        timestamp: new Date().toISOString(),
        status: 'مرسل'
    };
    
    indicators.push(newIndicator);
    localStorage.setItem('indicators', JSON.stringify(indicators));
    
    debugLog('✅ تمت إضافة المؤشر إلى localStorage', newIndicator);
    
    // إطلاق حدث للإشعار بالتحديث
    window.dispatchEvent(new Event('indicatorsUpdated'));
    
    return { success: true, data: newIndicator, source: 'local' };
}

/**
 * حذف مؤشر
 */
async function deleteIndicatorAPI(indicatorId) {
    const isServerAvailable = await checkServerAvailability();
    
    if (isServerAvailable) {
        try {
            const data = await apiRequest(`indicators.php?id=${indicatorId}`, {
                method: 'DELETE'
            });
            
            if (data.success) {
                debugLog('✅ تم حذف المؤشر من السيرفر', indicatorId);
                
                // حذف من cache المحلي أيضاً
                let indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
                indicators = indicators.filter(i => i.id != indicatorId);
                localStorage.setItem('indicators', JSON.stringify(indicators));
                
                return { success: true, source: 'server' };
            }
            
        } catch (error) {
            debugError('فشل حذف المؤشر من السيرفر - التحويل إلى localStorage', error);
        }
    }
    
    // Fallback: localStorage
    return deleteIndicatorLocalStorage(indicatorId);
}

/**
 * حذف مؤشر من localStorage
 */
function deleteIndicatorLocalStorage(indicatorId) {
    let indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    const initialLength = indicators.length;
    
    indicators = indicators.filter(i => i.id !== indicatorId);
    localStorage.setItem('indicators', JSON.stringify(indicators));
    
    const deleted = initialLength > indicators.length;
    
    if (deleted) {
        debugLog('✅ تم حذف المؤشر من localStorage', indicatorId);
        window.dispatchEvent(new Event('indicatorsUpdated'));
        return { success: true, source: 'local' };
    }
    
    return { success: false, error: 'المؤشر غير موجود' };
}

// ====================================================================
// API: الأقسام (Departments)
// ====================================================================

/**
 * جلب جميع الأقسام
 */
async function getDepartmentsAPI() {
    const isServerAvailable = await checkServerAvailability();
    
    if (isServerAvailable) {
        try {
            const data = await apiRequest('departments.php', { method: 'GET' });
            
            if (data.success) {
                debugLog('✅ تم جلب الأقسام من السيرفر', data.data.length);
                
                // حفظ في cache المحلي
                localStorage.setItem('departments_cache', JSON.stringify(data.data));
                
                return { success: true, data: data.data, source: 'server' };
            }
            
        } catch (error) {
            debugError('فشل جلب الأقسام من السيرفر - التحويل إلى localStorage', error);
        }
    }
    
    // Fallback: localStorage أو البيانات الافتراضية
    return getDepartmentsLocalStorage();
}

/**
 * جلب الأقسام من localStorage
 */
function getDepartmentsLocalStorage() {
    // محاولة جلب من cache
    const cachedDepartments = localStorage.getItem('departments_cache');
    if (cachedDepartments) {
        const departments = JSON.parse(cachedDepartments);
        debugLog('✅ تم جلب الأقسام من cache المحلي', departments.length);
        return { success: true, data: departments, source: 'local-cache' };
    }
    
    // استخدام البيانات الافتراضية من departments.js
    if (typeof getAllDepartments === 'function') {
        const departments = getAllDepartments();
        debugLog('✅ تم جلب الأقسام من البيانات الافتراضية', departments.length);
        return { success: true, data: departments, source: 'local-default' };
    }
    
    return { success: false, error: 'لا توجد أقسام متاحة' };
}

// ====================================================================
// دوال مساعدة للتوافق مع الكود الحالي
// ====================================================================

/**
 * الحصول على مصدر البيانات الحالي
 */
function getDataSource() {
    return localStorage.getItem('dataSource') || 'unknown';
}

/**
 * التحقق من أن البيانات من السيرفر
 */
function isUsingServer() {
    return getDataSource() === 'server';
}

/**
 * إجبار إعادة فحص السيرفر
 */
async function recheckServer() {
    serverAvailable = null;
    return await checkServerAvailability();
}

// ====================================================================
// تصدير الدوال
// ====================================================================

// جعل الدوال متاحة عالمياً
window.APIClient = {
    // الإعدادات
    config: API_CONFIG,
    
    // معلومات الحالة
    getDataSource,
    isUsingServer,
    checkServerAvailability,
    recheckServer,
    
    // تسجيل الدخول والخروج
    login: loginAPI,
    logout: logoutAPI,
    
    // المؤشرات
    getIndicators: getIndicatorsAPI,
    addIndicator: addIndicatorAPI,
    deleteIndicator: deleteIndicatorAPI,
    
    // الأقسام
    getDepartments: getDepartmentsAPI
};

// فحص السيرفر عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', async () => {
    debugLog('🚀 API Client جاهز');
    
    // فحص السيرفر في الخلفية
    const isAvailable = await checkServerAvailability();
    
    // إظهار رسالة للمستخدم
    const source = isAvailable ? 'السيرفر' : 'التخزين المحلي (localStorage)';
    debugLog(`📍 مصدر البيانات: ${source}`);
    
    // يمكن إضافة إشعار مرئي هنا
    // showNotification(`متصل بـ ${source}`, 'info');
});

console.log('✅ API Client loaded successfully');
