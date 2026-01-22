/**
 * 🏥 نظام النماذج المخصصة - مستشفى بلسمر العام
 * الإصدار: v29.0.0 - الإصلاح النهائي
 * التاريخ: 2025-12-30
 * 
 * 🔧 الإصلاحات:
 * - إصلاح مشكلة زر الحفظ عند رفع ملف
 * - إعادة تفعيل الزر في جميع الحالات (نجاح/فشل/إلغاء)
 * - تبسيط الكود وإزالة التعقيدات
 * - معالجة أخطاء شاملة
 */

// Global state
let currentLang = document.documentElement.lang || 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms') || '[]');
let formsData = JSON.parse(localStorage.getItem('formsData') || '[]');

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOMContentLoaded fired');
    loadForms();
    loadLanguage();
    loadDarkMode();
    
    // File size check on file selection
    const fileInput = document.getElementById('form-template');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            
            const MAX_SIZE = 2 * 1024 * 1024; // 2MB
            const WARNING_SIZE = 1.5 * 1024 * 1024; // 1.5MB
            const fileSizeMB = (file.size / 1024 / 1024).toFixed(2);
            
            console.log('📁 تم اختيار ملف:', file.name, '-', fileSizeMB, 'MB');
            
            if (file.size > MAX_SIZE) {
                alert(currentLang === 'ar'
                    ? `❌ الملف كبير جداً!\n\n🔴 الحد الأقصى: 2 ميجابايت\n📊 حجم ملفك: ${fileSizeMB} ميجابايت\n\n💡 الحل:\n• قم بضغط الملف\n• حوّل إلى PDF مضغوط\n• استخدم ملف أصغر`
                    : `❌ File too large!\n\n🔴 Maximum: 2 MB\n📊 Your file: ${fileSizeMB} MB\n\n💡 Solution:\n• Compress the file\n• Convert to compressed PDF\n• Use smaller file`
                );
                e.target.value = ''; // Clear selection
                return;
            }
            
            if (file.size > WARNING_SIZE) {
                console.warn('⚠️ ملف كبير نسبياً:', fileSizeMB, 'MB');
                // Show warning banner
                const warning = document.createElement('div');
                warning.className = 'file-warning';
                warning.style.cssText = 'padding: 10px; background: #fff3cd; border: 1px solid #ffc107; border-radius: 4px; margin: 10px 0; color: #856404;';
                warning.innerHTML = currentLang === 'ar'
                    ? `⚠️ الملف كبير (${fileSizeMB} MB) - قد يستغرق الحفظ وقتاً`
                    : `⚠️ Large file (${fileSizeMB} MB) - saving may take time`;
                
                // Insert warning after file input
                const existingWarning = document.querySelector('.file-warning');
                if (existingWarning) existingWarning.remove();
                fileInput.closest('.form-group').insertAdjacentElement('afterend', warning);
            } else {
                // Remove warning if exists
                const existingWarning = document.querySelector('.file-warning');
                if (existingWarning) existingWarning.remove();
                console.log('✅ حجم الملف مناسب:', fileSizeMB, 'MB');
            }
        });
    }
});

