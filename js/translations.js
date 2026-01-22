// ==================== الترجمة الإنجليزية ====================

const translations = {
    // ترجمة الأقسام
    departments: {
        "مؤشرات الطب المنزلي": "Home Medicine Indicators",
        "تجربة المريض": "Patient Experience",
        "الإحصاء": "Statistics",
        "الإدارة الطبية": "Medical Administration",
        "الجودة": "Quality",
        "المختبر": "Laboratory",
        "العلاج الطبيعي": "Physiotherapy",
        "الطوارئ": "Emergency",
        "الصيدلية": "Pharmacy",
        "الموارد البشرية": "Human Resources",
        "العيادات الخارجية": "Outpatient Clinics",
        "المراجعة الإكلينيكية": "Clinical Review"
    },

    // ترجمة المؤشرات (عينة - يمكن إضافة المزيد)
    indicators: {
        "رعاية المرضى (شهري)": "Patient Care (Monthly)",
        "سقوط المرضى وقرح الفراش (شهري)": "Patient Falls & Bed Sores (Monthly)",
        "عدد المرضى المسجلين بالطب المنزلي (شهري)": "Registered Home Medicine Patients (Monthly)",
        "عدد المرضى الذين تم إدخالهم شهريا بالطب المنزلي (شهري)": "Monthly Admitted Patients - Home Medicine (Monthly)",
        "عدد المرضى الذين تم إخراجهم شهريا بالطب المنزل (شهري)": "Monthly Discharged Patients - Home Medicine (Monthly)",
        "عدد الزيارات المنفذة بالطب المنزلي (شهري)": "Home Medicine Visits Performed (Monthly)",
        "عدد الفرقة الطبية بالطب المنزلي (شهري)": "Home Medicine Medical Team Count (Monthly)",
        "الأداء بالطب المنزلي (شهري)": "Home Medicine Performance (Monthly)",
        "عدد المرضى الذين تم تقييمهم عن طريق مقاييس خاصة بالطب المنزلي (شهري)": "Patients Assessed via Home Medicine Scales (Monthly)",
        "عدد القوى العاملة بالطب المنزلي (شهري)": "Home Medicine Workforce (Monthly)",
        "جدول الزائر السري بالطب المنزلي (شهري)": "Home Medicine Mystery Visitor Schedule (Monthly)",
        "عدد المرضى الذين لهم زيارة في الأسبوع (شهري)": "Patients with Weekly Visit (Monthly)",
        "عدد المرضى المصابين بالقرح السريرية (شهري)": "Patients with Bed Sores (Monthly)",
        
        "رفع البيانات الأسبوعي لتجربة المريض (أسبوعي)": "Weekly Patient Experience Data Upload (Weekly)",
        "الزائر السري لتجربة المريض (ربع سنوي)": "Patient Experience Mystery Visitor (Quarterly)",
        
        "الإحصاء (شهري)": "Statistics (Monthly)",
        
        "وفيات حديثي الولادة (شهري)": "Neonatal Deaths (Monthly)",
        "إحصائية مرضى الرعاية المديدة والإقامة الطويلة (شهري)": "Long-term Care & Extended Stay Patients Statistics (Monthly)",
        "إحصائية الجالية اليمنية (شهري)": "Yemeni Community Statistics (Monthly)",
        "إحصائية المبتورين (شهري)": "Amputees Statistics (Monthly)",
        
        "غرفة العمليات (شهري)": "Operating Room (Monthly)",
        "التمريض (شهري)": "Nursing (Monthly)",
        "المختبر (شهري)": "Laboratory (Monthly)",
        "قسم الطوارئ (شهري)": "Emergency Department (Monthly)",
        "قسم الصيدلية (شهري)": "Pharmacy Department (Monthly)",
        "إدارة الأسرة (شهري)": "Beds Management (Monthly)",
        "رضى المرضى (شهري)": "Patient Satisfaction (Monthly)",
        "عيادة كبار السن (شهري)": "Elderly Clinic (Monthly)",
        "مكافحة العدوى (شهري)": "Infection Control (Monthly)",
        "إدارة الإلتزام (شهري)": "Compliance Management (Monthly)",
        "الإدارة (شهري)": "Administration (Monthly)",
        "آداء (شهري)": "Performance (Monthly)",
        "الصيانة (شهري)": "Maintenance (Monthly)",
        "الصحة الإلكترونية (شهري)": "E-Health (Monthly)",
        "قسم الموارد البشرية (شهري)": "Human Resources Department (Monthly)",
        "شكاوى المرضى (شهري)": "Patient Complaints (Monthly)",
        "الرضاعة الطبيعية (شهري)": "Breastfeeding (Monthly)",
        "QPSA (شهري)": "QPSA (Monthly)",
        "وازن (ربع سنوي)": "Wazen (Quarterly)",
        
        "إحصائية الخدمات المخبرية (شهري)": "Laboratory Services Statistics (Monthly)",
        "عينتي (شهري)": "My Sample (Monthly)",
        "تدوير العينة بين الطوارئ (شهري)": "Sample Turnaround Time - Emergency (Monthly)",
        
        "أداء التأهيل الطبي (شهري)": "Medical Rehabilitation Performance (Monthly)",
        
        "إحصائية مراجعي أقسام الطوارئ (شهري)": "Emergency Department Visitors Statistics (Monthly)",
        
        "السلامة الدوائية (شهري)": "Medication Safety (Monthly)",
        "القوى العاملة (شهري)": "Workforce (Monthly)",
        
        "الآداء الوظيفي (ربع سنوي)": "Job Performance (Quarterly)",
        
        "خطوط طول اﻻنتظار (شهري)": "Waiting Time Lines (Monthly)",
        "ﻻئحة التميز (شهري)": "Excellence List (Monthly)",
        "نظام موحد للإجراءات التمريضية (شهري)": "Unified Nursing Procedures System (Monthly)",
        
        "تقييم اﻷطفال (ربع سنوي)": "Pediatric Assessment (Quarterly)",
        "تقييم فترة الحمل والوﻻدة (ربع سنوي)": "Pregnancy & Delivery Assessment (Quarterly)",
        "معدﻻت الوﻻدة القيصيرية (ربع سنوي)": "Cesarean Section Rates (Quarterly)",
        "معاير اﻹسعاف (ربع سنوي)": "Ambulance Standards (Quarterly)",
        "اﻹقامة في الطوارئ (ربع سنوي)": "Emergency Stay (Quarterly)",
        "معدل الوفيات بالمستشفى (ربع سنوي)": "Hospital Mortality Rate (Quarterly)",
        "تقييم المراكز الصحية بالتجمع (ربع سنوي)": "Health Centers Assessment in Cluster (Quarterly)",
        "معايير العناية بالعمليات الجراحية (ربع سنوي)": "Surgical Care Standards (Quarterly)",
        "معايير الجودة العالمية بالتخدير (ربع سنوي)": "International Anesthesia Quality Standards (Quarterly)"
    },

    // ترجمة الأشهر
    months: {
        "يناير": "January",
        "فبراير": "February",
        "مارس": "March",
        "أبريل": "April",
        "مايو": "May",
        "يونيو": "June",
        "يوليو": "July",
        "أغسطس": "August",
        "سبتمبر": "September",
        "أكتوبر": "October",
        "نوفمبر": "November",
        "ديسمبر": "December",
        // اختصارات الأشهر بالإنجليزية
        "01": "Jan",
        "02": "Feb",
        "03": "Mar",
        "04": "Apr",
        "05": "May",
        "06": "Jun",
        "07": "Jul",
        "08": "Aug",
        "09": "Sep",
        "10": "Oct",
        "11": "Nov",
        "12": "Dec"
    },

    // ترجمة الحالات
    statuses: {
        "تم الإرسال": "Sent",
        "لم يتم الإرسال": "Not Sent",
        "موافق عليها": "Approved",
        "قيد المراجعة": "Under Review",
        "مرسل": "Sent",
        "pending": "Pending",
        "sent": "Sent",
        "approved": "Approved"
    },
    
    // ترجمة نصوص عامة
    common: {
        // رسائل فارغة
        "لا توجد بيانات": "No Data",
        "لم يتم إدخال أي مؤشرات بعد": "No indicators have been entered yet",
        "لم يتم العثور على مؤشرات تطابق معايير البحث": "No indicators found matching search criteria",
        "غير محدد": "Not Specified",
        "غير متوفر": "Not Available",
        
        // أزرار الإجراءات
        "عرض التفاصيل": "View Details",
        "عرض": "View",
        "تحميل": "Download",
        "حذف": "Delete",
        "تأكيد": "Confirm",
        "إلغاء": "Cancel",
        "حفظ": "Save",
        "إرسال": "Send",
        "بحث": "Search",
        "تصفية": "Filter",
        "تصدير": "Export",
        "تطبيق": "Apply",
        "مسح": "Clear",
        "إضافة": "Add",
        "تعديل": "Edit",
        "إغلاق": "Close",
        
        // بطاقات الإحصائيات
        "إجمالي المؤشرات": "Total Indicators",
        "موافق عليها": "Approved",
        "قيد المراجعة": "Under Review",
        "مؤشرات اليوم": "Today's Indicators",
        "تم الإرسال": "Sent",
        "لم يتم الإرسال": "Not Sent",
        
        // عناوين الجدول
        "القسم": "Department",
        "المؤشر": "Indicator",
        "الشهر/السنة": "Month/Year",
        "الشهر": "Month",
        "السنة": "Year",
        "اليوزر الوزاري": "Ministerial User",
        "البريد الوزاري": "Ministerial Email",
        "تاريخ الإدخال": "Entry Date",
        "الحالة": "Status",
        "الإجراءات": "Actions",
        
        // خيارات الفلاتر
        "-- كل الأقسام --": "-- All Departments --",
        "-- كل الأشهر --": "-- All Months --",
        "-- كل الحالات --": "-- All Statuses --",
        "-- كل السنوات --": "-- All Years --",
        "جميع الأقسام": "All Departments",
        "جميع الأشهر": "All Months",
        "جميع الحالات": "All Statuses",
        "جميع السنوات": "All Years",
        
        // أزرار الأكشن
        "تحديث البيانات": "Refresh Data",
        "تحديث العرض والإحصائيات": "Update view and statistics",
        "تصدير التقرير": "Export Report",
        "تصدير جميع البيانات": "Export all data",
        "مسح البيانات": "Clear Data",
        "حذف كل المؤشرات": "Delete all indicators",
        
        // البحث والفلترة
        "البحث والفلترة": "Search and Filter",
        "ابحث بالقسم أو المؤشر أو المستخدم...": "Search by department, indicator, or user...",
        "ابحث في المؤشرات...": "Search indicators...",
        "مسح الفلاتر": "Clear Filters",
        
        // Header
        "لوحة التحكم": "Dashboard",
        "مستشفى بلسمر العام": "Balasmr General Hospital",
        "المدير": "Manager",
        "الموظف": "Employee",
        "مؤشرات المستشفى": "Hospital Indicators",
        "عرض وإدارة جميع المؤشرات": "View and manage all indicators",
        
        // Modals
        "تفاصيل المؤشر": "Indicator Details",
        "إضافة مؤشر جديد": "Add New Indicator",
        "تكليف موظف بمؤشر": "Assign Employee to Indicator",
        "اسم المؤشر": "Indicator Name",
        "رفع ملف (اختياري)": "Upload File (Optional)",
        "رفع ملف": "Upload File",
        "الحد الأقصى": "Maximum",
        "ميجا": "MB",
        "الصيغ المسموحة": "Allowed formats",
        "حفظ المؤشر": "Save Indicator",
        
        // نموذج التكليف
        "-- اختر القسم --": "-- Select Department --",
        "-- اختر القسم أولاً --": "-- Select Department First --",
        "-- اختر المؤشر --": "-- Select Indicator --",
        "-- اختر الشهر --": "-- Select Month --",
        "تاريخ البداية": "Start Date",
        "تاريخ النهاية": "End Date",
        "بريد الموظف الإلكتروني": "Employee Email",
        "إرفاق نموذج المؤشر (اختياري)": "Attach Indicator Template (Optional)",
        "إرسال التكليف": "Send Assignment",
        
        // نصوص صفحة الموظف
        "نموذج الموظف": "Employee Form",
        "إدخال بيانات المؤشرات": "Indicator Data Entry",
        "البيانات": "Data",
        "ملاحظات (اختياري)": "Notes (optional)",
        "رفع ملف (PDF أو Excel)": "File Upload (PDF, Excel)",
        "لم يتم اختيار ملف": "No file selected",
        "إرسال البيانات": "Submit Data",
        "إعادة تعيين": "Reset",
        "آخر 5 إرساليات": "Last 5 Submissions",
        "لا توجد إرسالات حديثة": "No recent submissions",
        
        // لوحة الإشعارات
        "الإشعارات": "Notifications",
        "لا توجد إشعارات جديدة": "No new notifications",
        "إدخال البيانات": "Enter Data",
        "تحميل النموذج": "Download Template",
        
        // Placeholders
        "مثال: معدل رضا المرضى": "Example: Patient Satisfaction Rate",
        "مثال: ahmed.ali": "Example: ahmed.ali",
        "اكتب اسم المستخدم فقط": "Enter username only",
        
        // رسائل النجاح والخطأ
        "تم الحفظ بنجاح": "Saved Successfully",
        "تم الحذف بنجاح": "Deleted Successfully",
        "تم التحديث بنجاح": "Updated Successfully",
        "حدث خطأ": "An Error Occurred",
        
        // أخرى
        "عدد المؤشرات": "Indicators Count",
        "إظهار": "Show",
        "من": "of",
        "مؤشر": "indicator",
        "مؤشرات": "indicators"
    },

    // ترجمات اللغتين (العربية والإنجليزية)
    ar: {
        // Header
        dashboard: 'لوحة التحكم',
        hospitalName: 'مستشفى بلسمر العام',
        departments: 'أقسام المستشفى',
        departmentSubtitle: 'اضغط على أي قسم لعرض المؤشرات التفصيلية',
        
        // Employee Form
        employeeForm: 'نموذج الموظف',
        indicatorDataEntry: 'إدخال بيانات المؤشرات',
        department: 'القسم',
        indicator: 'المؤشر',
        month: 'الشهر',
        year: 'السنة',
        ministerialEmail: 'البريد الوزاري',
        data: 'البيانات',
        notes: 'ملاحظات',
        
        // Options
        selectDepartment: '-- اختر القسم --',
        selectDepartmentFirst: '-- اختر القسم أولاً --',
        selectIndicator: '-- اختر المؤشر --',
        selectMonth: '-- اختر الشهر --',
        
        // Buttons
        submitData: 'إرسال البيانات',
        reset: 'إعادة تعيين',
        close: 'إغلاق',
        changeLanguage: 'تغيير اللغة',
        darkMode: 'الوضع الداكن',
        logout: 'تسجيل الخروج',
        
        // Messages
        dataSubmittedSuccessfully: 'تم إرسال البيانات بنجاح!',
        
        // Placeholders
        enterData: 'أدخل البيانات',
        addNotesHere: 'أضف ملاحظاتك هنا...',
        
        // Department Names (same as keys for Arabic)
        departmentNames: {
            'مؤشرات الطب المنزلي': 'مؤشرات الطب المنزلي',
            'تجربة المريض': 'تجربة المريض',
            'الإحصاء': 'الإحصاء',
            'الإدارة الطبية': 'الإدارة الطبية',
            'الجودة': 'الجودة',
            'المختبر': 'المختبر',
            'العلاج الطبيعي': 'العلاج الطبيعي',
            'الطوارئ': 'الطوارئ',
            'الصيدلية': 'الصيدلية',
            'الموارد البشرية': 'الموارد البشرية',
            'العيادات الخارجية': 'العيادات الخارجية',
            'المراجعة الإكلينيكية': 'المراجعة الإكلينيكية'
        },
        
        // Indicator Names (same as keys for Arabic)
        indicatorNames: {}  // Will be populated from indicators object
    },
    
    en: {
        // Header
        dashboard: 'Dashboard',
        hospitalName: 'Balasmr General Hospital',
        departments: 'Hospital Departments',
        departmentSubtitle: 'Click on any department to view detailed indicators',
        
        // Employee Form
        employeeForm: 'Employee Form',
        indicatorDataEntry: 'Indicator Data Entry',
        department: 'Department',
        indicator: 'Indicator',
        month: 'Month',
        year: 'Year',
        ministerialEmail: 'Ministerial Email',
        data: 'Data',
        notes: 'Notes',
        
        // Options
        selectDepartment: '-- Select Department --',
        selectDepartmentFirst: '-- Select Department First --',
        selectIndicator: '-- Select Indicator --',
        selectMonth: '-- Select Month --',
        
        // Buttons
        submitData: 'Submit Data',
        reset: 'Reset',
        close: 'Close',
        changeLanguage: 'Change Language',
        darkMode: 'Dark Mode',
        logout: 'Logout',
        
        // Messages
        dataSubmittedSuccessfully: 'Data submitted successfully!',
        
        // Placeholders
        enterData: 'Enter data',
        addNotesHere: 'Add your notes here...',
        
        // Department Names
        departmentNames: {
            'مؤشرات الطب المنزلي': 'Home Medicine Indicators',
            'تجربة المريض': 'Patient Experience',
            'الإحصاء': 'Statistics',
            'الإدارة الطبية': 'Medical Administration',
            'الجودة': 'Quality',
            'المختبر': 'Laboratory',
            'العلاج الطبيعي': 'Physiotherapy',
            'الطوارئ': 'Emergency',
            'الصيدلية': 'Pharmacy',
            'الموارد البشرية': 'Human Resources',
            'العيادات الخارجية': 'Outpatient Clinics',
            'المراجعة الإكلينيكية': 'Clinical Review'
        },
        
        // Indicator Names
        indicatorNames: {
            'رعاية المرضى (شهري)': 'Patient Care (Monthly)',
            'سقوط المرضى وقرح الفراش (شهري)': 'Patient Falls & Bed Sores (Monthly)',
            'عدد المرضى المسجلين بالطب المنزلي (شهري)': 'Registered Home Medicine Patients (Monthly)',
            'عدد المرضى الذين تم إدخالهم شهريا بالطب المنزلي (شهري)': 'Monthly Admitted Patients - Home Medicine (Monthly)',
            'عدد المرضى الذين تم إخراجهم شهريا بالطب المنزل (شهري)': 'Monthly Discharged Patients - Home Medicine (Monthly)',
            'عدد الزيارات المنفذة بالطب المنزلي (شهري)': 'Home Medicine Visits Performed (Monthly)',
            'عدد الفرقة الطبية بالطب المنزلي (شهري)': 'Home Medicine Medical Team Count (Monthly)',
            'الأداء بالطب المنزلي (شهري)': 'Home Medicine Performance (Monthly)',
            'عدد المرضى الذين تم تقييمهم عن طريق مقاييس خاصة بالطب المنزلي (شهري)': 'Patients Assessed via Home Medicine Scales (Monthly)',
            'عدد القوى العاملة بالطب المنزلي (شهري)': 'Home Medicine Workforce (Monthly)',
            'جدول الزائر السري بالطب المنزلي (شهري)': 'Home Medicine Mystery Visitor Schedule (Monthly)',
            'عدد المرضى الذين لهم زيارة في الأسبوع (شهري)': 'Patients with Weekly Visit (Monthly)',
            'عدد المرضى المصابين بالقرح السريرية (شهري)': 'Patients with Bed Sores (Monthly)',
            'رفع البيانات الأسبوعي لتجربة المريض (أسبوعي)': 'Weekly Patient Experience Data Upload (Weekly)',
            'الزائر السري لتجربة المريض (ربع سنوي)': 'Patient Experience Mystery Visitor (Quarterly)',
            'الإحصاء (شهري)': 'Statistics (Monthly)',
            'وفيات حديثي الولادة (شهري)': 'Neonatal Deaths (Monthly)',
            'إحصائية مرضى الرعاية المديدة والإقامة الطويلة (شهري)': 'Long-term Care & Extended Stay Patients Statistics (Monthly)',
            'إحصائية الجالية اليمنية (شهري)': 'Yemeni Community Statistics (Monthly)',
            'إحصائية المبتورين (شهري)': 'Amputees Statistics (Monthly)',
            'غرفة العمليات (شهري)': 'Operating Room (Monthly)',
            'التمريض (شهري)': 'Nursing (Monthly)',
            'المختبر (شهري)': 'Laboratory (Monthly)',
            'قسم الطوارئ (شهري)': 'Emergency Department (Monthly)',
            'قسم الصيدلية (شهري)': 'Pharmacy Department (Monthly)',
            'إدارة الأسرة (شهري)': 'Beds Management (Monthly)',
            'رضى المرضى (شهري)': 'Patient Satisfaction (Monthly)',
            'عيادة كبار السن (شهري)': 'Elderly Clinic (Monthly)',
            'مكافحة العدوى (شهري)': 'Infection Control (Monthly)',
            'إدارة الإلتزام (شهري)': 'Compliance Management (Monthly)',
            'الإدارة (شهري)': 'Administration (Monthly)',
            'آداء (شهري)': 'Performance (Monthly)',
            'الصيانة (شهري)': 'Maintenance (Monthly)',
            'الصحة الإلكترونية (شهري)': 'E-Health (Monthly)',
            'قسم الموارد البشرية (شهري)': 'Human Resources Department (Monthly)',
            'شكاوى المرضى (شهري)': 'Patient Complaints (Monthly)',
            'الرضاعة الطبيعية (شهري)': 'Breastfeeding (Monthly)',
            'QPSA (شهري)': 'QPSA (Monthly)',
            'وازن (ربع سنوي)': 'Wazen (Quarterly)',
            'إحصائية الخدمات المخبرية (شهري)': 'Laboratory Services Statistics (Monthly)',
            'عينتي (شهري)': 'My Sample (Monthly)',
            'تدوير العينة بين الطوارئ (شهري)': 'Sample Turnaround Time - Emergency (Monthly)',
            'أداء التأهيل الطبي (شهري)': 'Medical Rehabilitation Performance (Monthly)',
            'إحصائية مراجعي أقسام الطوارئ (شهري)': 'Emergency Department Visitors Statistics (Monthly)',
            'السلامة الدوائية (شهري)': 'Medication Safety (Monthly)',
            'القوى العاملة (شهري)': 'Workforce (Monthly)',
            'الآداء الوظيفي (ربع سنوي)': 'Job Performance (Quarterly)',
            'خطوط طول اﻻنتظار (شهري)': 'Waiting Time Lines (Monthly)',
            'ﻻئحة التميز (شهري)': 'Excellence List (Monthly)',
            'نظام موحد للإجراءات التمريضية (شهري)': 'Unified Nursing Procedures System (Monthly)',
            'تقييم اﻷطفال (ربع سنوي)': 'Pediatric Assessment (Quarterly)',
            'تقييم فترة الحمل والوﻻدة (ربع سنوي)': 'Pregnancy & Delivery Assessment (Quarterly)',
            'معدﻻت الوﻻدة القيصيرية (ربع سنوي)': 'Cesarean Section Rates (Quarterly)',
            'معاير اﻹسعاف (ربع سنوي)': 'Ambulance Standards (Quarterly)',
            'اﻹقامة في الطوارئ (ربع سنوي)': 'Emergency Stay (Quarterly)',
            'معدل الوفيات بالمستشفى (ربع سنوي)': 'Hospital Mortality Rate (Quarterly)',
            'تقييم المراكز الصحية بالتجمع (ربع سنوي)': 'Health Centers Assessment in Cluster (Quarterly)',
            'معايير العناية بالعمليات الجراحية (ربع سنوي)': 'Surgical Care Standards (Quarterly)',
            'معايير الجودة العالمية بالتخدير (ربع سنوي)': 'International Anesthesia Quality Standards (Quarterly)'
        }
    },

    // دالة مساعدة للترجمة
    translate: function(text, type = 'indicators') {
        if (!text) return text;
        
        // إذا كانت اللغة عربية، لا تترجم
        if (document.documentElement.lang === 'ar') {
            return text;
        }
        
        // ترجمة حسب النوع
        if (type === 'departments' && this.departments[text]) {
            return this.departments[text];
        }
        
        if (type === 'indicators' && this.indicators[text]) {
            return this.indicators[text];
        }
        
        if (type === 'months' && this.months[text]) {
            return this.months[text];
        }
        
        if (type === 'statuses' && this.statuses[text]) {
            return this.statuses[text];
        }
        
        if (type === 'common' && this.common[text]) {
            return this.common[text];
        }
        
        // إذا لم توجد ترجمة، أرجع النص الأصلي
        return text;
    }
};
