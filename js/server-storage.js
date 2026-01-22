/**
 * 🏥 نظام حفظ البيانات على السيرفر
 * مستشفى بلسمر العام - نظام متابعة المؤشرات
 * الإصدار: v13.0.0
 */

// ============================================
// 1️⃣ إدارة المستخدمين (Employees & Managers)
// ============================================

/**
 * حفظ بيانات المستخدم على السيرفر
 */
async function saveUserToServer(userData) {
    try {
        const response = await fetch('tables/users', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                username: userData.username,
                password: userData.password, // يفضل تشفيره
                role: userData.role, // 'employee' أو 'manager'
                email: userData.email,
                full_name: userData.full_name,
                department: userData.department,
                created_date: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('✅ تم حفظ المستخدم:', result);
            return result;
        } else {
            throw new Error('فشل حفظ المستخدم');
        }
    } catch (error) {
        console.error('❌ خطأ في حفظ المستخدم:', error);
        throw error;
    }
}

/**
 * جلب جميع المستخدمين من السيرفر
 */
async function getAllUsersFromServer(page = 1, limit = 100) {
    try {
        const response = await fetch(`tables/users?page=${page}&limit=${limit}`);
        const data = await response.json();
        
        console.log('✅ تم جلب المستخدمين:', data.total);
        return data.data; // قائمة المستخدمين
    } catch (error) {
        console.error('❌ خطأ في جلب المستخدمين:', error);
        return [];
    }
}

/**
 * البحث عن مستخدم بالـ username
 */
async function findUserByUsername(username) {
    try {
        const response = await fetch(`tables/users?search=${username}`);
        const data = await response.json();
        
        // ابحث عن المستخدم المطابق بالضبط
        const user = data.data.find(u => u.username === username);
        return user || null;
    } catch (error) {
        console.error('❌ خطأ في البحث عن المستخدم:', error);
        return null;
    }
}

/**
 * تحديث كلمة مرور المستخدم
 */
