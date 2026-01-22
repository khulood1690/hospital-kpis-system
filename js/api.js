/**
 * نظام الاتصال بالـ API
 * Balsamer Hospital - API Helper
 * 
 * النظام الهجين (Hybrid System):
 * - يعمل مع API السيرفر (إذا متوفر)
 * - يعمل مع localStorage (إذا السيرفر غير متوفر)
 * - التبديل تلقائي بدون تدخل المستخدم
 * 
 * @version 1.0.0
 * @date 2025-11-30
 */

// ====================================
// إعدادات API
// ====================================

const API_CONFIG = {
    // عنوان API (غيّره حسب إعداداتك)
    baseURL: 'http://localhost/balsamer/api',
    
    // تفعيل وضع التطوير (لعرض المزيد من الرسائل)
    debug: true,
    
    // مهلة الانتظار (بالمللي ثانية)
    timeout: 10000,
    
    // استخدام السيرفر إذا كان متاحاً
    useServer: true
};

// ====================================
// حالة النظام
// ====================================

let systemState = {
    serverAvailable: false,
    lastCheck: null,
    mode: 'localStorage' // 'server' أو 'localStorage'
};

// ====================================
// دوال مساعدة
// ====================================

/**
 * طباعة رسالة تصحيح
 */
function debugLog(message, type = 'info') {
    if (!API_CONFIG.debug) return;
    
    const styles = {
        info: 'color: #3498db',
        success: 'color: #27ae60',
        warning: 'color: #f39c12',
        error: 'color: #e74c3c'
    };
    
    console.log(`%c[API] ${message}`, styles[type] || styles.info);
}

/**
 * التحقق من توفر السيرفر
 */
async function checkServerAvailability() {
    if (!API_CONFIG.useServer) {
        debugLog('Server mode disabled in config', 'warning');
        return false;
    }
    
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);
        
        const response = await fetch(`${API_CONFIG.baseURL}/config.php`, {
            method: 'OPTIONS',
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        systemState.serverAvailable = response.ok;
        systemState.lastCheck = new Date();
        systemState.mode = response.ok ? 'server' : 'localStorage';
        
        debugLog(`Server ${response.ok ? 'available' : 'unavailable'}`, response.ok ? 'success' : 'warning');
        
        return response.ok;
        
    } catch (error) {
        systemState.serverAvailable = false;
        systemState.mode = 'localStorage';
        debugLog('Server check failed: ' + error.message, 'warning');
        return false;
    }
}

/**
 * طلب API عام
 */
async function apiRequest(endpoint, options = {}) {
    const url = `${API_CONFIG.baseURL}/${endpoint}`;
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options
    };
    
    try {
        debugLog(`Request: ${options.method || 'GET'} ${endpoint}`, 'info');
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
        
        const response = await fetch(url, {
            ...defaultOptions,
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'حدث خطأ في الطلب');
        }
        
        debugLog(`Response: ${endpoint} - Success`, 'success');
        return data;
        
    } catch (error) {
        debugLog(`Error: ${endpoint} - ${error.message}`, 'error');
        throw error;
    }
}

// ====================================
// تسجيل الدخول
// ====================================

/**
 * تسجيل الدخول عبر API
 */
async function loginViaAPI(username, password) {
    try {
        const response = await apiRequest('login.php', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
        
        if (response.success) {
            // حفظ البيانات محلياً
            localStorage.setItem('authToken', response.token);
            localStorage.setItem('currentUser', JSON.stringify(response.user));
            
            debugLog('Login successful via API', 'success');
            return response;
        }
        
        throw new Error(response.error || 'فشل تسجيل الدخول');
        
    } catch (error) {
        debugLog('Login API failed: ' + error.message, 'error');
        throw error;
    }
}

/**
 * تسجيل الدخول عبر localStorage
 */
function loginViaLocalStorage(username, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        debugLog('Login successful via localStorage', 'success');
        return {
            success: true,
            user: user,
            mode: 'localStorage'
        };
    }
    
    throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
}