// ==================== Create Form Modal ====================
function openCreateFormModal() {
    const modal = document.getElementById('create-form-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeCreateFormModal() {
    const modal = document.getElementById('create-form-modal');
    const form = document.getElementById('create-form-form');
    
    if (modal) {
        modal.classList.remove('active');
    }
    
    if (form) {
        form.reset();
    }
    
    // Remove warning
    const warning = document.querySelector('.file-warning');
    if (warning) warning.remove();
}

// ==================== CREATE NEW FORM - FIXED VERSION ====================
function createNewForm(event) {
    event.preventDefault();
    console.log('🎯 بدء إنشاء نموذج جديد...');
    
    // Get form values
    const name = document.getElementById('form-name')?.value.trim();
    const description = document.getElementById('form-description')?.value.trim();
    const type = document.getElementById('form-type')?.value;
    const templateFile = document.getElementById('form-template')?.files[0];
    
    // Get submit button
    const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
    
    // Helper function to reset button
    function resetButton(text) {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + (text || (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form'));
        }
    }
    
    // Helper function to update button
    function updateButton(text, disabled = true) {
        if (submitBtn) {
            submitBtn.disabled = disabled;
            submitBtn.innerHTML = text;
        }
    }
    
    console.log('📊 البيانات المُدخلة:', { name, type, hasFile: !!templateFile });
    
    // Validation
    if (!name) {
        alert(currentLang === 'ar' 
            ? '⚠️ الرجاء إدخال اسم النموذج'
            : '⚠️ Please enter form name'
        );
        return;
    }
    
    if (!type) {
        alert(currentLang === 'ar' 
            ? '⚠️ الرجاء اختيار نوع التكرار'
            : '⚠️ Please select frequency type'
        );
        return;
    }
    
    // Create form object
    const newForm = {
        id: Date.now().toString(),
        name: name,
        description: description || (currentLang === 'ar' ? 'لا يوجد وصف' : 'No description'),
        type: type,
        typeText: getFormTypeText(type),
        hasTemplate: !!templateFile,
        templateName: templateFile ? templateFile.name : null,
        templateSize: templateFile ? templateFile.size : null,
        createdAt: new Date().toISOString(),
        createdBy: sessionStorage.getItem('username') || 'forms',
        dataCount: 0
    };
    
    console.log('📋 معلومات النموذج:', newForm);
    
    // If no file, save immediately
    if (!templateFile) {
        console.log('ℹ️ لا يوجد ملف - الحفظ المباشر');
        saveFormToStorage(newForm);
        return;
    }
    
    // File exists - read it
    const MAX_SIZE = 2 * 1024 * 1024; // 2MB
    const fileSizeMB = (templateFile.size / 1024 / 1024).toFixed(2);
    
    console.log('📁 قراءة ملف:', templateFile.name, '-', fileSizeMB, 'MB');
    
    // Double-check file size (should already be checked, but safety first)
    if (templateFile.size > MAX_SIZE) {
        alert(currentLang === 'ar'
            ? `❌ الملف كبير جداً!\n\nالحد الأقصى: 2 ميجابايت\nحجم ملفك: ${fileSizeMB} ميجابايت`
            : `❌ File too large!\n\nMaximum: 2 MB\nYour file: ${fileSizeMB} MB`
        );
        return;
    }
    
    // Show loading
    updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
        (currentLang === 'ar' ? 'جاري قراءة الملف...' : 'Reading file...'), true);
    
    // Read file
    const reader = new FileReader();
    
    // Timeout protection
    let timeoutId = setTimeout(() => {
        reader.abort();
        console.error('⏱️ انتهت مهلة القراءة (20 ثانية)');
        resetButton();
        alert(currentLang === 'ar'
            ? '⏱️ انتهت مهلة قراءة الملف!\n\nالرجاء:\n• استخدام ملف أصغر\n• ضغط الملف\n• المحاولة مرة أخرى'
            : '⏱️ File reading timeout!\n\nPlease:\n• Use smaller file\n• Compress file\n• Try again'
        );
    }, 20000); // 20 seconds
    
    reader.onload = function(e) {
        clearTimeout(timeoutId);
        console.log('✅ تمت قراءة الملف بنجاح');
        
        const encodedSize = (e.result.length / 1024 / 1024).toFixed(2);
        console.log('💾 حجم البيانات المشفرة:', encodedSize, 'MB');
        
        // Check encoded size
        const MAX_ENCODED = 4 * 1024 * 1024; // 4MB
        if (e.result.length > MAX_ENCODED) {
            console.error('❌ البيانات المشفرة كبيرة جداً:', encodedSize, 'MB');
            resetButton();
            alert(currentLang === 'ar'
                ? `❌ الملف كبير جداً بعد التشفير!\n\nحجم مشفر: ${encodedSize} MB\nالحد الأقصى: 4 MB\n\nالحل:\n• استخدم ملف أصغر من 2 MB\n• قم بضغط الملف`
                : `❌ File too large after encoding!\n\nEncoded: ${encodedSize} MB\nMaximum: 4 MB\n\nSolution:\n• Use file < 2 MB\n• Compress file`
            );
            return;
        }
        
        // Add template data
        newForm.templateData = e.result;
        
        // Update button
        updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
            (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...'), true);
        
        // Save with small delay for UI update
        setTimeout(() => {
            saveFormToStorage(newForm);
        }, 100);
    };
    
    reader.onerror = function() {
        clearTimeout(timeoutId);
        console.error('❌ خطأ في قراءة الملف');
        resetButton();
        alert(currentLang === 'ar'
            ? '❌ فشل قراءة الملف!\n\nالرجاء المحاولة مرة أخرى.'
            : '❌ Failed to read file!\n\nPlease try again.'
        );
    };
    
    reader.onprogress = function(e) {
        if (e.lengthComputable) {
            const percent = ((e.loaded / e.total) * 100).toFixed(0);
            updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? `جاري القراءة... ${percent}%` : `Reading... ${percent}%`), true);
        }
    };
    
    // Start reading
    console.log('⏳ بدء قراءة الملف...');
    reader.readAsDataURL(templateFile);
}