async function updateUserPassword(userId, newPassword) {
    try {
        const response = await fetch(`tables/users/${userId}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                password: newPassword,
                password_updated_at: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            console.log('✅ تم تحديث كلمة المرور');
            return true;
        }
        return false;
    } catch (error) {
        console.error('❌ خطأ في تحديث كلمة المرور:', error);
        return false;
    }
}

/**
 * حذف مستخدم
 */
async function deleteUser(userId) {
    try {
        const response = await fetch(`tables/users/${userId}`, {
            method: 'DELETE'
        });
        
        if (response.status === 204) {
            console.log('✅ تم حذف المستخدم');
            return true;
        }
        return false;
    } catch (error) {
        console.error('❌ خطأ في حذف المستخدم:', error);
        return false;
    }
}

// ============================================
// 2️⃣ إدارة المؤشرات (Indicators)
// ============================================

/**
 * حفظ مؤشر جديد
 */
async function saveIndicatorToServer(indicatorData) {
    try {
        const response = await fetch('tables/indicators', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                indicator_name: indicatorData.name,
                indicator_value: indicatorData.value,
                target_value: indicatorData.target,
                department: indicatorData.department,
                date: indicatorData.date,
                notes: indicatorData.notes,
                created_by: indicatorData.created_by,
                created_at: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('✅ تم حفظ المؤشر:', result);
            return result;
        }
        throw new Error('فشل حفظ المؤشر');
    } catch (error) {
        console.error('❌ خطأ في حفظ المؤشر:', error);
        throw error;
    }
}

/**
 * جلب المؤشرات مع الفلترة
 */
async function getIndicatorsFromServer(filters = {}) {
    try {
        let url = 'tables/indicators?limit=1000';
        
        // إضافة الفلاتر
        if (filters.department) {
            url += `&search=${filters.department}`;
        }
        if (filters.sort) {
            url += `&sort=${filters.sort}`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('✅ تم جلب المؤشرات:', data.total);
        return data.data;
    } catch (error) {
        console.error('❌ خطأ في جلب المؤشرات:', error);
        return [];
    }
}

// ============================================
// 3️⃣ إدارة النماذج المخصصة (Custom Forms)
// ============================================

/**
 * حفظ نموذج مخصص
 */
async function saveCustomFormToServer(formData) {
    try {
        const response = await fetch('tables/custom_forms', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                form_name: formData.name,
                form_fields: JSON.stringify(formData.fields),
                created_by: formData.created_by,
                is_active: true,
                created_at: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('✅ تم حفظ النموذج:', result);
            return result;
        }
        throw new Error('فشل حفظ النموذج');
    } catch (error) {
        console.error('❌ خطأ في حفظ النموذج:', error);
        throw error;
    }
}

/**
 * حفظ بيانات نموذج مُعبأ
 */
async function saveFormSubmissionToServer(submissionData) {
    try {
        const response = await fetch('tables/form_submissions', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                form_id: submissionData.form_id,
                form_name: submissionData.form_name,
                submission_data: JSON.stringify(submissionData.data),
                submitted_by: submissionData.submitted_by,
                submission_date: new Date().toISOString()
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('✅ تم حفظ البيانات:', result);
            return result;
        }
        throw new Error('فشل حفظ البيانات');
    } catch (error) {
        console.error('❌ خطأ في حفظ البيانات:', error);
        throw error;
    }
}

// ============================================
// 4️⃣ المزامنة بين LocalStorage والسيرفر
// ============================================

/**
 * مزامنة البيانات من LocalStorage إلى السيرفر
 */
async function syncLocalToServer() {
    console.log('🔄 بدء المزامنة...');
    
    try {
        // 1. مزامنة المستخدمين
        const localUsers = JSON.parse(localStorage.getItem('users') || '{}');
        for (const [username, userData] of Object.entries(localUsers)) {
            // تحقق إذا كان المستخدم موجود على السيرفر
            const existingUser = await findUserByUsername(username);
            if (!existingUser) {
                await saveUserToServer({
                    username: username,
                    password: userData.password,
                    role: username, // 'employee' أو 'manager'
                    email: `${username}@hospital.com`,
                    full_name: username
                });
            }
        }
        
        // 2. مزامنة المؤشرات
        const localIndicators = JSON.parse(localStorage.getItem('indicators') || '[]');
        for (const indicator of localIndicators) {
            await saveIndicatorToServer(indicator);
        }
        
        console.log('✅ اكتملت المزامنة بنجاح!');
        return true;
    } catch (error) {
        console.error('❌ خطأ في المزامنة:', error);
        return false;
    }
}

/**
 * مزامنة البيانات من السيرفر إلى LocalStorage
 */
async function syncServerToLocal() {
    console.log('🔄 جلب البيانات من السيرفر...');
    
    try {
        // جلب المستخدمين
        const users = await getAllUsersFromServer();
        const usersObj = {};
        users.forEach(user => {
            usersObj[user.username] = {
                username: user.username,
                password: user.password
            };
        });
        localStorage.setItem('users', JSON.stringify(usersObj));
        
        // جلب المؤشرات
        const indicators = await getIndicatorsFromServer();
        localStorage.setItem('indicators', JSON.stringify(indicators));
        
        console.log('✅ تم تحديث البيانات المحلية!');
        return true;
    } catch (error) {
        console.error('❌ خطأ في جلب البيانات:', error);
        return false;
    }
}

// ============================================
// 5️⃣ المزامنة التلقائية
// ============================================

/**
 * تفعيل المزامنة التلقائية كل فترة
 */
function enableAutoSync(intervalMinutes = 5) {
    console.log(`⚙️ تفعيل المزامنة التلقائية كل ${intervalMinutes} دقائق`);
    
    // مزامنة فورية عند التحميل
    syncServerToLocal();
    
    // مزامنة دورية
    setInterval(() => {
        syncLocalToServer();
        syncServerToLocal();
    }, intervalMinutes * 60 * 1000);
}

// ============================================
// 6️⃣ النسخ الاحتياطي والاستعادة
// ============================================

/**
 * إنشاء نسخة احتياطية كاملة
 */
async function createBackup() {
    try {
        const backup = {
            timestamp: new Date().toISOString(),
            users: await getAllUsersFromServer(),
            indicators: await getIndicatorsFromServer(),
            forms: await fetch('tables/custom_forms').then(r => r.json())
        };
        
        // حفظ كملف JSON
        const blob = new Blob([JSON.stringify(backup, null, 2)], {
            type: 'application/json'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        console.log('✅ تم إنشاء النسخة الاحتياطية');
        return true;
    } catch (error) {
        console.error('❌ خطأ في النسخ الاحتياطي:', error);
        return false;
    }
}

/**
 * استعادة من نسخة احتياطية
 */
async function restoreFromBackup(backupFile) {
    try {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const backup = JSON.parse(e.target.result);
            
            // استعادة المستخدمين
            for (const user of backup.users) {
                await saveUserToServer(user);
            }
            
            // استعادة المؤشرات
            for (const indicator of backup.indicators) {
                await saveIndicatorToServer(indicator);
            }
            
            console.log('✅ تمت الاستعادة بنجاح');
        };
        reader.readAsText(backupFile);
        return true;
    } catch (error) {
        console.error('❌ خطأ في الاستعادة:', error);
        return false;
    }
}

// ============================================
// 🎯 تصدير الدوال
// ============================================

// تفعيل المزامنة التلقائية عند تحميل الصفحة
if (typeof window !== 'undefined') {
    window.ServerStorage = {
        // المستخدمون
        saveUser: saveUserToServer,
        getAllUsers: getAllUsersFromServer,
        findUser: findUserByUsername,
        updatePassword: updateUserPassword,
        deleteUser: deleteUser,
        
        // المؤشرات
        saveIndicator: saveIndicatorToServer,
        getIndicators: getIndicatorsFromServer,
        
        // النماذج
        saveForm: saveCustomFormToServer,
        saveSubmission: saveFormSubmissionToServer,
        
        // المزامنة
        syncToServer: syncLocalToServer,
        syncFromServer: syncServerToLocal,
        enableAutoSync: enableAutoSync,
        
        // النسخ الاحتياطي
        createBackup: createBackup,
        restoreBackup: restoreFromBackup
    };
    
    console.log('✅ نظام حفظ البيانات على السيرفر جاهز!');
}