/**
 * تسجيل الدخول الهجين (يجرب API أولاً ثم localStorage)
 */
async function login(username, password) {
    // تجربة API أولاً
    if (systemState.serverAvailable) {
        try {
            return await loginViaAPI(username, password);
        } catch (error) {
            debugLog('Falling back to localStorage', 'warning');
        }
    }
    
    // إذا فشل API، استخدم localStorage
    return loginViaLocalStorage(username, password);
}

// ====================================
// إدارة المؤشرات
// ====================================

/**
 * جلب المؤشرات من API
 */
async function getIndicatorsFromAPI(filters = {}) {
    try {
        const queryString = new URLSearchParams(filters).toString();
        const endpoint = `indicators.php${queryString ? '?' + queryString : ''}`;
        
        const response = await apiRequest(endpoint, { method: 'GET' });
        
        if (response.success) {
            debugLog(`Fetched ${response.total} indicators from API`, 'success');
            return response.data;
        }
        
        throw new Error('فشل جلب المؤشرات');
        
    } catch (error) {
        debugLog('Get indicators API failed: ' + error.message, 'error');
        throw error;
    }
}

/**
 * جلب المؤشرات من localStorage
 */
function getIndicatorsFromLocalStorage() {
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    debugLog(`Fetched ${indicators.length} indicators from localStorage`, 'success');
    return indicators;
}

/**
 * جلب المؤشرات الهجين
 */
async function getIndicators(filters = {}) {
    if (systemState.serverAvailable) {
        try {
            return await getIndicatorsFromAPI(filters);
        } catch (error) {
            debugLog('Falling back to localStorage', 'warning');
        }
    }
    
    return getIndicatorsFromLocalStorage();
}

/**
 * إضافة مؤشر عبر API
 */
async function addIndicatorToAPI(formData) {
    try {
        // لا نضيف Content-Type لأن FormData يضيفه تلقائياً
        const response = await fetch(`${API_CONFIG.baseURL}/indicators.php`, {
            method: 'POST',
            body: formData // FormData يحتوي على الملف والبيانات
        });
        
        const data = await response.json();
        
        if (data.success) {
            debugLog('Indicator added via API', 'success');
            return data;
        }
        
        throw new Error(data.error || 'فشل إضافة المؤشر');
        
    } catch (error) {
        debugLog('Add indicator API failed: ' + error.message, 'error');
        throw error;
    }
}

/**
 * إضافة مؤشر إلى localStorage
 */
function addIndicatorToLocalStorage(indicatorData) {
    const indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    
    const newIndicator = {
        id: Date.now(),
        ...indicatorData,
        timestamp: new Date().toISOString(),
        status: 'مرسل'
    };
    
    indicators.push(newIndicator);
    localStorage.setItem('indicators', JSON.stringify(indicators));
    
    debugLog('Indicator added to localStorage', 'success');
    return {
        success: true,
        id: newIndicator.id,
        data: newIndicator
    };
}

/**
 * إضافة مؤشر هجين
 */
async function addIndicator(indicatorData) {
    // إذا كانت البيانات FormData (تحتوي على ملف)
    const isFormData = indicatorData instanceof FormData;
    
    if (systemState.serverAvailable && isFormData) {
        try {
            const result = await addIndicatorToAPI(indicatorData);
            
            // حفظ نسخة في localStorage أيضاً
            const plainData = Object.fromEntries(indicatorData);
            addIndicatorToLocalStorage(plainData);
            
            return result;
        } catch (error) {
            debugLog('Falling back to localStorage', 'warning');
        }
    }
    
    // تحويل FormData إلى Object إذا لزم الأمر
    const plainData = isFormData ? Object.fromEntries(indicatorData) : indicatorData;
    return addIndicatorToLocalStorage(plainData);
}

/**
 * حذف مؤشر من API
 */
