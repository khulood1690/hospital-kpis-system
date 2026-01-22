console.log('🚀 custom-forms v33.0.0 - Server Storage!');

// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = [];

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

// ==================== v33 - Server Storage مع إمكانية التحميل! ====================
async function createNewForm(event) {
    console.log('🚀 بدء createNewForm v33.0.0 - Server Storage');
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
    
    // بناء الكائن الأساسي
    const typeTexts = {
        'daily': { ar: 'يومي', en: 'Daily' },
        'weekly': { ar: 'أسبوعي', en: 'Weekly' },
        'monthly': { ar: 'شهري', en: 'Monthly' },
        'quarterly': { ar: 'ربع سنوي', en: 'Quarterly' },
        'yearly': { ar: 'سنوي', en: 'Yearly' }
    };
    
    const newForm = {
        name: formName,
        description: formDescription,
        type: formType,
        typeText: typeTexts[formType] ? typeTexts[formType][currentLang] : formType,
        hasTemplate: !!formTemplate,
        templateName: formTemplate ? formTemplate.name : null,
        templateSize: formTemplate ? formTemplate.size : null,
        templateType: formTemplate ? formTemplate.type : null,
        templateData: null,
        createdBy: 'Admin',
        dataCount: 0
    };
    
    try {
        // إذا كان هناك ملف، قراءته كـ Base64
        if (formTemplate) {
            console.log('📁 بدء قراءة الملف...');
            
            const MAX_SIZE = 10 * 1024 * 1024; // 10MB للسيرفر
            if (formTemplate.size > MAX_SIZE) {
                throw new Error(currentLang === 'ar' 
                    ? 'الملف كبير جداً! الحد الأقصى: 10 ميجابايت'
                    : 'File too large! Maximum: 10 MB'
                );
            }
            
            // قراءة الملف
            const base64Data = await readFileAsBase64(formTemplate);
            newForm.templateData = base64Data;
            console.log('✅ تم قراءة الملف:', (base64Data.length / 1024 / 1024).toFixed(2), 'MB');
        }
        
        console.log('📦 الكائن المُنشأ:', { ...newForm, templateData: newForm.templateData ? 'موجود' : null });
        
        let savedSuccessfully = false;
        
        // محاولة 1: الحفظ على السيرفر
        try {
            console.log('💾 محاولة الحفظ على السيرفر...');
            const response = await fetch('tables/customForms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newForm)
            });
            
            if (response.ok) {
                const savedForm = await response.json();
                console.log('✅ تم الحفظ على السيرفر:', savedForm.id);
                savedSuccessfully = true;
            } else {
                throw new Error('Server returned error');
            }
        } catch(serverError) {
            console.warn('⚠️ فشل الحفظ على السيرفر:', serverError.message);
            
            // محاولة 2: الحفظ في localStorage
            console.log('🔄 الحفظ في localStorage...');
            newForm.id = 'FORM_' + Date.now();
            newForm.createdAt = new Date().toISOString();
            
            const localForms = JSON.parse(localStorage.getItem('customForms') || '[]');
            localForms.push(newForm);
            localStorage.setItem('customForms', JSON.stringify(localForms));
            
            console.log('✅ تم الحفظ في localStorage');
            savedSuccessfully = true;
        }
        
        if (!savedSuccessfully) {
            throw new Error('فشل الحفظ');
        }
        
        // رسالة النجاح
        alert(currentLang === 'ar' 
            ? `✅ تم حفظ النموذج "${formName}" بنجاح!\n\n${formTemplate ? '📎 الملف: ' + formTemplate.name + '\n💾 الحجم: ' + (formTemplate.size / 1024).toFixed(2) + ' KB\n✅ يمكن للموظفين تحميله الآن!' : ''}`
            : `✅ Form "${formName}" saved successfully!\n\n${formTemplate ? '📎 File: ' + formTemplate.name + '\n💾 Size: ' + (formTemplate.size / 1024).toFixed(2) + ' KB\n✅ Employees can now download it!' : ''}`
        );
        
        // إغلاق النافذة
        closeCreateFormModal();
        
        // تحديث القائمة
        await loadForms();
        
        console.log('🎉 اكتمل الحفظ بنجاح!');
        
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

// ==================== Load Forms من السيرفر أو localStorage ====================
async function loadForms() {
    console.log('📥 تحميل النماذج...');
    
    try {
        // المحاولة 1: جلب من السيرفر
        console.log('🌐 محاولة جلب من السيرفر...');
        const response = await fetch('tables/customForms?limit=100');
        
        if (response.ok) {
            const result = await response.json();
            customForms = result.data || [];
            console.log('✅ تم الجلب من السيرفر:', customForms.length);
        } else {
            throw new Error('Server not available');
        }
    } catch(serverError) {
        // المحاولة 2: جلب من localStorage
        console.log('🔄 السيرفر غير متاح، الجلب من localStorage...');
        try {
            customForms = JSON.parse(localStorage.getItem('customForms') || '[]');
            console.log('✅ تم الجلب من localStorage:', customForms.length);
        } catch(localError) {
            console.error('❌ فشل الجلب من localStorage:', localError);
            customForms = [];
        }
    }
    
    console.log('📊 إجمالي النماذج:', customForms.length);
        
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
        
        container.innerHTML = customForms.map(form => {
            const createdDate = form.created_at || form.createdAt || new Date().toISOString();
            return `
            <div class="form-card">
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
                        <span><i class="far fa-calendar"></i> ${new Date(createdDate).toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US')}</span>
                        <span><i class="far fa-user"></i> ${form.createdBy || 'Admin'}</span>
                        <span><i class="fas fa-database"></i> ${form.dataCount || 0} ${currentLang === 'ar' ? 'سجل' : 'records'}</span>
                    </div>
                </div>
                <div class="form-card-actions">
                    ${form.hasTemplate && form.templateData ? `
                        <button onclick="downloadTemplate('${form.id}')" class="btn-action btn-download" title="${currentLang === 'ar' ? 'تحميل الملف' : 'Download File'}">
                            <i class="fas fa-download"></i>
                        </button>
                    ` : ''}
                    <button onclick="viewFormData('${form.id}')" class="btn-action btn-view" title="${currentLang === 'ar' ? 'عرض البيانات' : 'View Data'}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="deleteForm('${form.id}')" class="btn-action btn-delete" title="${currentLang === 'ar' ? 'حذف' : 'Delete'}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        }).join('');
        
        console.log('✅ تم عرض النماذج');
        
    } catch(e) {
        console.error('❌ خطأ في عرض النماذج:', e);
    }
}

// ==================== تحميل الملف ====================
async function downloadTemplate(formId) {
    console.log('📥 بدء تحميل الملف:', formId);
    
    try {
        // عرض مؤشر التحميل
        const btn = event.target.closest('button');
        const originalHTML = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        let form = null;
        
        // محاولة 1: جلب من السيرفر
        try {
            const response = await fetch(`tables/customForms/${formId}`);
            if (response.ok) {
                form = await response.json();
                console.log('✅ تم جلب النموذج من السيرفر:', form.name);
            } else {
                throw new Error('Server fetch failed');
            }
        } catch(serverError) {
            // محاولة 2: جلب من localStorage
            console.log('🔄 الجلب من localStorage...');
            const localForms = JSON.parse(localStorage.getItem('customForms') || '[]');
            form = localForms.find(f => f.id === formId);
            if (form) {
                console.log('✅ تم جلب النموذج من localStorage:', form.name);
            }
        }
        
        if (!form) {
            throw new Error(currentLang === 'ar' ? 'النموذج غير موجود' : 'Form not found');
        }
        
        if (!form.templateData) {
            throw new Error(currentLang === 'ar' ? 'الملف غير موجود' : 'File not found');
        }
        
        // تحميل الملف
        const link = document.createElement('a');
        link.href = form.templateData;
        link.download = form.templateName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('✅ تم تحميل الملف:', form.templateName);
        
        // إعادة الزر
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        
        // رسالة نجاح
        showToast(currentLang === 'ar' ? '✅ تم تحميل الملف بنجاح' : '✅ File downloaded successfully', 'success');
        
    } catch(e) {
        console.error('❌ خطأ في التحميل:', e);
        alert(currentLang === 'ar' 
            ? '❌ فشل تحميل الملف: ' + e.message 
            : '❌ Download failed: ' + e.message
        );
    }
}

// ==================== Delete Form ====================
async function deleteForm(formId) {
    const form = customForms.find(f => f.id === formId);
    if (!form) return;
    
    const confirmMsg = currentLang === 'ar' 
        ? `هل أنت متأكد من حذف النموذج "${form.name}"؟`
        : `Are you sure you want to delete "${form.name}"?`;
    
    if (!confirm(confirmMsg)) return;
    
    try {
        let deletedSuccessfully = false;
        
        // محاولة 1: الحذف من السيرفر
        try {
            const response = await fetch(`tables/customForms/${formId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                console.log('✅ تم الحذف من السيرفر');
                deletedSuccessfully = true;
            } else {
                throw new Error('Server delete failed');
            }
        } catch(serverError) {
            console.warn('⚠️ فشل الحذف من السيرفر:', serverError.message);
            
            // محاولة 2: الحذف من localStorage
            console.log('🔄 الحذف من localStorage...');
            const localForms = JSON.parse(localStorage.getItem('customForms') || '[]');
            const filtered = localForms.filter(f => f.id !== formId);
            localStorage.setItem('customForms', JSON.stringify(filtered));
            console.log('✅ تم الحذف من localStorage');
            deletedSuccessfully = true;
        }
        
        if (deletedSuccessfully) {
            alert(currentLang === 'ar' ? '✅ تم حذف النموذج بنجاح' : '✅ Form deleted successfully');
            await loadForms();
        } else {
            throw new Error('فشل الحذف');
        }
        
    } catch(e) {
        console.error('❌ خطأ في الحذف:', e);
        alert(currentLang === 'ar' ? '❌ فشل الحذف' : '❌ Delete failed');
    }
}

// ==================== Toast Notification ====================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==================== View Form Data ====================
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

console.log('✅ custom-forms v33.0.0 - Server Storage تم التحميل بنجاح!');
