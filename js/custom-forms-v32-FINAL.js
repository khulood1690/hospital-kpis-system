console.log('🚀 custom-forms v32.0.0 - Final Fix!');

// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms')) || [];

console.log('✅ تم تحميل النماذج:', customForms.length);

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

// ==================== الحل النهائي v32 - بدون FileReader! ====================
function createNewForm(event) {
    console.log('🚀 بدء createNewForm v32.0.0');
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
    
    // بناء الكائن (بدون محتوى الملف!)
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
        createdAt: new Date().toISOString(),
        createdBy: 'Admin',
        dataCount: 0
    };
    
    console.log('📦 الكائن المُنشأ:', newForm);
    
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
}

function loadDarkMode() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', currentLang);
    location.reload();
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

console.log('✅ custom-forms v32.0.0 تم التحميل بنجاح!');
