console.log('🚀 custom-forms v33.0.0 - Working with File Download!');

// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms')) || [];
let formsData = JSON.parse(localStorage.getItem('formsData')) || [];

console.log('✅ تم تحميل النماذج:', customForms.length);
console.log('✅ تم تحميل بيانات النماذج:', formsData.length);

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOMContentLoaded fired');
    
    loadForms();
    loadLanguage();
    loadDarkMode();
    
    const createFormForm = document.getElementById('create-form-form');
    if (createFormForm) {
        console.log('✅ تم العثور على النموذج');
        createFormForm.addEventListener('submit', function(e) {
            e.preventDefault();
            createNewForm(e);
        });
    }
    
    console.log('✅ التهيئة اكتملت');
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
}

// ==================== v33 - مع إمكانية تحميل الملف! ====================
async function createNewForm(event) {
    console.log('🚀 بدء createNewForm v33.0.0');
    event.preventDefault();
    
    const formName = document.getElementById('form-name').value.trim();
    const formDescription = document.getElementById('form-description').value.trim();
    const formType = document.getElementById('form-type').value;
    const formTemplate = document.getElementById('form-template').files[0];
    
    console.log('📝 البيانات:', { formName, formType, file: formTemplate ? formTemplate.name : 'لا يوجد' });
    
    // التحقق من الحقول المطلوبة
    if (!formName) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء إدخال اسم النموذج' : '⚠️ Please enter form name');
        return;
    }
    
    if (!formType) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء اختيار نوع التكرار' : '⚠️ Please select recurrence type');
        return;
    }
    
    // تعطيل زر الحفظ
    const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...');
    }
    
    // بناء الكائن
    const typeTexts = {
        'daily': { ar: 'يومي', en: 'Daily' },
        'weekly': { ar: 'أسبوعي', en: 'Weekly' },
        'monthly': { ar: 'شهري', en: 'Monthly' },
        'quarterly': { ar: 'ربع سنوي', en: 'Quarterly' },
        'yearly': { ar: 'سنوي', en: 'Yearly' }
    };
    
    const newForm = {
        id: 'FORM_' + Date.now(),
        name: formName,
        description: formDescription,
        type: formType,
        typeText: typeTexts[formType] ? typeTexts[formType][currentLang] : formType,
        hasTemplate: !!formTemplate,
        templateName: formTemplate ? formTemplate.name : null,
        templateSize: formTemplate ? formTemplate.size : null,
        templateType: formTemplate ? formTemplate.type : null,
        templateData: null,
        createdAt: new Date().toISOString(),
        createdBy: 'Admin',
        dataCount: 0
    };
    
    // قراءة الملف إذا كان موجوداً
    if (formTemplate) {
        console.log('📁 بدء قراءة الملف...');
        const MAX_SIZE = 5 * 1024 * 1024; // 5MB
        
        if (formTemplate.size > MAX_SIZE) {
            alert(currentLang === 'ar' 
                ? '⚠️ الملف كبير جداً! الحد الأقصى: 5 ميجابايت'
                : '⚠️ File too large! Maximum: 5 MB'
            );
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
        
        try {
            newForm.templateData = await readFileAsBase64(formTemplate);
            console.log('✅ تم قراءة الملف:', (newForm.templateData.length / 1024 / 1024).toFixed(2), 'MB');
        } catch(readError) {
            console.error('❌ فشل قراءة الملف:', readError);
            alert(currentLang === 'ar' ? '❌ فشل قراءة الملف' : '❌ Failed to read file');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            return;
        }
    }
    
    console.log('📦 الكائن المُنشأ:', { ...newForm, templateData: newForm.templateData ? 'موجود' : null });
    
    try {
        // قراءة النماذج الحالية
        customForms = JSON.parse(localStorage.getItem('customForms') || '[]');
        console.log('📚 عدد النماذج الحالية:', customForms.length);
        
        // إضافة النموذج الجديد
        customForms.push(newForm);
        console.log('➕ عدد النماذج بعد الإضافة:', customForms.length);
        
        // الحفظ في localStorage
        localStorage.setItem('customForms', JSON.stringify(customForms));
        console.log('✅ تم الحفظ في localStorage');
        
        // التحقق من الحفظ
        const saved = JSON.parse(localStorage.getItem('customForms') || '[]');
        console.log('🔍 التحقق - عدد النماذج المحفوظة:', saved.length);
        
        if (saved.length === customForms.length) {
            console.log('✅ التحقق نجح!');
            
            // رسالة النجاح
            alert(currentLang === 'ar' 
                ? `✅ تم حفظ النموذج "${formName}" بنجاح!\n\n${formTemplate ? '📎 الملف: ' + formTemplate.name + '\n💾 الحجم: ' + (formTemplate.size / 1024).toFixed(2) + ' KB' : ''}`
                : `✅ Form "${formName}" saved successfully!\n\n${formTemplate ? '📎 File: ' + formTemplate.name + '\n💾 Size: ' + (formTemplate.size / 1024).toFixed(2) + ' KB' : ''}`
            );
            
            // إغلاق النافذة
            closeCreateFormModal();
            
            // تحديث القائمة
            loadForms();
            
            console.log('🎉 اكتمل الحفظ بنجاح!');
        } else {
            throw new Error('فشل التحقق من الحفظ');
        }
        
    } catch(e) {
        console.error('❌ خطأ:', e);
        alert(currentLang === 'ar' 
            ? '❌ فشل الحفظ: ' + e.message 
            : '❌ Save failed: ' + e.message
        );
    } finally {
        // إعادة تفعيل الزر
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
        }
    }
}

