console.log('🔥 custom-forms-fixed-v28.js بدأ التحميل!');

// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms')) || [];
let formsData = JSON.parse(localStorage.getItem('formsData')) || [];

console.log('✅ Global variables initialized:', { currentLang, customFormsCount: customForms.length });

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOMContentLoaded fired');
    
    loadForms();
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
                
                const MAX_SIZE = 2 * 1024 * 1024; // 2MB
                const WARNING_SIZE = 1.5 * 1024 * 1024; // 1.5MB
                
                if (file.size > MAX_SIZE) {
                    alert(currentLang === 'ar' 
                        ? '❌ الملف كبير جداً!\n\n🔴 الحد الأقصى: 2 ميجابايت\n📊 حجم ملفك: ' + fileSizeMB + ' ميجابايت\n\n💡 الرجاء:\n• ضغط الملف أولاً\n• استخدام Smallpdf.com أو iLovePDF.com\n• تحويل إلى PDF مضغوط\n• تقليل حجم الصور'
                        : '❌ File too large!\n\n🔴 Maximum: 2 MB\n📊 Your file: ' + fileSizeMB + ' MB\n\n💡 Please:\n• Compress the file first\n• Use Smallpdf.com or iLovePDF.com\n• Convert to compressed PDF\n• Reduce image size'
                    );
                    // Clear the file input
                    e.target.value = '';
                } else if (file.size > WARNING_SIZE) {
                    console.warn('⚠️ تحذير: الملف كبير نسبياً:', fileSizeMB, 'MB');
                    const warningDiv = document.createElement('div');
                    warningDiv.style.cssText = 'background: #fef3c7; border: 1px solid #f59e0b; padding: 0.75rem; border-radius: 8px; margin-top: 0.5rem; color: #92400e;';
                    warningDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <strong>تحذير:</strong> الملف كبير نسبياً (' + fileSizeMB + ' MB). قد يستغرق وقتاً في الحفظ.';
                    
                    // Remove existing warning if any
                    const existingWarning = formTemplateInput.parentElement.querySelector('.file-warning');
                    if (existingWarning) existingWarning.remove();
                    
                    warningDiv.className = 'file-warning';
                    formTemplateInput.parentElement.appendChild(warningDiv);
                } else {
                    console.log('✅ حجم الملف مناسب:', fileSizeMB, 'MB');
                    // Remove warning if exists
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
    
    // ⚠️ STRICT FILE SIZE LIMIT: 2MB (safe for localStorage after Base64 encoding)
    // 2MB original → ~2.7MB Base64 → Safe for most browsers (5-10MB localStorage limit)
    const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
    
    if (templateFile && templateFile.size > MAX_FILE_SIZE) {
        alert(currentLang === 'ar' 
            ? '❌ حجم الملف كبير جداً!\n\n🔴 الحد الأقصى: 2 ميجابايت\n📊 حجم ملفك: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' ميجابايت\n\n💡 نصائح:\n• قم بضغط الملف أولاً\n• حوّل إلى PDF مضغوط\n• قلل حجم الصور\n• قسّم الملف إلى أجزاء\n\n🌐 استخدم:\n• Smallpdf.com (ضغط PDF)\n• iLovePDF.com (ضغط PDF)'
            : '❌ File size too large!\n\n🔴 Maximum: 2 MB\n📊 Your file: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' MB\n\n💡 Tips:\n• Compress the file first\n• Convert to compressed PDF\n• Reduce image size\n• Split into parts\n\n🌐 Use:\n• Smallpdf.com (PDF compression)\n• iLovePDF.com (PDF compression)'
        );
        return;
    }
    
    const newForm = {
        id: Date.now().toString(),
        name: name,
        description: description || (currentLang === 'ar' ? 'لا يوجد وصف' : 'No description'),
        type: type,
        typeText: getFormTypeText(type),
        hasTemplate: templateFile ? true : false,
        templateName: templateFile ? templateFile.name : null,
        templateSize: templateFile ? templateFile.size : null,
        createdAt: new Date().toISOString(),
        createdBy: sessionStorage.getItem('username') || 'forms',
        dataCount: 0
    };
    
    console.log('📋 بيانات النموذج:', newForm);
    
    // Save template data if exists
    if (templateFile) {
        console.log('📁 قراءة ملف النموذج...', templateFile.name);
        console.log('📊 حجم الملف:', (templateFile.size / 1024 / 1024).toFixed(2), 'MB');
        
        // ⚠️ WARNING: File size approaching limit
        const warningSize = 1.5 * 1024 * 1024; // 1.5MB warning
        if (templateFile.size > warningSize) {
            const shouldContinue = confirm(currentLang === 'ar' 
                ? '⚠️ تحذير: الملف كبير نسبياً!\n\n📊 حجم الملف: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' ميجابايت\n⏱️ قد يستغرق وقتاً في القراءة\n🔴 الحد الأقصى: 2 ميجابايت\n\n✅ هل تريد المتابعة؟\n❌ إلغاء لاختيار ملف أصغر'
                : '⚠️ Warning: File is relatively large!\n\n📊 File size: ' + (templateFile.size / 1024 / 1024).toFixed(2) + ' MB\n⏱️ May take time to read\n🔴 Maximum: 2 MB\n\n✅ Continue?\n❌ Cancel to choose smaller file'
            );
            
            if (!shouldContinue) {
                console.log('❌ المستخدم ألغى رفع الملف الكبير');
                return;
            }
        }
        
        // Disable submit button and show loading
        const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? 'جاري قراءة الملف...' : 'Reading file...');
        }
        
        const reader = new FileReader();
        let isCompleted = false;
        
        // ⏱️ Timeout protection (20 seconds - shorter for faster feedback)
        const timeout = setTimeout(() => {
            if (!isCompleted) {
                console.error('⏱️ انتهت مهلة قراءة الملف (20 ثانية)');
                reader.abort();
                isCompleted = true; // Mark as completed to prevent double alert
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
                }
                
                alert(currentLang === 'ar' 
                    ? '⏱️ انتهت مهلة قراءة الملف (20 ثانية)!\n\n❌ الملف كبير جداً أو المتصفح متوقف\n\n💡 الحل:\n• استخدم ملف أصغر من 3 ميجابايت\n• قم بضغط الملف أولاً\n• حوّل Excel إلى PDF (حجم أصغر)\n• جرّب في متصفح آخر'
                    : '⏱️ File reading timeout (20 seconds)!\n\n❌ File too large or browser frozen\n\n💡 Solution:\n• Use file smaller than 3 MB\n• Compress the file first\n• Convert Excel to PDF (smaller)\n• Try another browser'
                );
            }
        }, 20000); // 20 seconds (reduced from 30)
        
        reader.onerror = function(error) {
            isCompleted = true;
            clearTimeout(timeout);
            console.error('❌ خطأ في قراءة الملف:', error);
            
            // Re-enable button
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
        
        reader.onload = function(e) {
            isCompleted = true;
            clearTimeout(timeout);
            
            console.log('✅ تمت قراءة الملف بنجاح');
            
            const fileSizeKB = (e.result.length / 1024).toFixed(2);
            const fileSizeMB = (e.result.length / 1024 / 1024).toFixed(2);
            console.log('💾 حجم بيانات الملف:', fileSizeKB, 'KB (', fileSizeMB, 'MB )');
            
            // ⚠️ CRITICAL: Check if encoded data is too large for localStorage
            const MAX_SAFE_SIZE = 4 * 1024 * 1024; // 4MB encoded (safe for most browsers)
            
            if (e.result.length > MAX_SAFE_SIZE) {
                console.error('❌ البيانات المشفرة كبيرة جداً:', fileSizeMB, 'MB');
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
                }
                
                alert(currentLang === 'ar' 
                    ? '❌ الملف كبير جداً بعد التشفير!\n\n📊 حجم الملف المشفر: ' + fileSizeMB + ' ميجابايت\n🔴 الحد الأقصى الآمن: 4 ميجابايت\n\n💡 الحل:\n• استخدم ملف أصغر (< 2 MB أصلي)\n• قم بضغط الملف بشكل أكبر\n• حوّل إلى PDF مضغوط'
                    : '❌ File too large after encoding!\n\n📊 Encoded size: ' + fileSizeMB + ' MB\n🔴 Safe maximum: 4 MB\n\n💡 Solution:\n• Use smaller file (< 2 MB original)\n• Compress more\n• Convert to compressed PDF'
                );
                return;
            }
            
            newForm.templateData = e.result;
            
            // Update button text
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                    (currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...');
            }
            
            console.log('🔄 استدعاء saveForm...');
            
            // Use setTimeout to allow UI update
            setTimeout(() => {
                try {
                    saveForm(newForm);
                    console.log('✅ تم استدعاء saveForm بنجاح');
                } catch (error) {
                    console.error('❌ خطأ في استدعاء saveForm:', error);
                    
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
            }, 100);
        };
        
        console.log('⏳ بدء قراءة الملف...');
        reader.readAsDataURL(templateFile);
    } else {
        console.log('ℹ️ لا يوجد ملف نموذج، الحفظ بدون ملف');
        saveForm(newForm);
    }
}

