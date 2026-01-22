// ==================== Global Variables ====================
let currentLang = 'ar';
let customForms = JSON.parse(localStorage.getItem('customForms')) || [];
let formsData = JSON.parse(localStorage.getItem('formsData')) || [];
let currentFilter = 'all';

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', function() {
    loadLanguage();
    loadDarkMode();
    loadLibrary();
    setupEventListeners();
    
    // No default templates - user adds their own
    seedInitialTemplates();
    
    console.log('✅ مكتبة النماذج جاهزة!');
});

// ==================== Seed Initial Templates ====================
function seedInitialTemplates() {
    // No default templates - user will add their own forms
    console.log('✅ مكتبة النماذج فارغة - جاهزة لإضافة النماذج المخصصة');
}

// ==================== Event Listeners ====================
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', filterLibrary);
    }
    
    // Filter chips
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', function() {
            chips.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            filterLibrary();
        });
    });
}

// ==================== Load Library ====================
function loadLibrary() {
    const container = document.getElementById('library-container');
    
    if (customForms.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <h3>${currentLang === 'ar' ? 'لا توجد نماذج' : 'No templates available'}</h3>
                <p>${currentLang === 'ar' ? 'لم يتم رفع أي نماذج بعد' : 'No templates have been uploaded yet'}</p>
            </div>
        `;
        return;
    }
    
    renderTemplates(customForms);
}

function renderTemplates(templates) {
    const container = document.getElementById('library-container');
    
    if (templates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h3>${currentLang === 'ar' ? 'لا توجد نتائج' : 'No results found'}</h3>
                <p>${currentLang === 'ar' ? 'جرب البحث بكلمات مختلفة' : 'Try searching with different keywords'}</p>
            </div>
        `;
        return;
    }
    
    const templatesHTML = templates.map(template => {
        const badgeClass = `badge-${template.type}`;
        const icon = getTypeIcon(template.type);
        
        return `
            <div class="template-card" data-type="${template.type}">
                <div class="template-icon">
                    <i class="${icon}"></i>
                </div>
                <h3>${template.name}</h3>
                <p>${template.description}</p>
                <div class="template-info">
                    <span class="template-badge ${badgeClass}">
                        <i class="fas fa-clock"></i> ${template.typeText}
                    </span>
                    <span>
                        <i class="fas fa-database"></i> ${template.dataCount || 0}
                    </span>
                </div>
                <div class="template-actions">
                    ${template.hasTemplate ? `
                        <button class="btn-action btn-secondary" onclick="downloadTemplate('${template.id}')" title="${currentLang === 'ar' ? 'تحميل النموذج' : 'Download Template'}">
                            <i class="fas fa-download"></i> ${currentLang === 'ar' ? 'تحميل' : 'Download'}
                        </button>
                    ` : ''}
                    <button class="btn-action btn-danger" onclick="deleteTemplate('${template.id}')" title="${currentLang === 'ar' ? 'حذف النموذج' : 'Delete Template'}" style="background: #9f1239;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = templatesHTML;
}

function getTypeIcon(type) {
    const icons = {
        'monthly': 'fas fa-calendar-alt',
        'quarterly': 'fas fa-calendar-week',
        'semi-annual': 'fas fa-calendar-check',
        'annual': 'fas fa-calendar',
        'custom': 'fas fa-star'
    };
    return icons[type] || 'fas fa-file-alt';
}

// ==================== Filter Library ====================
function filterLibrary() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    let filtered = customForms;
    
    // Filter by type
    if (currentFilter !== 'all') {
        filtered = filtered.filter(f => f.type === currentFilter);
    }
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(f => 
            f.name.toLowerCase().includes(searchTerm) || 
            f.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTemplates(filtered);
}

// ==================== Download Template ====================
function downloadTemplate(templateId) {
    console.log('🔍 محاولة تحميل النموذج من المكتبة:', templateId);
    console.log('📂 جميع النماذج المتاحة:', customForms);
    
    const template = customForms.find(f => f.id === templateId);
    
    console.log('🎯 النموذج المحدد:', template);
    
    if (!template) {
        console.error('❌ النموذج غير موجود!');
        alert(currentLang === 'ar' 
            ? '❌ النموذج غير موجود!'
            : '❌ Template not found!'
        );
        return;
    }
    
    console.log('✅ معلومات النموذج:', {
        id: template.id,
        name: template.name,
        hasTemplate: template.hasTemplate,
        templateName: template.templateName,
        hasTemplateData: !!template.templateData,
        templateDataLength: template.templateData?.length || 0
    });
    
    if (!template.hasTemplate || !template.templateData) {
        console.warn('⚠️ لم يتم رفع ملف مع هذا النموذج');
        
        const warningMsg = currentLang === 'ar'
            ? `⚠️ لا يمكن تحميل هذا النموذج!

📝 السبب: تم إنشاء النموذج "${template.name}" بدون رفع ملف

📌 ملاحظة هامة:
   • عند إنشاء النموذج، حقل "رفع النموذج" اختياري
   • إذا لم يتم رفع ملف، لن يكون هناك شيء للتحميل

✅ الحل - يمكنك تعبئة النموذج مباشرة:
   1️⃣ اضغط على زر "تعبئة ورفع" (الأخضر)
   2️⃣ أدخل البيانات المطلوبة (الشهر، السنة، المستخدم)
   3️⃣ ارفع الملف المعبأ من جهازك
   4️⃣ احفظ النموذج

📂 بعد الحفظ:
   • ستجد النموذج في صفحة "النماذج المعبأة"
   • يمكنك تحميل الملف الذي رفعته في أي وقت`
            : `⚠️ Cannot download this template!

📝 Reason: Template "${template.name}" was created without uploading a file

📌 Important Note:
   • When creating a template, "Upload Template" field is optional
   • If no file was uploaded, there's nothing to download

✅ Solution - You can fill the form directly:
   1️⃣ Click the "Fill & Upload" button (green)
   2️⃣ Enter required data (month, year, user)
   3️⃣ Upload the filled file from your device
   4️⃣ Save the form

📂 After saving:
   • You'll find it in the "Filled Forms" page
   • You can download the file you uploaded anytime`;
        
        alert(warningMsg);
        return;
    }
    
    try {
        console.log('📥 بدء التحميل...');
        const link = document.createElement('a');
        link.href = template.templateData;
        link.download = template.templateName || `${template.name}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('✅ تم التحميل بنجاح:', template.templateName);
        
        alert(currentLang === 'ar' 
            ? '✅ تم تحميل النموذج بنجاح!\n\nاسم الملف: ' + (template.templateName || template.name)
            : '✅ Template downloaded successfully!\n\nFile name: ' + (template.templateName || template.name)
        );
    } catch (error) {
        console.error('❌ خطأ في التحميل:', error);
        alert(currentLang === 'ar' 
            ? '❌ حدث خطأ أثناء تحميل النموذج!\n\nالخطأ: ' + error.message
            : '❌ Error downloading template!\n\nError: ' + error.message
        );
    }
}

// ==================== Fill Form Modal ====================
function openFillModal(templateId) {
    const template = customForms.find(f => f.id === templateId);
    
    if (!template) {
        alert(currentLang === 'ar' 
            ? '❌ النموذج غير موجود!'
            : '❌ Template not found!'
        );
        return;
    }
    
    document.getElementById('selected-template-id').value = template.id;
    document.getElementById('selected-template-name').value = template.name;
    document.getElementById('fill-form-modal').classList.add('active');
}

function closeFillModal() {
    document.getElementById('fill-form-modal').classList.remove('active');
    document.getElementById('fill-form-form').reset();
}

function submitFilledForm(event) {
    event.preventDefault();
    
    const templateId = document.getElementById('selected-template-id').value;
    const templateName = document.getElementById('selected-template-name').value;
    const period = document.getElementById('fill-period').value.trim();
    const data = document.getElementById('fill-data').value.trim();
    const file = document.getElementById('fill-file').files[0];
    const notes = document.getElementById('fill-notes').value.trim();
    
    if (!file) {
        alert(currentLang === 'ar' 
            ? '⚠️ الرجاء رفع الملف المعبأ!'
            : '⚠️ Please upload the filled file!'
        );
        return;
    }
    
    const template = customForms.find(f => f.id === templateId);
    
    // Parse period to extract month and year
    const [month, year] = period ? period.split('-') : [new Date().getMonth() + 1, new Date().getFullYear()];
    
    const formDataEntry = {
        id: Date.now().toString(),
        formId: templateId,
        formName: templateName,
        period: period,
        month: month || (new Date().getMonth() + 1).toString(),
        year: year || new Date().getFullYear().toString(),
        ministerialUsername: sessionStorage.getItem('username') || 'employee',
        frequency: template.type || 'monthly',
        data: data || (currentLang === 'ar' ? 'تم رفع ملف' : 'File uploaded'),
        notes: notes || (currentLang === 'ar' ? 'لا توجد ملاحظات' : 'No notes'),
        hasFile: true,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        filledDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        createdBy: sessionStorage.getItem('username') || 'employee',
        source: 'library'
    };
    
    // Save file data
    const reader = new FileReader();
    reader.onload = function(e) {
        formDataEntry.fileData = e.result;
        formDataEntry.filledFileUrl = e.result; // For compatibility with filled-forms.html
        saveFormData(formDataEntry, template);
    };
    reader.readAsDataURL(file);
}

function saveFormData(dataEntry, template) {
    formsData.push(dataEntry);
    localStorage.setItem('formsData', JSON.stringify(formsData));
    
    // Also save to FILLED_FORMS for filled-forms.html page compatibility
    let filledForms = JSON.parse(localStorage.getItem('FILLED_FORMS')) || [];
    filledForms.push(dataEntry);
    localStorage.setItem('FILLED_FORMS', JSON.stringify(filledForms));
    
    console.log('✅ تم حفظ النموذج في:', {
        formsData: formsData.length,
        filledForms: filledForms.length,
        formData: dataEntry
    });
    
    // Update template data count
    if (template) {
        template.dataCount = formsData.filter(d => d.formId === template.id).length;
        customForms = customForms.map(f => f.id === template.id ? template : f);
        localStorage.setItem('customForms', JSON.stringify(customForms));
    }
    
    alert(currentLang === 'ar' 
        ? '✅ تم حفظ البيانات بنجاح!\n\nالنموذج: ' + dataEntry.formName + '\nالشهر: ' + dataEntry.month + '\nالسنة: ' + dataEntry.year + '\n\nيمكنك الآن مشاهدة النموذج المعبأ في صفحة "النماذج المعبأة"'
        : '✅ Data saved successfully!\n\nForm: ' + dataEntry.formName + '\nMonth: ' + dataEntry.month + '\nYear: ' + dataEntry.year + '\n\nYou can now view the filled form in the "Filled Forms" page'
    );
    
    closeFillModal();
    loadLibrary();
}

// ==================== Language ====================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('formsLibraryLanguage', currentLang);
    
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    translatePage();
    loadLibrary();
}

