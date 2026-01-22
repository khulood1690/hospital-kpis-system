/**
 * 🏥 نظام النماذج المخصصة - مستشفى بلسمر العام
 * الإصدار: v30.0.0 - ULTRA FIX
 * التاريخ: 2025-12-30
 * 
 * 🔧 الإصلاحات:
 * - تشخيص دقيق للمشكلة
 * - logging مفصّل في كل خطوة
 * - معالجة جميع الحالات بدقة
 */

// Global state
let currentLang = document.documentElement.lang || 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms') || '[]');
let formsData = JSON.parse(localStorage.getItem('formsData') || '[]');

console.log('🎯 ULTRA FIX v30.0.0 loaded');
console.log('📊 عدد النماذج الحالية:', customForms.length);

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOMContentLoaded fired');
    
    // File size check on file selection
    const fileInput = document.getElementById('form-template');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            
            const MAX_SIZE = 2 * 1024 * 1024; // 2MB
            const fileSizeMB = (file.size / 1024 / 1024).toFixed(2);
            
            console.log('📁 تم اختيار ملف:', file.name, '-', fileSizeMB, 'MB');
            
            if (file.size > MAX_SIZE) {
                console.error('❌ الملف كبير جداً:', fileSizeMB, 'MB');
                alert(currentLang === 'ar'
                    ? `❌ الملف كبير جداً!\n\n🔴 الحد الأقصى: 2 ميجابايت\n📊 حجم ملفك: ${fileSizeMB} ميجابايت`
                    : `❌ File too large!\n\n🔴 Maximum: 2 MB\n📊 Your file: ${fileSizeMB} MB`
                );
                e.target.value = '';
                return;
            }
            
            console.log('✅ حجم الملف مناسب');
        });
    }
});