function saveForm(form) {
    try {
        console.log('💾 حفظ النموذج...');
        console.log('📋 معلومات النموذج:', {
            name: form.name,
            hasTemplate: form.hasTemplate,
            templateDataSize: form.templateData ? (form.templateData.length / 1024 / 1024).toFixed(2) + ' MB' : 'N/A'
        });
        
        customForms.push(form);
        console.log('✅ تمت إضافة النموذج إلى المصفوفة');
        
        // Try to save to localStorage
        try {
            console.log('🔄 محاولة الحفظ في localStorage...');
            const jsonData = JSON.stringify(customForms);
            const jsonSizeMB = (jsonData.length / 1024 / 1024).toFixed(2);
            console.log('📊 حجم البيانات الكلي:', jsonSizeMB, 'MB');
            
            localStorage.setItem('customForms', jsonData);
            console.log('✅ تم الحفظ في localStorage بنجاح');
        } catch (storageError) {
            console.error('❌ خطأ في حفظ localStorage:', storageError);
            console.error('❌ نوع الخطأ:', storageError.name);
            console.error('❌ رسالة الخطأ:', storageError.message);
            
            // Remove the form from array immediately
            customForms.pop();
            console.log('🔙 تم إزالة النموذج من المصفوفة');
            
            // If quota exceeded, show clear message
            if (storageError.name === 'QuotaExceededError') {
                alert(currentLang === 'ar' 
                    ? '❌ مساحة التخزين ممتلئة!\n\n🔴 المشكلة: الملف كبير جداً\n\n💡 الحل:\n• استخدم ملف أصغر (< 2 MB)\n• قم بضغط الملف\n• حوّل إلى PDF مضغوط\n• احذف نماذج قديمة لتوفير مساحة'
                    : '❌ Storage quota exceeded!\n\n🔴 Problem: File is too large\n\n💡 Solution:\n• Use smaller file (< 2 MB)\n• Compress the file\n• Convert to compressed PDF\n• Delete old forms to free space'
                );
                throw storageError; // Throw to trigger outer catch
            } else {
                throw storageError;
            }
        }
        
        alert(currentLang === 'ar' 
            ? '✅ تم إضافة النموذج بنجاح!\n\n📄 اسم النموذج: ' + form.name + '\n📋 النوع: ' + form.typeText + '\n' + (form.hasTemplate ? '📎 مع ملف مرفق' : '📝 بدون ملف مرفق')
            : '✅ Form added successfully!\n\n📄 Form name: ' + form.name + '\n📋 Type: ' + form.typeText + '\n' + (form.hasTemplate ? '📎 With attached file' : '📝 Without attached file')
        );
        
        closeCreateFormModal();
        loadForms();
        
        console.log('🎉 تم إضافة النموذج بنجاح!');
    } catch (error) {
        console.error('❌ خطأ في حفظ النموذج:', error);
        
        // Re-enable button on error
        const submitBtn = document.querySelector('#create-form-form button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                (currentLang === 'ar' ? 'حفظ النموذج' : 'Save Form');
        }
        
        alert(currentLang === 'ar' 
            ? '❌ فشل حفظ النموذج!\n\nالخطأ: ' + error.message + '\n\n💡 حاول:\n• استخدام ملف أصغر\n• ضغط الملف\n• حذف نماذج قديمة'
            : '❌ Failed to save form!\n\nError: ' + error.message + '\n\n💡 Try:\n• Use smaller file\n• Compress file\n• Delete old forms'
        );
        
        // Remove the form from array if save failed
        customForms.pop();
        
        alert(currentLang === 'ar' 
            ? '❌ فشل حفظ النموذج!\n\nالخطأ: ' + error.message + '\n\nالرجاء المحاولة مرة أخرى.'
            : '❌ Failed to save form!\n\nError: ' + error.message + '\n\nPlease try again.'
        );
    }
}