function loadLanguage() {
    const savedLang = localStorage.getItem('formsLibraryLanguage');
    if (savedLang) {
        currentLang = savedLang;
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    }
    // Always translate page on load
    translatePage();
}

function translatePage() {
    // Header
    document.querySelector('.header-title h1').innerHTML = currentLang === 'ar' 
        ? '<i class="fas fa-book"></i> مكتبة النماذج'
        : '<i class="fas fa-book"></i> Forms Library';
    
    document.querySelector('.header-title p').textContent = currentLang === 'ar' 
        ? 'مستشفى بلسمر العام'
        : 'Balsamer General Hospital';
    
    // Page Header
    document.querySelector('.page-header h2').textContent = currentLang === 'ar' 
        ? '📚 مكتبة النماذج الرسمية'
        : '📚 Official Forms Library';
    
    document.querySelector('.page-header p').textContent = currentLang === 'ar' 
        ? 'اختر النموذج المطلوب، قم بتحميله وتعبئته، ثم ارفعه'
        : 'Select the required form, download and fill it, then upload';
    
    // Search
    document.getElementById('search-input').placeholder = currentLang === 'ar' 
        ? '🔍 ابحث عن نموذج...'
        : '🔍 Search for a form...';
    
    // Filter chips translation
    const chips = document.querySelectorAll('.chip');
    const chipTranslations = {
        'all': { ar: '<i class="fas fa-th"></i> الكل', en: '<i class="fas fa-th"></i> All' },
        'monthly': { ar: '<i class="fas fa-calendar-alt"></i> شهري', en: '<i class="fas fa-calendar-alt"></i> Monthly' },
        'quarterly': { ar: '<i class="fas fa-calendar-week"></i> ربع سنوي', en: '<i class="fas fa-calendar-week"></i> Quarterly' },
        'semi-annual': { ar: '<i class="fas fa-calendar-check"></i> نصف سنوي', en: '<i class="fas fa-calendar-check"></i> Semi-Annual' },
        'annual': { ar: '<i class="fas fa-calendar"></i> سنوي', en: '<i class="fas fa-calendar"></i> Annual' },
        'custom': { ar: '<i class="fas fa-star"></i> مخصص', en: '<i class="fas fa-star"></i> Custom' }
    };
    
    chips.forEach(chip => {
        const filter = chip.dataset.filter;
        if (chipTranslations[filter]) {
            chip.innerHTML = currentLang === 'ar' 
                ? chipTranslations[filter].ar 
                : chipTranslations[filter].en;
        }
    });
    
    // Update buttons
    updateDarkModeButton();
}

