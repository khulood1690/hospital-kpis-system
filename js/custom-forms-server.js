console.log('🔥 custom-forms-server.js - Server Storage Version بدأ التحميل!');

// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = []; // سيتم تحميلها من السيرفر
let formsData = []; // سيتم تحميلها من السيرفر

console.log('✅ Global variables initialized (Server mode)');

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', async function() {
    console.log('✅ DOMContentLoaded fired');
    
    await loadFormsFromServer(); // تحميل من السيرفر
    loadLanguage();
    loadDarkMode();
    
    // ⚠️ Bind form submit event
    const createFormForm = document.getElementById('create-form-form');
    if (createFormForm) {
        console.log('✅ create-form-form found, adding event listener');
        createFormForm.addEventListener('submit', function(e) {
            console.log('🎯 Form submitted via event listener');
            e.preventDefault();
            createNewForm(e);
        });
    } else {
        console.error('❌ create-form-form NOT FOUND!');
    }
    
    // ⚠️ Add file size warning on file selection
    const formTemplateInput = document.getElementById('form-template');
    if (formTemplateInput) {
        formTemplateInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const fileSizeMB = (file.size / 1024 / 1024).toFixed(2);
                console.log('📁 تم اختيار ملف:', file.name, '-', fileSizeMB, 'MB');
                
                // ✅ رفع الحد الأقصى إلى 10 MB للسيرفر
                const MAX_SIZE = 10 * 1024 * 1024; // 10MB
                const WARNING_SIZE = 5 * 1024 * 1024; // 5MB warning
                
                if (file.size > MAX_SIZE) {
                    alert(currentLang === 'ar' 
                        ? '❌ الملف كبير جداً!\n\n🔴 الحد الأقصى: 10 ميجابايت\n📊 حجم ملفك: ' + fileSizeMB + ' ميجابايت\n\n💡 الرجاء:\n• ضغط الملف أولاً\n• استخدام Smallpdf.com أو iLovePDF.com\n• تحويل إلى PDF مضغوط\n• تقليل حجم الصور'
                        : '❌ File too large!\n\n🔴 Maximum: 10 MB\n📊 Your file: ' + fileSizeMB + ' MB\n\n💡 Please:\n• Compress the file first\n• Use Smallpdf.com or iLovePDF.com\n• Convert to compressed PDF\n• Reduce image size'
                    );
                    e.target.value = '';
                } else if (file.size > WARNING_SIZE) {
                    console.warn('⚠️ تحذير: الملف كبير نسبياً:', fileSizeMB, 'MB');
                    const warningDiv = document.createElement('div');
                    warningDiv.style.cssText = 'background: #fef3c7; border: 1px solid #f59e0b; padding: 0.75rem; border-radius: 8px; margin-top: 0.5rem; color: #92400e;';
                    warningDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <strong>تحذير:</strong> الملف كبير نسبياً (' + fileSizeMB + ' MB). قد يستغرق وقتاً في الحفظ.';
                    
                    const existingWarning = formTemplateInput.parentElement.querySelector('.file-warning');
                    if (existingWarning) existingWarning.remove();
                    
                    warningDiv.className = 'file-warning';
                    formTemplateInput.parentElement.appendChild(warningDiv);
                } else {
                    console.log('✅ حجم الملف مناسب:', fileSizeMB, 'MB');
                    const existingWarning = formTemplateInput.parentElement.querySelector('.file-warning');
                    if (existingWarning) existingWarning.remove();
                }
            }
        });
    }
    
    console.log('✅ DOMContentLoaded initialization complete');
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