async function deleteIndicatorFromAPI(id) {
    try {
        const response = await apiRequest(`indicators.php?id=${id}`, {
            method: 'DELETE'
        });
        
        if (response.success) {
            debugLog('Indicator deleted from API', 'success');
            return response;
        }
        
        throw new Error('فشل حذف المؤشر');
        
    } catch (error) {
        debugLog('Delete indicator API failed: ' + error.message, 'error');
        throw error;
    }
}

/**
 * حذف مؤشر من localStorage
 */
function deleteIndicatorFromLocalStorage(id) {
    let indicators = JSON.parse(localStorage.getItem('indicators') || '[]');
    indicators = indicators.filter(ind => ind.id !== id);
    localStorage.setItem('indicators', JSON.stringify(indicators));
    
    debugLog('Indicator deleted from localStorage', 'success');
    return { success: true };
}

/**
 * حذف مؤشر هجين
 */
async function deleteIndicator(id) {
    if (systemState.serverAvailable) {
        try {
            await deleteIndicatorFromAPI(id);
        } catch (error) {
            debugLog('Server delete failed, deleting from localStorage only', 'warning');
        }
    }
    
    // احذف من localStorage دائماً
    return deleteIndicatorFromLocalStorage(id);
}

// ====================================
// إدارة الأقسام
// ====================================

/**
 * جلب الأقسام من API
 */
async function getDepartmentsFromAPI() {
    try {
        const response = await apiRequest('departments.php?stats', { method: 'GET' });
        
        if (response.success) {
            debugLog(`Fetched ${response.total} departments from API`, 'success');
            return response.data;
        }
        
        throw new Error('فشل جلب الأقسام');
        
    } catch (error) {
        debugLog('Get departments API failed: ' + error.message, 'error');
        throw error;
    }
}

/**
 * جلب الأقسام من localStorage
 */
function getDepartmentsFromLocalStorage() {
    // استخدم الدالة الموجودة في النظام
    if (typeof getAllDepartments === 'function') {
        return getAllDepartments();
    }
    
    return [];
}

/**
 * جلب الأقسام الهجين
 */
async function getDepartments() {
    if (systemState.serverAvailable) {
        try {
            return await getDepartmentsFromAPI();
        } catch (error) {
            debugLog('Falling back to localStorage departments', 'warning');
        }
    }
    
    return getDepartmentsFromLocalStorage();
}

// ====================================
// التهيئة التلقائية
// ====================================

/**
 * تهيئة النظام عند التحميل
 */
async function initializeAPI() {
    debugLog('Initializing API system...', 'info');
    
    // التحقق من توفر السيرفر
    await checkServerAvailability();
    
    // عرض حالة النظام
    if (systemState.serverAvailable) {
        console.log('%c✅ نظام السيرفر متاح - سيتم الحفظ على قاعدة البيانات', 'color: #27ae60; font-weight: bold; font-size: 14px;');
    } else {
        console.log('%c⚠️ السيرفر غير متاح - سيتم الحفظ محلياً (localStorage)', 'color: #f39c12; font-weight: bold; font-size: 14px;');
    }
    
    debugLog(`Mode: ${systemState.mode}`, 'info');
}

// تهيئة تلقائية عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAPI);
} else {
    initializeAPI();
}

// ====================================
// تصدير الدوال
// ====================================

// جعل الدوال متاحة عالمياً
window.API = {
    // إعدادات
    config: API_CONFIG,
    state: systemState,
    
    // دوال النظام
    checkServer: checkServerAvailability,
    initialize: initializeAPI,
    
    // دوال المستخدم
    login,
    
    // دوال المؤشرات
    getIndicators,
    addIndicator,
    deleteIndicator,
    
    // دوال الأقسام
    getDepartments
};

debugLog('API Helper loaded successfully', 'success');
console.log('%c📡 API Helper جاهز للاستخدام', 'color: #3498db; font-weight: bold; font-size: 14px;');