// ==================== Dark Mode ====================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('formsLibraryDarkMode', isDark ? 'true' : 'false');
    updateDarkModeButton();
}

function loadDarkMode() {
    const isDark = localStorage.getItem('formsLibraryDarkMode') === 'true';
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

// ==================== Navigation ====================
function goBack() {
    // Check user role and redirect accordingly
    const userRole = sessionStorage.getItem('userRole');
    
    if (userRole === 'forms') {
        window.location.href = 'custom-forms.html';
    } else if (userRole === 'employee') {
        window.location.href = 'employee.html';
    } else {
        window.location.href = 'forms-login.html';
    }
}

function logout() {
    const confirmMsg = currentLang === 'ar' 
        ? 'هل أنت متأكد من تسجيل الخروج؟'
        : 'Are you sure you want to logout?';
    
    if (confirm(confirmMsg)) {
        sessionStorage.clear();
        window.location.href = 'forms-login.html';
    }
}

// ==================== Delete Template ====================
function deleteTemplate(templateId) {
    const confirmMsg = currentLang === 'ar' 
        ? '⚠️ هل أنت متأكد من حذف هذا النموذج؟\n\n⚠️ سيتم حذف جميع البيانات المرتبطة به!'
        : '⚠️ Are you sure you want to delete this template?\n\n⚠️ All associated data will be deleted!';
    
    if (!confirm(confirmMsg)) {
        return;
    }
    
    console.log('🗑️ حذف النموذج:', templateId);
    
    try {
        // Find the template index
        const templateIndex = customForms.findIndex(f => f.id === templateId);
        
        if (templateIndex === -1) {
            alert(currentLang === 'ar' 
                ? '❌ النموذج غير موجود!'
                : '❌ Template not found!'
            );
            return;
        }
        
        const templateName = customForms[templateIndex].name;
        
        // Remove the template
        customForms.splice(templateIndex, 1);
        localStorage.setItem('customForms', JSON.stringify(customForms));
        
        // Remove all filled forms associated with this template
        formsData = formsData.filter(f => f.formId !== templateId);
        localStorage.setItem('formsData', JSON.stringify(formsData));
        
        // Remove from FILLED_FORMS as well
        let filledForms = JSON.parse(localStorage.getItem('FILLED_FORMS')) || [];
        filledForms = filledForms.filter(f => f.formId !== templateId);
        localStorage.setItem('FILLED_FORMS', JSON.stringify(filledForms));
        
        console.log('✅ تم حذف النموذج بنجاح:', {
            deletedTemplate: templateName,
            remainingTemplates: customForms.length,
            remainingFormsData: formsData.length
        });
        
        alert(currentLang === 'ar' 
            ? `✅ تم حذف النموذج "${templateName}" بنجاح!`
            : `✅ Template "${templateName}" deleted successfully!`
        );
        
        // Reload the library
        loadLibrary();
        
    } catch (error) {
        console.error('❌ خطأ في الحذف:', error);
        alert(currentLang === 'ar' 
            ? '❌ حدث خطأ أثناء حذف النموذج!'
            : '❌ Error deleting template!'
        );
    }
}

// Export functions to window
window.downloadTemplate = downloadTemplate;
window.openFillModal = openFillModal;
window.closeFillModal = closeFillModal;
window.submitFilledForm = submitFilledForm;
window.deleteTemplate = deleteTemplate;
window.toggleLanguage = toggleLanguage;
window.toggleDarkMode = toggleDarkMode;
window.goBack = goBack;
window.logout = logout;