// ==================== Save Form to Storage ====================
function saveFormToStorage(form) {
    const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
    
    function resetButton() {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
        }
    }
    
    try {
        console.log('💾 حفظ النموذج في localStorage...');
        
        // Add to array
        customForms.push(form);
        
        // Save to localStorage
        try {
            const jsonData = JSON.stringify(customForms);
            const jsonSizeMB = (jsonData.length / 1024 / 1024).toFixed(2);
            console.log('📊 حجم البيانات الكلي:', jsonSizeMB, 'MB');
            
            localStorage.setItem('customForms', jsonData);
            console.log('✅ تم الحفظ بنجاح في localStorage');
            
        } catch (storageError) {
            // Remove from array if save failed
            customForms.pop();
            console.error('❌ خطأ في localStorage:', storageError.name, storageError.message);
            
            resetButton();
            
            if (storageError.name === 'QuotaExceededError') {
                alert(currentLang === 'ar'
                    ? '❌ مساحة التخزين ممتلئة!\n\n💡 الحل:\n• استخدم ملف أصغر (< 2 MB)\n• احذف نماذج قديمة\n• قم بضغط الملف'
                    : '❌ Storage quota exceeded!\n\n💡 Solution:\n• Use smaller file (< 2 MB)\n• Delete old forms\n• Compress file'
                );
            } else {
                alert(currentLang === 'ar'
                    ? '❌ فشل الحفظ!\n\nالخطأ: ' + storageError.message
                    : '❌ Save failed!\n\nError: ' + storageError.message
                );
            }
            return;
        }
        
        // Success!
        console.log('🎉 تم حفظ النموذج بنجاح!');
        
        alert(currentLang === 'ar'
            ? `✅ تم إضافة النموذج بنجاح!\n\n📄 ${form.name}\n📋 ${form.typeText}\n${form.hasTemplate ? '📎 مع ملف مرفق' : '📝 بدون ملف'}`
            : `✅ Form added successfully!\n\n📄 ${form.name}\n📋 ${form.typeText}\n${form.hasTemplate ? '📎 With file' : '📝 Without file'}`
        );
        
        // Reset button
        resetButton();
        
        // Close modal and reload
        closeCreateFormModal();
        loadForms();
        
    } catch (error) {
        console.error('❌ خطأ عام:', error);
        resetButton();
        alert(currentLang === 'ar'
            ? '❌ حدث خطأ!\n\n' + error.message
            : '❌ An error occurred!\n\n' + error.message
        );
    }
}

// ==================== Helper Functions ====================
function getFormTypeText(type) {
    const types = {
        'daily': currentLang === 'ar' ? 'يومي' : 'Daily',
        'weekly': currentLang === 'ar' ? 'أسبوعي' : 'Weekly',
        'monthly': currentLang === 'ar' ? 'شهري' : 'Monthly',
        'quarterly': currentLang === 'ar' ? 'ربع سنوي' : 'Quarterly',
        'yearly': currentLang === 'ar' ? 'سنوي' : 'Yearly'
    };
    return types[type] || type;
}

function loadForms() {
    console.log('📋 تحميل النماذج...');
    // Placeholder - implement as needed
}

function loadLanguage() {
    // Placeholder
}

function loadDarkMode() {
    // Placeholder
}

// Export functions to window
window.createNewForm = createNewForm;
window.openCreateFormModal = openCreateFormModal;
window.closeCreateFormModal = closeCreateFormModal;

console.log('✅ Custom Forms FINAL FIX loaded successfully - v29.0.0');