// ==================== Load Forms ====================
function loadForms() {
    console.log('📥 تحميل النماذج...');
    
    try {
        customForms = JSON.parse(localStorage.getItem('customForms') || '[]');
        console.log('📊 عدد النماذج:', customForms.length);
        
        const container = document.getElementById('forms-list');
        if (!container) {
            console.warn('⚠️ forms-list container not found');
            return;
        }
        
        if (customForms.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list fa-3x"></i>
                    <h3>${currentLang === 'ar' ? 'لا توجد نماذج' : 'No forms yet'}</h3>
                    <p>${currentLang === 'ar' ? 'اضغط على "إضافة نموذج جديد" للبدء' : 'Click "Add New Form" to get started'}</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = customForms.map(form => `
            <div class="form-card" onclick="viewFormDetails('${form.id}')">
                <div class="form-card-header">
                    <div class="form-info">
                        <h3>${form.name}</h3>
                        <p>${form.description || (currentLang === 'ar' ? 'لا يوجد وصف' : 'No description')}</p>
                    </div>
                    <span class="form-badge">${form.typeText}</span>
                </div>
                <div class="form-card-body">
                    ${form.hasTemplate ? `
                        <div class="form-template-info">
                            <i class="fas fa-paperclip"></i>
                            <span>${form.templateName}</span>
                            <small>${(form.templateSize / 1024).toFixed(2)} KB</small>
                        </div>
                    ` : ''}
                    <div class="form-meta">
                        <span><i class="far fa-calendar"></i> ${new Date(form.createdAt).toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US')}</span>
                        <span><i class="far fa-user"></i> ${form.createdBy}</span>
                        <span><i class="fas fa-database"></i> ${form.dataCount} ${currentLang === 'ar' ? 'سجل' : 'records'}</span>
                    </div>
                </div>
                <div class="form-card-actions">
                    ${form.hasTemplate && form.templateData ? `
                        <button onclick="event.stopPropagation(); downloadTemplate('${form.id}')" class="btn-action btn-download" title="${currentLang === 'ar' ? 'تحميل الملف' : 'Download File'}">
                            <i class="fas fa-download"></i>
                        </button>
                    ` : ''}
                    <button onclick="event.stopPropagation(); viewFormData('${form.id}')" class="btn-action btn-view" title="${currentLang === 'ar' ? 'عرض البيانات' : 'View Data'}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="event.stopPropagation(); deleteForm('${form.id}')" class="btn-action btn-delete" title="${currentLang === 'ar' ? 'حذف' : 'Delete'}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        console.log('✅ تم عرض النماذج');
        
    } catch(e) {
        console.error('❌ خطأ في التحميل:', e);
    }
}

// ==================== Delete Form ====================
function deleteForm(formId) {
    const form = customForms.find(f => f.id === formId);
    if (!form) return;
    
    const confirmMsg = currentLang === 'ar' 
        ? `هل أنت متأكد من حذف النموذج "${form.name}"؟`
        : `Are you sure you want to delete "${form.name}"?`;
    
    if (!confirm(confirmMsg)) return;
    
    try {
        customForms = customForms.filter(f => f.id !== formId);
        localStorage.setItem('customForms', JSON.stringify(customForms));
        
        alert(currentLang === 'ar' ? '✅ تم حذف النموذج بنجاح' : '✅ Form deleted successfully');
        loadForms();
        
    } catch(e) {
        console.error('❌ خطأ في الحذف:', e);
        alert(currentLang === 'ar' ? '❌ فشل الحذف' : '❌ Delete failed');
    }
}

// ==================== View Form Details ====================
function viewFormDetails(formId) {
    const form = customForms.find(f => f.id === formId);
    if (!form) return;
    
    console.log('📋 عرض تفاصيل النموذج:', form);
    // سيتم إضافة وظيفة عرض التفاصيل لاحقاً
}

function viewFormData(formId) {
    const form = customForms.find(f => f.id === formId);
    if (!form) return;
    
    console.log('📊 عرض بيانات النموذج:', form);
    // سيتم إضافة وظيفة عرض البيانات لاحقاً
}

// ==================== Language & Dark Mode ====================
function loadLanguage() {
    currentLang = localStorage.getItem('language') || 'ar';
    applyLanguage();
}

function applyLanguage() {
    const html = document.documentElement;
    if (currentLang === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        document.title = 'Custom Forms - Balsamar General Hospital';
        updateUILanguage('en');
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        document.title = 'النماذج المخصصة - مستشفى بلسمر العام';
        updateUILanguage('ar');
    }
}

function updateUILanguage(lang) {
    const translations = {
        ar: {
            pageTitle: 'نظام النماذج المخصصة',
            pageSubtitle: 'إنشاء وإدارة النماذج المخصصة لجميع أنواع المؤشرات',
            formsLibrary: 'مكتبة النماذج',
            formsLibraryDesc: 'عرض وتصفح جميع النماذج المتاحة',
            addNewForm: 'إضافة نموذج جديد',
            addNewFormDesc: 'إضافة نموذج جديد إلى المكتبة',
            fillForm: 'تعبئة البيانات',
            fillFormDesc: 'تعبئة نموذج موجود بالبيانات',
            viewFilledForms: 'عرض النماذج المعبأة',
            viewFilledFormsDesc: 'عرض جميع النماذج المعبأة'
        },
        en: {
            pageTitle: 'Custom Forms System',
            pageSubtitle: 'Create and manage custom forms for all types of indicators',
            formsLibrary: 'Forms Library',
            formsLibraryDesc: 'View and browse all available forms',
            addNewForm: 'Add New Form',
            addNewFormDesc: 'Add a new form to the library',
            fillForm: 'Fill Data',
            fillFormDesc: 'Fill an existing form with data',
            viewFilledForms: 'View Filled Forms',
            viewFilledFormsDesc: 'View all filled forms'
        }
    };
    
    const t = translations[lang];
    
    // Update page title
    const pageTitleH2 = document.querySelector('.page-title h2');
    if (pageTitleH2) pageTitleH2.textContent = `🎯 ${t.pageTitle}`;
    
    const pageTitleP = document.querySelector('.page-title p');
    if (pageTitleP) pageTitleP.textContent = t.pageSubtitle;
    
    // Update action cards
    const cards = document.querySelectorAll('.action-card');
    if (cards[0]) {
        cards[0].querySelector('h3').textContent = t.formsLibrary;
        cards[0].querySelector('p').textContent = t.formsLibraryDesc;
    }
    if (cards[1]) {
        cards[1].querySelector('h3').textContent = t.addNewForm;
        cards[1].querySelector('p').textContent = t.addNewFormDesc;
    }
    if (cards[2]) {
        cards[2].querySelector('h3').textContent = t.fillForm;
        cards[2].querySelector('p').textContent = t.fillFormDesc;
    }
    if (cards[3]) {
        cards[3].querySelector('h3').textContent = t.viewFilledForms;
        cards[3].querySelector('p').textContent = t.viewFilledFormsDesc;
    }
}

function loadDarkMode() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
}

// ==================== تسجيل الخروج ====================
function logout() {
    const confirmMsg = currentLang === 'ar' 
        ? 'هل أنت متأكد من تسجيل الخروج؟'
        : 'Are you sure you want to logout?';
    
    if (confirm(confirmMsg)) {
        sessionStorage.clear();
        window.location.href = 'forms-login.html';
    }
}

// ==================== تغيير اللغة ====================
function toggleLanguage() {
    console.log('🌐 toggleLanguage called, current:', currentLang);
    // تحديث اللغة من localStorage أولاً
    currentLang = localStorage.getItem('language') || 'ar';
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', currentLang);
    console.log('🌐 Language changed to:', currentLang);
    location.reload();
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// ==================== تصدير الدوال للاستخدام العام ====================
window.logout = logout;
window.toggleLanguage = toggleLanguage;
window.toggleDarkMode = toggleDarkMode;

// ==================== قراءة الملف كـ Base64 ====================
function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            resolve(e.target.result);
        };
        
        reader.onerror = (e) => {
            reject(new Error('فشل قراءة الملف'));
        };
        
        reader.readAsDataURL(file);
    });
}

// ==================== تحميل الملف ====================
window.downloadTemplate = function(formId) {
    console.log('📥 بدء تحميل الملف:', formId);
    
    const form = customForms.find(f => f.id === formId);
    if (!form) {
        alert(currentLang === 'ar' ? '❌ النموذج غير موجود' : '❌ Form not found');
        return;
    }
    
    if (!form.templateData) {
        alert(currentLang === 'ar' ? '❌ الملف غير موجود' : '❌ File not found');
        return;
    }
    
    try {
        // تحميل الملف
        const link = document.createElement('a');
        link.href = form.templateData;
        link.download = form.templateName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('✅ تم تحميل الملف:', form.templateName);
        
    } catch(e) {
        console.error('❌ خطأ في التحميل:', e);
        alert(currentLang === 'ar' 
            ? '❌ فشل تحميل الملف: ' + e.message 
            : '❌ Download failed: ' + e.message
        );
    }
}

// ==================== Fill Form Modal ====================
window.openFillFormModal = function() {
    const modal = document.getElementById('fill-form-modal');
    if (modal) {
        modal.classList.add('active');
        
        // Load years (2026-2030)
        const yearSelect = document.getElementById('fill-year');
        if (yearSelect) {
            yearSelect.innerHTML = '<option value="">-- اختر السنة --</option>';
            // عرض السنوات من 2026 إلى 2030
            for (let i = 2026; i <= 2030; i++) {
                yearSelect.innerHTML += `<option value="${i}">${i}</option>`;
            }
        }
        
        // Load forms
        const formSelect = document.getElementById('select-form');
        if (formSelect) {
            formSelect.innerHTML = '<option value="">-- اختر النموذج --</option>';
            customForms.forEach(form => {
                formSelect.innerHTML += `<option value="${form.id}">${form.name}</option>`;
            });
        }
    }
}

window.closeFillFormModal = function() {
    const modal = document.getElementById('fill-form-modal');
    const form = document.getElementById('fill-form-form');
    
    if (modal) {
        modal.classList.remove('active');
    }
    
    if (form) {
        form.reset();
    }
}

// ==================== Fill Form Data ====================
window.fillFormData = function(event) {
    event.preventDefault();
    
    const formId = document.getElementById('select-form').value;
    const ministerialUsername = document.getElementById('ministerial-username').value.trim();
    const month = document.getElementById('fill-month').value;
    const year = document.getElementById('fill-year').value;
    const file = document.getElementById('fill-file').files[0];
    const notes = document.getElementById('fill-notes').value.trim();
    
    // Validation
    if (!formId) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء اختيار النموذج' : '⚠️ Please select form');
        return;
    }
    
    if (!ministerialUsername) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء إدخال اسم المستخدم الوزاري' : '⚠️ Please enter ministerial username');
        return;
    }
    
    if (!month || !year) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء اختيار الشهر والسنة' : '⚠️ Please select month and year');
        return;
    }
    
    if (!file) {
        alert(currentLang === 'ar' ? '⚠️ الرجاء رفع ملف البيانات' : '⚠️ Please upload data file');
        return;
    }
    
    const form = customForms.find(f => f.id === formId);
    
    const formDataEntry = {
        id: Date.now().toString(),
        formId: formId,
        formName: form.name,
        ministerialUsername: ministerialUsername,
        month: month,
        year: year,
        frequency: form.type,
        department: sessionStorage.getItem('department') || 'غير محدد',
        notes: notes || (currentLang === 'ar' ? 'لا توجد ملاحظات' : 'No notes'),
        hasFile: true,
        fileName: file.name,
        fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        fileType: file.type || 'غير محدد',
        filledDate: Date.now(),
        createdAt: new Date().toISOString(),
        createdBy: sessionStorage.getItem('username') || 'forms',
        status: 'completed'
    };
    
    // 💾 Save file data if exists
    if (file) {
        console.log('📁 قراءة ملف البيانات المعبأة...', file.name);
        console.log('📊 حجم الملف:', (file.size / 1024 / 1024).toFixed(2), 'MB');
        
        // ⚠️ FILE SIZE LIMIT: 5MB
        const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
        
        if (file.size > MAX_FILE_SIZE) {
            alert(currentLang === 'ar' 
                ? '❌ حجم الملف كبير جداً!\n\n🔴 الحد الأقصى: 5 ميجابايت\n📊 حجم ملفك: ' + (file.size / 1024 / 1024).toFixed(2) + ' ميجابايت'
                : '❌ File size too large!\n\n🔴 Maximum: 5 MB\n📊 Your file: ' + (file.size / 1024 / 1024).toFixed(2) + ' MB'
            );
            return;
        }
        
        // Disable submit button and show loading
        const submitBtn = document.querySelector('#fill-form-form button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? 'جاري قراءة الملف...' : 'Reading file...');
        }
        
        const reader = new FileReader();
        
        reader.onerror = function(error) {
            console.error('❌ خطأ في قراءة الملف:', error);
            
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                    (currentLang === 'ar' ? 'حفظ البيانات' : 'Save Data');
            }
            
            alert(currentLang === 'ar' 
                ? '❌ فشل قراءة الملف!\n\nالرجاء المحاولة مرة أخرى.'
                : '❌ Failed to read file!\n\nPlease try again.'
            );
        };
        
        reader.onload = function(e) {
            console.log('✅ تمت قراءة الملف بنجاح');
            formDataEntry.fileData = e.target.result;
            formDataEntry.filledFileUrl = e.target.result; // للتوافق
            console.log('💾 حجم بيانات الملف:', (e.target.result.length / 1024).toFixed(2), 'KB');
            
            // Update button text
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                    (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...');
            }
            
            setTimeout(() => {
                saveFormData(formDataEntry, form);
                
                // Re-enable button
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ البيانات' : 'Save Data');
                }
            }, 100);
        };
        
        console.log('⏳ بدء قراءة الملف...');
        reader.readAsDataURL(file);
    } else {
        saveFormData(formDataEntry, form);
    }
}

// ==================== Save Form Data ====================
function saveFormData(dataEntry, form) {
    formsData.push(dataEntry);
    localStorage.setItem('formsData', JSON.stringify(formsData));
    
    // Also save to FILLED_FORMS for the filled-forms.html page
    let filledForms = JSON.parse(localStorage.getItem('FILLED_FORMS')) || [];
    filledForms.push(dataEntry);
    localStorage.setItem('FILLED_FORMS', JSON.stringify(filledForms));
    
    // Update form data count
    form.dataCount = formsData.filter(d => d.formId === form.id).length;
    customForms = customForms.map(f => f.id === form.id ? form : f);
    localStorage.setItem('customForms', JSON.stringify(customForms));
    
    const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const monthName = monthsAr[parseInt(dataEntry.month) - 1];
    
    alert(currentLang === 'ar' 
        ? '✅ تم حفظ البيانات بنجاح!\n\nالنموذج: ' + form.name + '\nالمستخدم: ' + dataEntry.ministerialUsername + '\nالشهر: ' + monthName + ' ' + dataEntry.year
        : '✅ Data saved successfully!\n\nForm: ' + form.name + '\nUser: ' + dataEntry.ministerialUsername + '\nPeriod: ' + monthName + ' ' + dataEntry.year
    );
    
    closeFillFormModal();
    loadForms();
}

console.log('✅ custom-forms v33.0.0 تم التحميل بنجاح!');