// ==================== CREATE NEW FORM ====================
function createNewForm(event) {
    event.preventDefault();
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  🎯 بدء إنشاء نموذج جديد - v30.0.0    ║');
    console.log('╚════════════════════════════════════════╝\n');
    
    // Get form values
    const name = document.getElementById('form-name')?.value.trim();
    const description = document.getElementById('form-description')?.value.trim();
    const type = document.getElementById('form-type')?.value;
    const templateFile = document.getElementById('form-template')?.files[0];
    
    console.log('📝 البيانات المُدخلة:');
    console.log('  - الاسم:', name || '(فارغ)');
    console.log('  - الوصف:', description || '(فارغ)');
    console.log('  - النوع:', type || '(فارغ)');
    console.log('  - الملف:', templateFile ? templateFile.name : '(لا يوجد)');
    
    // Get submit button
    const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
    console.log('🔘 الزر:', submitBtn ? 'موجود' : 'غير موجود');
    
    // Helper function to reset button
    function resetButton(text) {
        console.log('🔄 إعادة تفعيل الزر...');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + (text || (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form'));
            console.log('✅ تم إعادة تفعيل الزر');
        } else {
            console.error('❌ الزر غير موجود!');
        }
    }
    
    // Helper function to update button
    function updateButton(text, disabled = true) {
        if (submitBtn) {
            submitBtn.disabled = disabled;
            submitBtn.innerHTML = text;
            console.log('🔄 تحديث الزر:', text.replace(/<[^>]*>/g, ''));
        }
    }
    
    // Validation
    if (!name) {
        console.error('❌ الاسم فارغ');
        alert(currentLang === 'ar' ? '⚠️ الرجاء إدخال اسم النموذج' : '⚠️ Please enter form name');
        return;
    }
    
    if (!type) {
        console.error('❌ النوع فارغ');
        alert(currentLang === 'ar' ? '⚠️ الرجاء اختيار نوع التكرار' : '⚠️ Please select frequency type');
        return;
    }
    
    console.log('✅ التحقق من البيانات نجح');
    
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
    
    console.log('📋 كائن النموذج:', {
        id: newForm.id,
        name: newForm.name,
        hasTemplate: newForm.hasTemplate,
        templateName: newForm.templateName
    });
    
    // If no file, save immediately
    if (!templateFile) {
        console.log('ℹ️ لا يوجد ملف - الحفظ المباشر');
        saveFormToStorage(newForm);
        return;
    }
    
    // File exists - read it
    const MAX_SIZE = 2 * 1024 * 1024; // 2MB
    const fileSizeMB = (templateFile.size / 1024 / 1024).toFixed(2);
    
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  📁 قراءة الملف                        ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('  - الاسم:', templateFile.name);
    console.log('  - الحجم:', fileSizeMB, 'MB');
    console.log('  - النوع:', templateFile.type);
    
    // Double-check file size
    if (templateFile.size > MAX_SIZE) {
        console.error('❌ الملف كبير جداً:', fileSizeMB, 'MB');
        alert(currentLang === 'ar'
            ? `❌ الملف كبير جداً!\n\nالحد الأقصى: 2 ميجابايت\nحجم ملفك: ${fileSizeMB} ميجابايت`
            : `❌ File too large!\n\nMaximum: 2 MB\nYour file: ${fileSizeMB} MB`
        );
        return;
    }
    
    // Show loading
    console.log('⏳ بدء قراءة الملف...');
    updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
        (currentLang === 'ar' ? 'جاري قراءة الملف... 0%' : 'Reading file... 0%'), true);
    
    // Read file
    const reader = new FileReader();
    let readStartTime = Date.now();
    
    // Timeout protection
    let timeoutId = setTimeout(() => {
        const elapsed = ((Date.now() - readStartTime) / 1000).toFixed(1);
        console.error('⏱️ انتهت مهلة القراءة بعد', elapsed, 'ثانية');
        reader.abort();
        resetButton();
        alert(currentLang === 'ar'
            ? '⏱️ انتهت مهلة قراءة الملف (20 ثانية)!\n\nالحل:\n• استخدم ملف أصغر\n• قم بضغط الملف'
            : '⏱️ File reading timeout (20 seconds)!\n\nSolution:\n• Use smaller file\n• Compress file'
        );
    }, 20000);
    
    reader.onload = function(e) {
        const readTime = ((Date.now() - readStartTime) / 1000).toFixed(2);
        clearTimeout(timeoutId);
        
        console.log('\n✅ تمت قراءة الملف بنجاح في', readTime, 'ثانية');
        
        const encodedSize = (e.result.length / 1024 / 1024).toFixed(2);
        const originalSize = (templateFile.size / 1024 / 1024).toFixed(2);
        const increase = (((e.result.length / templateFile.size) - 1) * 100).toFixed(1);
        
        console.log('📊 إحصائيات التشفير:');
        console.log('  - الحجم الأصلي:', originalSize, 'MB');
        console.log('  - الحجم المشفر:', encodedSize, 'MB');
        console.log('  - الزيادة:', increase + '%');
        
        // Check encoded size - CRITICAL
        const MAX_ENCODED = 3 * 1024 * 1024; // 3MB (more strict)
        if (e.result.length > MAX_ENCODED) {
            console.error('❌ البيانات المشفرة كبيرة جداً:', encodedSize, 'MB');
            console.error('   الحد الأقصى: 3 MB');
            resetButton();
            alert(currentLang === 'ar'
                ? `❌ الملف كبير جداً بعد التشفير!\n\n📊 الحجم الأصلي: ${originalSize} MB\n📊 الحجم المشفر: ${encodedSize} MB\n🔴 الحد الأقصى: 3 MB\n\n💡 الحل:\n• استخدم ملف أصغر من 1.5 MB\n• قم بضغط الملف بشكل أكبر`
                : `❌ File too large after encoding!\n\n📊 Original: ${originalSize} MB\n📊 Encoded: ${encodedSize} MB\n🔴 Maximum: 3 MB\n\n💡 Solution:\n• Use file < 1.5 MB\n• Compress more`
            );
            return;
        }
        
        console.log('✅ حجم البيانات المشفرة مقبول');
        
        // Add template data
        newForm.templateData = e.result;
        console.log('✅ تم إضافة البيانات إلى النموذج');
        
        // Update button
        updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
            (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...'), true);
        
        console.log('\n╔════════════════════════════════════════╗');
        console.log('║  💾 الحفظ في localStorage              ║');
        console.log('╚════════════════════════════════════════╝');
        
        // Save with small delay for UI update
        setTimeout(() => {
            console.log('⏳ استدعاء saveFormToStorage...');
            try {
                saveFormToStorage(newForm);
                console.log('✅ تم استدعاء saveFormToStorage بنجاح');
            } catch (error) {
                console.error('❌ خطأ في استدعاء saveFormToStorage:', error);
                resetButton();
                alert(currentLang === 'ar'
                    ? '❌ حدث خطأ!\n\n' + error.message
                    : '❌ An error occurred!\n\n' + error.message
                );
            }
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
            console.log('📊 التقدم:', percent + '%');
            updateButton('<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? `جاري القراءة... ${percent}%` : `Reading... ${percent}%`), true);
        }
    };
    
    // Start reading
    reader.readAsDataURL(templateFile);
}

// ==================== Save Form to Storage ====================
function saveFormToStorage(form) {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  💾 دخول saveFormToStorage             ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('📋 النموذج:', {
        id: form.id,
        name: form.name,
        hasTemplate: form.hasTemplate,
        templateDataSize: form.templateData ? (form.templateData.length / 1024 / 1024).toFixed(2) + ' MB' : 'N/A'
    });
    
    const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
    
    function resetButton() {
        console.log('🔄 إعادة تفعيل الزر من saveFormToStorage...');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
            console.log('✅ تم إعادة تفعيل الزر');
        }
    }
    
    try {
        console.log('⏳ إضافة النموذج إلى المصفوفة...');
        const beforeCount = customForms.length;
        customForms.push(form);
        const afterCount = customForms.length;
        console.log('✅ تمت الإضافة:', beforeCount, '→', afterCount);
        
        // Save to localStorage
        try {
            console.log('⏳ تحويل إلى JSON...');
            const jsonData = JSON.stringify(customForms);
            const jsonSizeMB = (jsonData.length / 1024 / 1024).toFixed(2);
            const jsonSizeKB = (jsonData.length / 1024).toFixed(2);
            
            console.log('📊 حجم البيانات:');
            console.log('  - الكلي:', jsonSizeMB, 'MB (', jsonSizeKB, 'KB )');
            console.log('  - عدد النماذج:', customForms.length);
            
            console.log('⏳ الحفظ في localStorage...');
            localStorage.setItem('customForms', jsonData);
            console.log('✅ تم الحفظ بنجاح في localStorage!');
            
        } catch (storageError) {
            // Remove from array if save failed
            customForms.pop();
            console.error('\n❌❌❌ خطأ في localStorage ❌❌❌');
            console.error('  - النوع:', storageError.name);
            console.error('  - الرسالة:', storageError.message);
            console.error('  - Stack:', storageError.stack);
            
            resetButton();
            
            if (storageError.name === 'QuotaExceededError') {
                console.error('  - السبب: localStorage ممتلئ');
                alert(currentLang === 'ar'
                    ? '❌ مساحة التخزين ممتلئة!\n\n💡 الحل:\n• استخدم ملف أصغر (< 1 MB)\n• احذف نماذج قديمة\n• قم بضغط الملف بشكل أكبر'
                    : '❌ Storage quota exceeded!\n\n💡 Solution:\n• Use smaller file (< 1 MB)\n• Delete old forms\n• Compress file more'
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
        console.log('\n🎉🎉🎉 تم حفظ النموذج بنجاح! 🎉🎉🎉\n');
        
        alert(currentLang === 'ar'
            ? `✅ تم إضافة النموذج بنجاح!\n\n📄 ${form.name}\n📋 ${form.typeText}\n${form.hasTemplate ? '📎 مع ملف مرفق' : '📝 بدون ملف'}`
            : `✅ Form added successfully!\n\n📄 ${form.name}\n📋 ${form.typeText}\n${form.hasTemplate ? '📎 With file' : '📝 Without file'}`
        );
        
        // Reset button
        resetButton();
        
        // Close modal
        console.log('⏳ إغلاق النافذة...');
        if (typeof closeCreateFormModal === 'function') {
            closeCreateFormModal();
            console.log('✅ تم إغلاق النافذة');
        }
        
        // Reload forms
        console.log('⏳ تحديث قائمة النماذج...');
        if (typeof loadForms === 'function') {
            loadForms();
            console.log('✅ تم تحديث القائمة');
        }
        
    } catch (error) {
        console.error('\n❌❌❌ خطأ عام في saveFormToStorage ❌❌❌');
        console.error('  - النوع:', error.name);
        console.error('  - الرسالة:', error.message);
        console.error('  - Stack:', error.stack);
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

// Export functions to window
window.createNewForm = createNewForm;

console.log('✅ ULTRA FIX v30.0.0 جاهز!');