function getFormTypeText(type) {
    const typesAr = {
        'monthly': 'شهري',
        'quarterly': 'ربع سنوي',
        'semi-annual': 'نصف سنوي',
        'annual': 'سنوي',
        'custom': 'مخصص'
    };
    
    const typesEn = {
        'monthly': 'Monthly',
        'quarterly': 'Quarterly',
        'semi-annual': 'Semi-Annual',
        'annual': 'Annual',
        'custom': 'Custom'
    };
    
    return currentLang === 'ar' ? (typesAr[type] || type) : (typesEn[type] || type);
}

function getFileIcon(fileName) {
    if (!fileName) return 'fas fa-file';
    
    const name = fileName.toLowerCase();
    if (name.endsWith('.pdf')) return 'fas fa-file-pdf';
    if (name.endsWith('.xlsx') || name.endsWith('.xls')) return 'fas fa-file-excel';
    if (name.endsWith('.doc') || name.endsWith('.docx')) return 'fas fa-file-word';
    if (name.endsWith('.csv')) return 'fas fa-file-csv';
    if (name.endsWith('.txt')) return 'fas fa-file-alt';
    return 'fas fa-file';
}

// ==================== Fill Form Modal ====================
function openFillFormModal() {
    if (customForms.length === 0) {
        alert(currentLang === 'ar' 
            ? '⚠️ لا توجد نماذج متاحة\n\nالرجاء إضافة نموذج أولاً'
            : '⚠️ No forms available\n\nPlease add a form first'
        );
        return;
    }
    
    // Populate forms dropdown
    const selectForm = document.getElementById('select-form');
    if (!selectForm) {
        console.error('❌ عنصر select-form غير موجود');
        return;
    }
    selectForm.innerHTML = currentLang === 'ar' 
        ? '<option value="">-- اختر النموذج --</option>'
        : '<option value="">-- Select Form --</option>';
    
    customForms.forEach(form => {
        const option = document.createElement('option');
        option.value = form.id;
        option.textContent = form.name + ' (' + form.typeText + ')';
        selectForm.appendChild(option);
    });
    
    // Populate years dropdown (current year to +10 years)
    const yearSelect = document.getElementById('fill-year');
    const currentYear = new Date().getFullYear();
    yearSelect.innerHTML = currentLang === 'ar' 
        ? '<option value="">-- اختر السنة --</option>'
        : '<option value="">-- Select Year --</option>';
    
    for (let year = currentYear + 10; year >= currentYear; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }
    
    const modal = document.getElementById('fill-form-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeFillFormModal() {
    const modal = document.getElementById('fill-form-modal');
    const form = document.getElementById('fill-form-form');
    const info = document.getElementById('form-template-info');
    
    if (modal) {
        modal.classList.remove('active');
    }
    
    if (form) {
        form.reset();
    }
    
    if (info) {
        info.style.display = 'none';
    }
}

function loadFormTemplate() {
    const formId = document.getElementById('select-form').value;
    const form = customForms.find(f => f.id === formId);
    
    if (form && form.hasTemplate) {
        document.getElementById('form-template-info').style.display = 'block';
        document.getElementById('template-name').textContent = form.templateName;
        
        // Set correct icon based on file type
        const icon = document.getElementById('template-icon');
        const fileName = form.templateName.toLowerCase();
        if (fileName.endsWith('.pdf')) {
            icon.className = 'fas fa-file-pdf';
        } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
            icon.className = 'fas fa-file-excel';
        } else if (fileName.endsWith('.doc') || fileName.endsWith('.docx')) {
            icon.className = 'fas fa-file-word';
        } else {
            icon.className = 'fas fa-file';
        }
    } else {
        document.getElementById('form-template-info').style.display = 'none';
    }
}

function downloadTemplate() {
    const formId = document.getElementById('select-form').value;
    
    console.log('🔍 محاولة تحميل النموذج - ID:', formId);
    console.log('📋 جميع النماذج المتاحة:', customForms);
    
    if (!formId) {
        alert(currentLang === 'ar' 
            ? '⚠️ الرجاء اختيار نموذج أولاً'
            : '⚠️ Please select a form first'
        );
        return;
    }
    
    const form = customForms.find(f => f.id === formId);
    
    console.log('🎯 النموذج المحدد:', form);
    
    if (!form) {
        alert(currentLang === 'ar' 
            ? '❌ النموذج غير موجود!\n\nالرجاء تحديث الصفحة والمحاولة مرة أخرى'
            : '❌ Form not found!\n\nPlease refresh the page and try again'
        );
        return;
    }
    
    console.log('📄 معلومات النموذج:', {
        name: form.name,
        hasTemplate: form.hasTemplate,
        templateName: form.templateName,
        templateDataSize: form.templateData?.length || 0
    });
    
    if (!form.hasTemplate) {
        alert(currentLang === 'ar' 
            ? '⚠️ هذا النموذج لا يحتوي على ملف مرفق\n\nتم إنشاء هذا النموذج بدون رفع ملف.\nيمكنك تعبئة البيانات مباشرة ورفع ملفك الخاص.'
            : '⚠️ This form has no attached file\n\nThis form was created without uploading a file.\nYou can fill the data directly and upload your own file.'
        );
        return;
    }
    
    if (!form.templateData) {
        alert(currentLang === 'ar' 
            ? '❌ بيانات الملف غير متوفرة\n\nيبدو أن هناك مشكلة في بيانات الملف المحفوظة.\nالرجاء الاتصال بالمسؤول.'
            : '❌ Template data not available\n\nThere seems to be an issue with the saved file data.\nPlease contact the administrator.'
        );
        return;
    }
    
    try {
        console.log('📥 بدء عملية التحميل...');
        
        const link = document.createElement('a');
        link.href = form.templateData;
        link.download = form.templateName || 'template.pdf';
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        
        // Remove after a short delay
        setTimeout(() => {
            document.body.removeChild(link);
        }, 100);
        
        console.log('✅ تم التحميل بنجاح:', form.templateName);
        
        alert(currentLang === 'ar' 
            ? '✅ تم تحميل النموذج بنجاح!\n\n📄 اسم الملف: ' + form.templateName + '\n\n💡 قم بتعبئة النموذج ثم ارفعه مرة أخرى'
            : '✅ Template downloaded successfully!\n\n📄 File name: ' + form.templateName + '\n\n💡 Fill the form then upload it again'
        );
    } catch (error) {
        console.error('❌ خطأ في التحميل:', error);
        alert(currentLang === 'ar' 
            ? '❌ حدث خطأ أثناء تحميل الملف!\n\nالخطأ: ' + error.message + '\n\nالرجاء المحاولة مرة أخرى أو الاتصال بالدعم الفني'
            : '❌ Error downloading file!\n\nError: ' + error.message + '\n\nPlease try again or contact technical support'
        );
    }
}