function createNewForm(event) {
    console.log('🎯 تم استدعاء createNewForm!');
    event.preventDefault();
    console.log('✅ تم منع الإرسال الافتراضي');
    
    console.log('📝 بدء إنشاء نموذج جديد...');
    
    const name = document.getElementById('form-name').value.trim();
    const description = document.getElementById('form-description').value.trim();
    const type = document.getElementById('form-type').value;
    const templateFile = document.getElementById('form-template').files[0];
    
    console.log('📊 القيم المدخلة:', { name, description, type, hasFile: !!templateFile });
    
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
    
    // ✅ رفع الحد الأقصى إلى 10 MB للسيرفر
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    
    if (templateFile && templateFile.size > MAX_FILE_SIZE) {
        alert(currentLang === 'ar' 
            ? '❌ حجم الملف كبير جداً!\n\n🔴 الحد الأقصى: 10 ميجابايت\n📊 حجم ملفك: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' ميجابايت\n\n💡 نصائح:\n• قم بضغط الملف أولاً\n• حوّل إلى PDF مضغوط\n• قلل حجم الصور\n• قسّم الملف إلى أجزاء'
            : '❌ File size too large!\n\n🔴 Maximum: 10 MB\n📊 Your file: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' MB\n\n💡 Tips:\n• Compress the file first\n• Convert to compressed PDF\n• Reduce image size\n• Split into parts'
        );
        return;
    }
    
    const newForm = {
        name: name,
        description: description || (currentLang === 'ar' ? 'لا يوجد وصف' : 'No description'),
        type: type,
        typeText: getFormTypeText(type),
        hasTemplate: templateFile ? true : false,
        templateName: templateFile ? templateFile.name : null,
        templateSize: templateFile ? templateFile.size : 0,
        createdBy: sessionStorage.getItem('username') || 'forms',
        dataCount: 0
    };
    
    console.log('📋 بيانات النموذج:', newForm);
    
    // Save template data if exists
    if (templateFile) {
        console.log('📁 قراءة ملف النموذج...', templateFile.name);
        console.log('📊 حجم الملف:', (templateFile.size / 1024 / 1024).toFixed(2), 'MB');
        
        // Disable submit button and show loading
        const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? 'جاري قراءة الملف...' : 'Reading file...');
        }
        
        const reader = new FileReader();
        
        reader.onprogress = function(e) {
            if (e.lengthComputable) {
                const percentComplete = ((e.loaded / e.total) * 100).toFixed(0);
                console.log('📊 تقدم القراءة:', percentComplete + '%');
                
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                        (currentLang === 'ar' ? `جاري القراءة... ${percentComplete}%` : `Reading... ${percentComplete}%`);
                }
            }
        };
        
        reader.onload = async function(e) {
            console.log('✅ تمت قراءة الملف بنجاح');
            
            const fileSizeKB = (e.result.length / 1024).toFixed(2);
            const fileSizeMB = (e.result.length / 1024 / 1024).toFixed(2);
            console.log('💾 حجم بيانات الملف:', fileSizeKB, 'KB (', fileSizeMB, 'MB )');
            
            newForm.templateData = e.result;
            
            // Update button text
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                    (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...');
            }
            
            console.log('🔄 استدعاء saveFormToServer...');
            
            try {
                await saveFormToServer(newForm);
                console.log('✅ تم الحفظ بنجاح');
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
                }
            } catch (error) {
                console.error('❌ خطأ في الحفظ:', error);
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
                }
                
                alert(currentLang === 'ar' 
                    ? '❌ فشل الحفظ!\n\nالخطأ: ' + error.message
                    : '❌ Save failed!\n\nError: ' + error.message
                );
            }
        };
        
        reader.onerror = function(error) {
            console.error('❌ خطأ في قراءة الملف:', error);
            
            const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                    (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
            }
            
            alert(currentLang === 'ar' 
                ? '❌ فشل قراءة ملف النموذج!\n\nالرجاء المحاولة مرة أخرى أو اختيار ملف آخر.'
                : '❌ Failed to read template file!\n\nPlease try again or select another file.'
            );
        };
        
        console.log('⏳ بدء قراءة الملف...');
        reader.readAsDataURL(templateFile);
    } else {
        console.log('ℹ️ لا يوجد ملف نموذج، الحفظ بدون ملف');
        saveFormToServer(newForm);
    }
}