function fillFormData(event) {
    event.preventDefault();
    
    const formId = document.getElementById('select-form').value;
    const ministerialUsername = document.getElementById('ministerial-username').value.trim();
    const month = document.getElementById('fill-month').value;
    const year = document.getElementById('fill-year').value;
    const file = document.getElementById('fill-file').files[0];
    const notes = document.getElementById('fill-notes').value.trim();
    
    const form = customForms.find(f => f.id === formId);
    
    const formDataEntry = {
        id: Date.now().toString(),
        formId: formId,
        formName: form.name,
        ministerialUsername: ministerialUsername,
        month: month,
        year: year,
        frequency: form.type,
        notes: notes || (currentLang === 'ar' ? 'لا توجد ملاحظات' : 'No notes'),
        hasFile: file ? true : false,
        fileName: file ? file.name : null,
        fileSize: file ? file.size : null,
        fileType: file ? file.type : null,
        filledDate: Date.now(),
        createdAt: new Date().toISOString(),
        createdBy: sessionStorage.getItem('username') || 'forms'
    };
    
    // 💾 Save file data if exists
    if (file) {
        console.log('📁 قراءة ملف البيانات المعبأة...', file.name);
        console.log('📊 حجم الملف:', (file.size / 1024 / 1024).toFixed(2), 'MB');
        
        // ⚠️ STRICT FILE SIZE LIMIT: 2MB (safe for localStorage after Base64 encoding)
        const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
        
        if (file.size > MAX_FILE_SIZE) {
            alert(currentLang === 'ar' 
                ? '❌ حجم الملف كبير جداً!\n\n🔴 الحد الأقصى: 2 ميجابايت\n📊 حجم ملفك: ' + (file.size / 1024 / 1024).toFixed(2) + ' ميجابايت\n\n💡 نصائح:\n• قم بضغط الملف أولاً\n• حوّل إلى PDF مضغوط\n• قلل حجم الصور\n• قسّم الملف إلى أجزاء'
                : '❌ File size too large!\n\n🔴 Maximum: 2 MB\n📊 Your file: ' + (file.size / 1024 / 1024).toFixed(2) + ' MB\n\n💡 Tips:\n• Compress the file first\n• Convert to compressed PDF\n• Reduce image size\n• Split into parts'
            );
            return;
        }
        
        // ⚠️ WARNING: File size approaching limit
        const warningSize = 1.5 * 1024 * 1024; // 1.5MB warning
        if (file.size > warningSize) {
            const shouldContinue = confirm(currentLang === 'ar' 
                ? '⚠️ تحذير: الملف كبير نسبياً!\n\n📊 حجم الملف: ' + (file.size / 1024 / 1024).toFixed(2) + ' ميجابايت\n⏱️ قد يستغرق وقتاً\n🔴 الحد الأقصى: 2 ميجابايت\n\n✅ هل تريد المتابعة؟\n❌ إلغاء لاختيار ملف أصغر'
                : '⚠️ Warning: File is relatively large!\n\n📊 File size: ' + (file.size / 1024 / 1024).toFixed(2) + ' MB\n⏱️ May take time\n🔴 Maximum: 2 MB\n\n✅ Continue?\n❌ Cancel to choose smaller file'
            );
            
            if (!shouldContinue) {
                console.log('❌ المستخدم ألغى رفع الملف الكبير');
                return;
            }
        }
        
        // Disable submit button and show loading
        const submitBtn = document.querySelector('#fill-form-form button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + 
                (currentLang === 'ar' ? 'جاري قراءة الملف...' : 'Reading file...');
        }
        
        const reader = new FileReader();
        let isCompleted = false;
        
        // ⏱️ Timeout protection (20 seconds)
        const timeout = setTimeout(() => {
            if (!isCompleted) {
                console.error('⏱️ انتهت مهلة قراءة الملف (20 ثانية)');
                reader.abort();
                isCompleted = true;
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-save"></i> ' + 
                        (currentLang === 'ar' ? 'حفظ البيانات' : 'Save Data');
                }
                
                alert(currentLang === 'ar' 
                    ? '⏱️ انتهت مهلة قراءة الملف (20 ثانية)!\n\n❌ الملف كبير جداً\n\n💡 الحل:\n• استخدم ملف أصغر من 2 ميجابايت\n• قم بضغط الملف أولاً\n• حوّل Excel إلى PDF'
                    : '⏱️ File reading timeout (20 seconds)!\n\n❌ File too large\n\n💡 Solution:\n• Use file smaller than 2 MB\n• Compress the file first\n• Convert Excel to PDF'
                );
            }
        }, 20000);
        
        reader.onerror = function(error) {
            isCompleted = true;
            clearTimeout(timeout);
            console.error('❌ خطأ في قراءة الملف:', error);
            
            // Re-enable button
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
        
        reader.onload = function(e) {
            isCompleted = true;
            clearTimeout(timeout);
            
            console.log('✅ تمت قراءة الملف بنجاح');
            formDataEntry.fileData = e.result;
            console.log('💾 حجم بيانات الملف:', (e.result.length / 1024).toFixed(2), 'KB');
            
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

// ==================== Display Forms ====================
function loadForms() {
    // Do not display forms on the main custom-forms.html page
    // Forms should only be displayed in forms-library.html
    console.log('📝 تم تحميل النماذج في الذاكرة:', customForms.length);
    // Container is hidden by default - no need to display forms here
}

function showAllForms() {
    loadForms();
    window.scrollTo({ top: document.getElementById('forms-container').offsetTop - 100, behavior: 'smooth' });
}

function viewFormData(formId) {
    const form = customForms.find(f => f.id === formId);
    const data = formsData.filter(d => d.formId === formId);
    
    if (data.length === 0) {
        alert(currentLang === 'ar' 
            ? '⚠️ لا توجد بيانات محفوظة لهذا النموذج'
            : '⚠️ No data saved for this form'
        );
        return;
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.style.zIndex = '10000';
    
    let dataHTML = '';
    data.forEach((entry, index) => {
        const entryDate = new Date(entry.createdAt).toLocaleString(currentLang === 'ar' ? 'ar-SA' : 'en-US');
        const fileIcon = getFileIcon(entry.fileName);
        const fileSize = entry.fileSize ? formatFileSize(entry.fileSize) : '';
        
        // File preview and actions
        let fileSection = '';
        if (entry.hasFile) {
            const canPreview = canPreviewFile(entry.fileName);
            fileSection = `
                <div style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); padding: 1rem; border-radius: 10px; margin-top: 1rem; border: 2px solid #3b82f6;">
                    <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                        <i class="${fileIcon}" style="font-size: 2rem; color: #3b82f6;"></i>
                        <div style="flex: 1;">
                            <p style="margin: 0; font-weight: 600; color: #1e3a8a;">${entry.fileName}</p>
                            <p style="margin: 0; font-size: 0.85rem; color: #64748b;">${fileSize}</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        <button onclick="downloadFormFile('${entry.id}')" class="btn-primary" style="flex: 1; min-width: 150px; padding: 0.6rem 1rem; background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%); border: none; color: white; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.3s;">
                            <i class="fas fa-download"></i> ${currentLang === 'ar' ? 'تحميل الملف' : 'Download File'}
                        </button>
                        ${canPreview ? `
                            <button onclick="previewFormFile('${entry.id}')" class="btn-secondary" style="flex: 1; min-width: 150px; padding: 0.6rem 1rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border: none; color: white; border-radius: 8px; cursor: pointer; font-size: 0.9rem; transition: all 0.3s;">
                                <i class="fas fa-eye"></i> ${currentLang === 'ar' ? 'معاينة الملف' : 'Preview File'}
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }
        
        dataHTML += `
            <div style="background: linear-gradient(to right, #ffffff 0%, #f8fafc 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem; border-right: 5px solid #3b82f6; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 2px solid #e2e8f0;">
                    <h4 style="color: #1e3a8a; margin: 0; font-size: 1.1rem;">
                        <i class="fas fa-file-alt"></i> ${currentLang === 'ar' ? 'السجل' : 'Entry'} #${index + 1}
                    </h4>
                    <span style="background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem;">
                        <i class="fas fa-user"></i> ${entry.createdBy}
                    </span>
                </div>
                
                <div style="display: grid; gap: 0.75rem;">
                    <div style="display: flex; align-items: start; gap: 0.5rem;">
                        <i class="fas fa-calendar-alt" style="color: #3b82f6; margin-top: 0.2rem;"></i>
                        <div>
                            <strong style="color: #475569;">${currentLang === 'ar' ? 'الفترة:' : 'Period:'}</strong>
                            <span style="color: #1e293b; margin-right: 0.5rem;">${entry.period}</span>
                        </div>
                    </div>
                    
                    ${entry.data && entry.data !== 'تم رفع ملف' && entry.data !== 'File uploaded' ? `
                        <div style="display: flex; align-items: start; gap: 0.5rem;">
                            <i class="fas fa-database" style="color: #10b981; margin-top: 0.2rem;"></i>
                            <div style="flex: 1;">
                                <strong style="color: #475569;">${currentLang === 'ar' ? 'البيانات:' : 'Data:'}</strong>
                                <p style="margin: 0.25rem 0 0 0; color: #1e293b; background: #f1f5f9; padding: 0.5rem; border-radius: 6px; white-space: pre-wrap;">${entry.data}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    ${entry.notes && entry.notes !== 'لا توجد ملاحظات' && entry.notes !== 'No notes' ? `
                        <div style="display: flex; align-items: start; gap: 0.5rem;">
                            <i class="fas fa-sticky-note" style="color: #f59e0b; margin-top: 0.2rem;"></i>
                            <div style="flex: 1;">
                                <strong style="color: #475569;">${currentLang === 'ar' ? 'الملاحظات:' : 'Notes:'}</strong>
                                <p style="margin: 0.25rem 0 0 0; color: #1e293b; background: #fef3c7; padding: 0.5rem; border-radius: 6px; white-space: pre-wrap;">${entry.notes}</p>
                            </div>
                        </div>
                    ` : ''}
                    
                    <div style="display: flex; align-items: center; gap: 0.5rem; color: #64748b; font-size: 0.9rem; margin-top: 0.5rem;">
                        <i class="fas fa-clock"></i>
                        <span>${entryDate}</span>
                    </div>
                </div>
                
                ${fileSection}
            </div>
        `;
    });
    
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content" style="max-width: 900px; max-height: 85vh; overflow-y: auto;">
            <div class="modal-header" style="background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 1.5rem; border-radius: 15px 15px 0 0;">
                <h2 style="margin: 0; display: flex; align-items: center; gap: 0.75rem;">
                    <i class="fas fa-database"></i> 
                    <span>${currentLang === 'ar' ? 'بيانات النموذج:' : 'Form Data:'} ${form.name}</span>
                </h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()" style="background: rgba(255,255,255,0.2); border: none; color: white; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1.2rem; transition: all 0.3s;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body" style="padding: 1.5rem;">
                ${dataHTML}
                <div style="text-align: center; padding: 1rem; background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); border-radius: 10px; margin-top: 1rem;">
                    <p style="margin: 0; color: #0369a1; font-size: 1.1rem; font-weight: 600;">
                        <i class="fas fa-chart-bar"></i> ${currentLang === 'ar' ? 'إجمالي السجلات:' : 'Total Entries:'} <span style="color: #1e3a8a; font-size: 1.3rem;">${data.length}</span>
                    </p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function downloadFormFile(entryId) {
    console.log('🔽 محاولة تحميل الملف:', entryId);
    
    const entry = formsData.find(d => d.id === entryId);
    console.log('📄 السجل:', entry);
    
    if (!entry) {
        console.error('❌ لم يتم العثور على السجل');
        alert(currentLang === 'ar' 
            ? '❌ لم يتم العثور على السجل!'
            : '❌ Record not found!'
        );
        return;
    }
    
    if (!entry.hasFile) {
        console.error('❌ لا يوجد ملف مرفق');
        alert(currentLang === 'ar' 
            ? '❌ لا يوجد ملف مرفق!'
            : '❌ No file attached!'
        );
        return;
    }
    
    if (!entry.fileData) {
        console.error('❌ بيانات الملف غير متوفرة');
        alert(currentLang === 'ar' 
            ? '❌ بيانات الملف غير متوفرة!'
            : '❌ File data not available!'
        );
        return;
    }
    
    try {
        // إنشاء رابط التحميل
        const link = document.createElement('a');
        link.href = entry.fileData;
        link.download = entry.fileName || 'file';
        link.style.display = 'none';
        
        // إضافة الرابط للصفحة
        document.body.appendChild(link);
        
        // النقر على الرابط
        link.click();
        
        // إزالة الرابط بعد قليل
        setTimeout(() => {
            document.body.removeChild(link);
        }, 100);
        
        console.log('✅ تم بدء التحميل');
        
        // عرض رسالة نجاح
        setTimeout(() => {
            alert(currentLang === 'ar' 
                ? '✅ تم بدء تحميل الملف!'
                : '✅ File download started!'
            );
        }, 200);
        
    } catch (error) {
        console.error('❌ خطأ في التحميل:', error);
        alert(currentLang === 'ar' 
            ? '❌ حدث خطأ أثناء تحميل الملف!'
            : '❌ Error downloading file!'
        );
    }
}

// Helper function to get file icon based on file extension
function getFileIcon(fileName) {
    if (!fileName) return 'fas fa-file';
    
    const ext = fileName.split('.').pop().toLowerCase();
    const iconMap = {
        'pdf': 'fas fa-file-pdf',
        'xlsx': 'fas fa-file-excel',
        'xls': 'fas fa-file-excel',
        'csv': 'fas fa-file-csv',
        'doc': 'fas fa-file-word',
        'docx': 'fas fa-file-word',
        'jpg': 'fas fa-file-image',
        'jpeg': 'fas fa-file-image',
        'png': 'fas fa-file-image',
        'gif': 'fas fa-file-image',
        'zip': 'fas fa-file-archive',
        'rar': 'fas fa-file-archive',
        '7z': 'fas fa-file-archive',
        'txt': 'fas fa-file-alt',
        'json': 'fas fa-file-code',
        'xml': 'fas fa-file-code'
    };
    
    return iconMap[ext] || 'fas fa-file';
}

// Helper function to format file size
function formatFileSize(bytes) {
    if (!bytes) return '';
    
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// Helper function to check if file can be previewed
function canPreviewFile(fileName) {
    if (!fileName) return false;
    
    const ext = fileName.split('.').pop().toLowerCase();
    const previewableExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'txt'];
    
    return previewableExtensions.includes(ext);
}

// Function to preview file in modal
function previewFormFile(entryId) {
    const entry = formsData.find(d => d.id === entryId);
    
    if (!entry || !entry.hasFile || !entry.fileData) {
        alert(currentLang === 'ar' 
            ? '❌ لم يتم العثور على الملف!'
            : '❌ File not found!'
        );
        return;
    }
    
    const ext = entry.fileName.split('.').pop().toLowerCase();
    
    // Create preview modal
    const previewModal = document.createElement('div');
    previewModal.className = 'modal active';
    previewModal.style.zIndex = '10001';
    
    let previewContent = '';
    
    if (ext === 'pdf') {
        previewContent = `
            <iframe src="${entry.fileData}" style="width: 100%; height: 70vh; border: none; border-radius: 10px;"></iframe>
        `;
    } else if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) {
        previewContent = `
            <div style="text-align: center; padding: 1rem;">
                <img src="${entry.fileData}" alt="${entry.fileName}" style="max-width: 100%; max-height: 70vh; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            </div>
        `;
    } else if (ext === 'txt') {
        // Decode base64 text content
        const base64Content = entry.fileData.split(',')[1];
        const textContent = atob(base64Content);
        previewContent = `
            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 10px; max-height: 70vh; overflow-y: auto;">
                <pre style="margin: 0; white-space: pre-wrap; word-wrap: break-word; font-family: 'Courier New', monospace; color: #1e293b;">${textContent}</pre>
            </div>
        `;
    }
    
    previewModal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content" style="max-width: 1000px; max-height: 90vh;">
            <div class="modal-header" style="background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 1.5rem;">
                <h2 style="margin: 0; display: flex; align-items: center; gap: 0.75rem;">
                    <i class="${getFileIcon(entry.fileName)}"></i>
                    <span>${currentLang === 'ar' ? 'معاينة:' : 'Preview:'} ${entry.fileName}</span>
                </h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()" style="background: rgba(255,255,255,0.2); border: none; color: white; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1.2rem;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body" style="padding: 1.5rem;">
                ${previewContent}
                <div style="text-align: center; margin-top: 1.5rem;">
                    <button onclick="downloadFormFile('${entryId}')" class="btn-primary" style="padding: 0.75rem 2rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border: none; color: white; border-radius: 10px; cursor: pointer; font-size: 1rem;">
                        <i class="fas fa-download"></i> ${currentLang === 'ar' ? 'تحميل الملف' : 'Download File'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(previewModal);
}

function deleteForm(formId) {
    const form = customForms.find(f => f.id === formId);
    
    const confirmMsg = currentLang === 'ar' 
        ? `⚠️ هل أنت متأكد من حذف النموذج؟\n\nاسم النموذج: ${form.name}\n\nسيتم حذف جميع البيانات المرتبطة بهذا النموذج!`
        : `⚠️ Are you sure you want to delete this form?\n\nForm name: ${form.name}\n\nAll data associated with this form will be deleted!`;
    
    if (confirm(confirmMsg)) {
        // Delete form
        customForms = customForms.filter(f => f.id !== formId);
        localStorage.setItem('customForms', JSON.stringify(customForms));
        
        // Delete associated data
        formsData = formsData.filter(d => d.formId !== formId);
        localStorage.setItem('formsData', JSON.stringify(formsData));
        
        alert(currentLang === 'ar' 
            ? '✅ تم حذف النموذج بنجاح!'
            : '✅ Form deleted successfully!'
        );
        
        loadForms();
    }
}

// ==================== Language ====================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('customFormsLanguage', currentLang);
    
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    translatePage();
    loadForms();
}

function loadLanguage() {
    const savedLang = localStorage.getItem('customFormsLanguage');
    if (savedLang) {
        currentLang = savedLang;
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        translatePage();
    }
}

function translatePage() {
    // Header
    document.querySelector('.header-title h1').innerHTML = currentLang === 'ar' 
        ? '<i class="fas fa-file-alt"></i> النماذج المخصصة'
        : '<i class="fas fa-file-alt"></i> Custom Forms';
    
    document.querySelector('.header-title p').textContent = currentLang === 'ar' 
        ? 'مستشفى بلسمر العام'
        : 'Balsamer General Hospital';
    
    // Header buttons
    document.getElementById('language-toggle').title = currentLang === 'ar' 
        ? 'تغيير اللغة / Change Language'
        : 'Change Language / تغيير اللغة';
    
    document.getElementById('logout-btn').title = currentLang === 'ar' 
        ? 'تسجيل الخروج'
        : 'Logout';
    
    // Dark Mode button
    updateDarkModeButton();
    
    // Page Title
    document.querySelector('.page-title h2').textContent = currentLang === 'ar' 
        ? '🎯 نظام النماذج المخصصة'
        : '🎯 Custom Forms System';
    
    document.querySelector('.page-title p').textContent = currentLang === 'ar' 
        ? 'إنشاء وإدارة النماذج المخصصة لجميع أنواع المؤشرات'
        : 'Create and manage custom forms for all types of indicators';
    
    // Action Cards
    const actionCards = document.querySelectorAll('.action-card');
    if (actionCards.length >= 3) {
        // Card 1: Add New Form
        actionCards[0].querySelector('h3').textContent = currentLang === 'ar' 
            ? 'إضافة نموذج جديد'
            : 'Add New Form';
        actionCards[0].querySelector('p').textContent = currentLang === 'ar' 
            ? 'إنشاء نموذج مخصص لأي مؤشر (سنوي، نصف سنوي، ربع سنوي، شهري)'
            : 'Create a custom form for any indicator (annual, semi-annual, quarterly, monthly)';
        
        // Card 2: Fill Data
        actionCards[1].querySelector('h3').textContent = currentLang === 'ar' 
            ? 'تعبئة البيانات'
            : 'Fill Data';
        actionCards[1].querySelector('p').textContent = currentLang === 'ar' 
            ? 'تعبئة البيانات في النماذج المخصصة المتاحة'
            : 'Fill data in available custom forms';
        
        // Card 3: View All Forms
        actionCards[2].querySelector('h3').textContent = currentLang === 'ar' 
            ? 'عرض جميع النماذج'
            : 'View All Forms';
        actionCards[2].querySelector('p').textContent = currentLang === 'ar' 
            ? 'استعراض وإدارة جميع النماذج والبيانات المحفوظة'
            : 'Browse and manage all saved forms and data';
    }
    
    // Translate Modals
    translateModals();
}

function translateModals() {
    // Create Form Modal
    const createModalTitle = document.querySelector('#create-form-modal .modal-title');
    if (createModalTitle) {
        createModalTitle.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-plus-circle"></i> إضافة نموذج جديد'
            : '<i class="fas fa-plus-circle"></i> Add New Form';
    }
    
    // Create Form Labels
    const formNameLabel = document.querySelector('label[for="form-name"]');
    if (formNameLabel) {
        formNameLabel.innerHTML = currentLang === 'ar' 
            ? 'اسم النموذج <span class="required">*</span>'
            : 'Form Name <span class="required">*</span>';
    }
    
    const formNameInput = document.getElementById('form-name');
    if (formNameInput) {
        formNameInput.placeholder = currentLang === 'ar' 
            ? 'مثال: مؤشرات الأداء السنوية'
            : 'Example: Annual Performance Indicators';
    }
    
    const formDescLabel = document.querySelector('label[for="form-description"]');
    if (formDescLabel) {
        formDescLabel.textContent = currentLang === 'ar' 
            ? 'وصف النموذج'
            : 'Form Description';
    }
    
    const formDescInput = document.getElementById('form-description');
    if (formDescInput) {
        formDescInput.placeholder = currentLang === 'ar' 
            ? 'وصف تفصيلي للنموذج...'
            : 'Detailed form description...';
    }
    
    const formTypeLabel = document.querySelector('label[for="form-type"]');
    if (formTypeLabel) {
        formTypeLabel.innerHTML = currentLang === 'ar' 
            ? 'نوع التكرار <span class="required">*</span>'
            : 'Recurrence Type <span class="required">*</span>';
    }
    
    const formTypeSelect = document.getElementById('form-type');
    if (formTypeSelect) {
        formTypeSelect.innerHTML = currentLang === 'ar' 
            ? `<option value="">-- اختر نوع التكرار --</option>
               <option value="monthly">شهري</option>
               <option value="quarterly">ربع سنوي</option>
               <option value="semi-annual">نصف سنوي</option>
               <option value="annual">سنوي</option>
               <option value="custom">مخصص</option>`
            : `<option value="">-- Select Recurrence Type --</option>
               <option value="monthly">Monthly</option>
               <option value="quarterly">Quarterly</option>
               <option value="semi-annual">Semi-Annual</option>
               <option value="annual">Annual</option>
               <option value="custom">Custom</option>`;
    }
    
    const formTemplateLabel = document.querySelector('label[for="form-template"]');
    if (formTemplateLabel) {
        formTemplateLabel.textContent = currentLang === 'ar' 
            ? 'رفع نموذج (اختياري)'
            : 'Upload Template (Optional)';
    }
    
    const formTemplateHint = document.querySelector('#create-form-modal small');
    if (formTemplateHint) {
        formTemplateHint.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-info-circle"></i> يمكنك رفع نموذج PDF أو Excel لمساعدة المستخدمين'
            : '<i class="fas fa-info-circle"></i> You can upload a PDF or Excel template to help users';
    }
    
    // Create Form Buttons
    const createFormBtn = document.querySelector('#create-form-form .btn-primary');
    if (createFormBtn) {
        createFormBtn.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-save"></i> حفظ النموذج'
            : '<i class="fas fa-save"></i> Save Form';
    }
    
    const createCancelBtn = document.querySelector('#create-form-modal .btn-secondary');
    if (createCancelBtn) {
        createCancelBtn.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-times"></i> إلغاء'
            : '<i class="fas fa-times"></i> Cancel';
    }
    
    // Fill Form Modal
    const fillModalTitle = document.querySelector('#fill-form-modal .modal-title');
    if (fillModalTitle) {
        fillModalTitle.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-edit"></i> تعبئة البيانات'
            : '<i class="fas fa-edit"></i> Fill Data';
    }
    
    // Fill Form Labels
    const selectFormLabel = document.querySelector('label[for="select-form"]');
    if (selectFormLabel) {
        selectFormLabel.innerHTML = currentLang === 'ar' 
            ? 'اختر النموذج <span class="required">*</span>'
            : 'Select Form <span class="required">*</span>';
    }
    
    const selectFormDropdown = document.getElementById('select-form');
    if (selectFormDropdown && selectFormDropdown.options.length === 1) {
        selectFormDropdown.options[0].text = currentLang === 'ar' 
            ? '-- اختر النموذج --'
            : '-- Select Form --';
    }
    
    const templateInfoText = document.querySelector('#form-template-info p');
    if (templateInfoText) {
        const icon = '<i class="fas fa-file-pdf"></i>';
        const templateName = document.getElementById('template-name')?.textContent || '';
        templateInfoText.innerHTML = `${icon} <span id="template-name">${templateName}</span>`;
    }
    
    const downloadBtn = document.querySelector('#form-template-info .btn-secondary');
    if (downloadBtn) {
        downloadBtn.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-download"></i> تحميل النموذج'
            : '<i class="fas fa-download"></i> Download Template';
    }
    
    const fillPeriodLabel = document.querySelector('label[for="fill-period"]');
    if (fillPeriodLabel) {
        fillPeriodLabel.innerHTML = currentLang === 'ar' 
            ? 'الفترة <span class="required">*</span>'
            : 'Period <span class="required">*</span>';
    }
    
    const fillPeriodInput = document.getElementById('fill-period');
    if (fillPeriodInput) {
        fillPeriodInput.placeholder = currentLang === 'ar' 
            ? 'مثال: يناير 2025'
            : 'Example: January 2025';
    }
    
    const fillDataLabel = document.querySelector('label[for="fill-data"]');
    if (fillDataLabel) {
        fillDataLabel.innerHTML = currentLang === 'ar' 
            ? 'البيانات <span class="required">*</span>'
            : 'Data <span class="required">*</span>';
    }
    
    const fillDataInput = document.getElementById('fill-data');
    if (fillDataInput) {
        fillDataInput.placeholder = currentLang === 'ar' 
            ? 'أدخل البيانات المطلوبة...'
            : 'Enter required data...';
    }
    
    const fillFileLabel = document.querySelector('label[for="fill-file"]');
    if (fillFileLabel) {
        fillFileLabel.textContent = currentLang === 'ar' 
            ? 'إرفاق ملف'
            : 'Attach File';
    }
    
    const fillNotesLabel = document.querySelector('label[for="fill-notes"]');
    if (fillNotesLabel) {
        fillNotesLabel.textContent = currentLang === 'ar' 
            ? 'ملاحظات'
            : 'Notes';
    }
    
    const fillNotesInput = document.getElementById('fill-notes');
    if (fillNotesInput) {
        fillNotesInput.placeholder = currentLang === 'ar' 
            ? 'ملاحظات إضافية...'
            : 'Additional notes...';
    }
    
    // Fill Form Buttons
    const fillFormBtn = document.querySelector('#fill-form-form .btn-primary');
    if (fillFormBtn) {
        fillFormBtn.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-save"></i> حفظ البيانات'
            : '<i class="fas fa-save"></i> Save Data';
    }
    
    const fillCancelBtn = document.querySelector('#fill-form-modal .btn-secondary');
    if (fillCancelBtn) {
        fillCancelBtn.innerHTML = currentLang === 'ar' 
            ? '<i class="fas fa-times"></i> إلغاء'
            : '<i class="fas fa-times"></i> Cancel';
    }
}

// ==================== Dark Mode ====================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('customFormsDarkMode', isDark ? 'true' : 'false');
    updateDarkModeButton();
}

function loadDarkMode() {
    const isDark = localStorage.getItem('customFormsDarkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
    updateDarkModeButton();
}

function updateDarkModeButton() {
    const isDark = document.body.classList.contains('dark-mode');
    const icon = document.querySelector('#dark-mode-toggle i');
    if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    const button = document.getElementById('dark-mode-toggle');
    if (button) {
        const title = isDark 
            ? (currentLang === 'ar' ? 'الوضع الفاتح' : 'Light Mode')
            : (currentLang === 'ar' ? 'الوضع الداكن' : 'Dark Mode');
        button.title = title;
    }
}

// ==================== Export Functions to Window ====================
// تصدير الدوال للوصول العام من HTML
window.createNewForm = createNewForm;
window.fillFormData = fillFormData;
window.downloadFormFile = downloadFormFile;
window.previewFormFile = previewFormFile;
window.viewFormData = viewFormData;
window.deleteForm = deleteForm;
window.openCreateFormModal = openCreateFormModal;
window.closeCreateFormModal = closeCreateFormModal;
window.openFillFormModal = openFillFormModal;
window.closeFillFormModal = closeFillFormModal;
window.loadFormTemplate = loadFormTemplate;
window.downloadTemplate = downloadTemplate;
window.toggleLanguage = toggleLanguage;
window.toggleDarkMode = toggleDarkMode;

console.log('✅ [Custom Forms] تم تصدير جميع الدوال إلى window - جاهز للاستخدام!');

// ==================== Logout ====================
function logout() {
    const confirmMsg = currentLang === 'ar' 
        ? 'هل أنت متأكد من تسجيل الخروج؟'
        : 'Are you sure you want to logout?';
    
    if (confirm(confirmMsg)) {
        sessionStorage.clear();
        window.location.href = 'forms-login.html';
    }
}