// ==================== Save Form to Server ====================
async function saveFormToServer(form) {
    try {
        console.log('💾 حفظ النموذج على السيرفر...');
        
        const response = await fetch('tables/customForms', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(form)
        });
        
        if (response.ok) {
            const result = await response.json();
            console.log('✅ تم الحفظ على السيرفر:', result);
            
            alert(currentLang === 'ar' 
                ? '✅ تم إضافة النموذج بنجاح!\n\n📄 اسم النموذج: ' + form.name + '\n📋 النوع: ' + form.typeText + '\n' + (form.hasTemplate ? '📎 مع ملف مرفق (' + (form.templateSize / 1024 / 1024).toFixed(2) + ' MB)' : '📝 بدون ملف مرفق')
                : '✅ Form added successfully!\n\n📄 Form name: ' + form.name + '\n📋 Type: ' + form.typeText + '\n' + (form.hasTemplate ? '📎 With attached file (' + (form.templateSize / 1024 / 1024).toFixed(2) + ' MB)' : '📝 Without attached file')
            );
            
            closeCreateFormModal();
            await loadFormsFromServer();
            
            console.log('🎉 تم إضافة النموذج بنجاح!');
        } else {
            throw new Error('Server returned error: ' + response.status);
        }
    } catch (error) {
        console.error('❌ خطأ في حفظ النموذج:', error);
        throw error;
    }
}

// ==================== Load Forms from Server ====================
async function loadFormsFromServer() {
    try {
        console.log('📥 تحميل النماذج من السيرفر...');
        
        const response = await fetch('tables/customForms?limit=100');
        const data = await response.json();
        
        customForms = data.data || [];
        console.log('✅ تم تحميل', customForms.length, 'نموذج من السيرفر');
        
        loadForms();
    } catch (error) {
        console.error('❌ خطأ في تحميل النماذج:', error);
        customForms = [];
        loadForms();
    }
}

// ==================== Display Forms ====================
function loadForms() {
    console.log('📝 تم تحميل النماذج في الذاكرة:', customForms.length);
    
    const container = document.getElementById('forms-list');
    if (!container) {
        console.error('❌ عنصر forms-list غير موجود');
        return;
    }
    
    if (customForms.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #64748b;">
                <i class="fas fa-inbox" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p style="font-size: 1.2rem; margin: 0;">لا توجد نماذج حالياً</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">اضغط على "إضافة نموذج جديد" لبدء إضافة النماذج</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    
    customForms.forEach(form => {
        const formCard = document.createElement('div');
        formCard.className = 'form-card';
        formCard.innerHTML = `
            <div class="form-icon">
                <i class="fas ${getFormIcon(form.type)}"></i>
            </div>
            <div class="form-details">
                <h3>${form.name}</h3>
                <p>${form.description}</p>
                <div class="form-meta">
                    <span><i class="fas fa-clock"></i> ${form.typeText}</span>
                    ${form.hasTemplate ? '<span><i class="fas fa-paperclip"></i> ' + form.templateName + ' (' + (form.templateSize / 1024 / 1024).toFixed(2) + ' MB)</span>' : ''}
                    <span><i class="fas fa-user"></i> ${form.createdBy}</span>
                </div>
            </div>
            <div class="form-actions">
                <button class="btn-icon" onclick="downloadTemplate('${form.id}')" title="تحميل النموذج" ${!form.hasTemplate ? 'disabled' : ''}>
                    <i class="fas fa-download"></i>
                </button>
                <button class="btn-icon" onclick="deleteForm('${form.id}')" title="حذف">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        container.appendChild(formCard);
    });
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

function getFormIcon(type) {
    const icons = {
        'daily': 'fa-calendar-day',
        'weekly': 'fa-calendar-week',
        'monthly': 'fa-calendar-alt',
        'quarterly': 'fa-calendar',
        'yearly': 'fa-calendar-check'
    };
    return icons[type] || 'fa-file-alt';
}

function loadLanguage() {
    // Language functionality
}

function loadDarkMode() {
    // Dark mode functionality
}

// Export functions to window
window.createNewForm = createNewForm;
window.openCreateFormModal = openCreateFormModal;
window.closeCreateFormModal = closeCreateFormModal;
window.loadFormsFromServer = loadFormsFromServer;

console.log('✅ [Custom Forms Server] تم تصدير جميع الدوال إلى window - جاهز للاستخدام!');
