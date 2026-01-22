// ==================== بيانات الأقسام والمؤشرات ====================
// تم استخراج البيانات من ملف المؤشرات.docx الرسمي

const departmentsData = {
    "الطب المنزلي": {
        nameEn: "Home Medicine",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "رعاية المرضى", en: "Patient Care"},
            {ar: "سقوط المرضى وقرح الفراش", en: "Patient Falls and Bedsores"},
            {ar: "عدد المرضى المسجلين بالطب المنزلي", en: "Number of Registered Home Medicine Patients"},
            {ar: "عدد المرضى الذين تم إدخالهم شهريا بالطب المنزلي", en: "Number of Monthly Admitted Home Medicine Patients"},
            {ar: "عدد المرضى الذين تم إخراجهم شهريا بالطب المنزل", en: "Number of Monthly Discharged Home Medicine Patients"},
            {ar: "عدد الزيارات المنفذة بالطب المنزلي", en: "Number of Home Medicine Visits Conducted"},
            {ar: "عدد الفرقة الطبية بالطب المنزلي", en: "Number of Home Medicine Medical Team"},
            {ar: "الأداء بالطب المنزلي", en: "Home Medicine Performance"},
            {ar: "عدد المرضى الذين تم تقييمهم عن طرق مقياس الطاز بالطب المنزلي", en: "Number of Patients Assessed via Taz Scale"},
            {ar: "عدد القوى العاملة بالطب المنزلي", en: "Home Medicine Workforce Count"},
            {ar: "جدول الزائر السري بالطب المنزلي", en: "Home Medicine Mystery Visitor Schedule"},
            {ar: "عدد المرضى الذين لهم زيارة في الأسبوع", en: "Number of Patients with Weekly Visits"},
            {ar: "عدد المرضى المصابين بالقرح السريرية", en: "Number of Patients with Pressure Ulcers"}
        ]
    },
    "تجربة المريض": {
        nameEn: "Patient Experience",
        frequency: "متعدد",
        frequencyEn: "Mixed",
        indicators: [
            {ar: "رفع البيانات الأسبوعي لتجربة المريض", en: "Weekly Patient Experience Data Upload"},
            {ar: "الزائر السري لتجربة المريض", en: "Patient Experience Mystery Visitor"}
        ]
    },
    "الإحصاء": {
        nameEn: "Statistics",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "الإحصاء", en: "Statistics"}
        ]
    },
    "الإدارة الطبية": {
        nameEn: "Medical Administration",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "وفيات حديثي الولادة", en: "Neonatal Mortality"},
            {ar: "إحصائية مرضى الرعاية المديدة والإقامة الطويلة", en: "Long-term Care and Extended Stay Patients Statistics"},
            {ar: "إحصائية الجالية اليمنية", en: "Yemeni Community Statistics"},
            {ar: "إحصائية المبتورين", en: "Amputees Statistics"}
        ]
    },
    "الجودة": {
        nameEn: "Quality",
        frequency: "متعدد",
        frequencyEn: "Mixed",
        indicators: [
            {ar: "غرفة العمليات", en: "Operating Room"},
            {ar: "التمريض", en: "Nursing"},
            {ar: "المختبر", en: "Laboratory"},
            {ar: "قسم الطوارئ", en: "Emergency Department"},
            {ar: "قسم الصيدلية", en: "Pharmacy Department"},
            {ar: "إدارة الأسرة", en: "Bed Management"},
            {ar: "رضا المرضى", en: "Patient Satisfaction"},
            {ar: "عيادة كبار السن", en: "Elderly Clinic"},
            {ar: "مكافحة العدوى", en: "Infection Control"},
            {ar: "إدارة الالتزام", en: "Compliance Management"},
            {ar: "الإدارة", en: "Administration"},
            {ar: "أداء", en: "Performance"},
            {ar: "الصيانة", en: "Maintenance"},
            {ar: "الصحة الإلكترونية", en: "E-Health"},
            {ar: "قسم الموارد البشرية", en: "Human Resources Department"},
            {ar: "شكاوى المرضى", en: "Patient Complaints"},
            {ar: "الرضاعة الطبيعية", en: "Breastfeeding"},
            {ar: "QPSA", en: "QPSA"},
            {ar: "وازن", en: "Wazen"}
        ]
    },
    "المختبر": {
        nameEn: "Laboratory",
        frequency: "متعدد",
        frequencyEn: "Mixed",
        indicators: [
            {ar: "إحصائية الخدمات المخبرية", en: "Laboratory Services Statistics"},
            {ar: "عينتي", en: "My Sample"},
            {ar: "تدوير العينة بين الطوارئ", en: "Sample Turnaround in Emergency"}
        ]
    },
    "العلاج الطبيعي": {
        nameEn: "Physical Therapy",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "أداء التأهيل الطبي", en: "Medical Rehabilitation Performance"}
        ]
    },
    "الطوارئ": {
        nameEn: "Emergency",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "إحصائية مراجعي أقسام الطوارئ", en: "Emergency Department Visitors Statistics"}
        ]
    },
    "الصيدلية": {
        nameEn: "Pharmacy",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "السلامة الدوائية", en: "Medication Safety"},
            {ar: "القوى العاملة", en: "Workforce"}
        ]
    },
    "الموارد البشرية": {
        nameEn: "Human Resources",
        frequency: "ربع سنوي",
        frequencyEn: "Quarterly",
        indicators: [
            {ar: "الأداء الوظيفي", en: "Job Performance"}
        ]
    },
    "الصحة العامة": {
        nameEn: "Public Health",
        frequency: "متعدد",
        frequencyEn: "Mixed",
        indicators: [
            {ar: "مركز بلسمر - مستعد", en: "Balsamer Center - Prepared"},
            {ar: "مركز حوراء - مستعد", en: "Hawraa Center - Prepared"},
            {ar: "مركز خارف - مستعد", en: "Kharif Center - Prepared"},
            {ar: "مركز سدوان - مستعد", en: "Sidwan Center - Prepared"},
            {ar: "مركز بلسمر - العيادات الافتراضية", en: "Balsamer Center - Virtual Clinics"},
            {ar: "مركز حوراء - العيادات الافتراضية", en: "Hawraa Center - Virtual Clinics"},
            {ar: "مركز خارف - العيادات الافتراضية", en: "Kharif Center - Virtual Clinics"},
            {ar: "مركز سدوان - العيادات الافتراضية", en: "Sidwan Center - Virtual Clinics"},
            {ar: "مركز بلسمر - استخدام البرامج الإلكترونية", en: "Balsamer Center - Electronic Systems Usage"},
            {ar: "مركز حوراء - استخدام البرامج الإلكترونية", en: "Hawraa Center - Electronic Systems Usage"},
            {ar: "مركز خارف - استخدام البرامج الإلكترونية", en: "Kharif Center - Electronic Systems Usage"},
            {ar: "مركز سدوان - استخدام البرامج الإلكترونية", en: "Sidwan Center - Electronic Systems Usage"},
            {ar: "مركز بلسمر - مسارات التحول الوطني", en: "Balsamer Center - National Transformation Tracks"},
            {ar: "مركز حوراء - مسارات التحول الوطني", en: "Hawraa Center - National Transformation Tracks"},
            {ar: "مركز خارف - مسارات التحول الوطني", en: "Kharif Center - National Transformation Tracks"},
            {ar: "مركز سدوان - مسارات التحول الوطني", en: "Sidwan Center - National Transformation Tracks"},
            {ar: "المراكز - الصحة المدرسية", en: "Centers - School Health"},
            {ar: "الحملات المدرسية للتطعيمات", en: "School Vaccination Campaigns"},
            {ar: "مركز بلسمر - مدراء المراكز", en: "Balsamer Center - Centers Directors"},
            {ar: "مركز حوراء - مدراء المراكز", en: "Hawraa Center - Centers Directors"},
            {ar: "مركز خارف - مدراء المراكز", en: "Kharif Center - Centers Directors"},
            {ar: "مركز سدوان - مدراء المراكز", en: "Sidwan Center - Centers Directors"}
        ]
    },
    "المراجعة الاكلينيكية": {
        nameEn: "Clinical Audit",
        frequency: "شهري",
        frequencyEn: "Monthly",
        indicators: [
            {ar: "مؤشرات وحدة العناية المركزة", en: "Intensive Care Unit Indicators"},
            {ar: "مؤشرات الطوارئ", en: "Emergency Indicators"},
            {ar: "مؤشر الولادات والرضاعة الطبيعية", en: "Births and Breastfeeding Indicator"},
            {ar: "مؤشر حالات الحمل عالي الخطورة الذين تتم متابعتهم خلال النصف الأول من الحمل", en: "High-Risk Pregnancy Cases Monitored in First Half"},
            {ar: "مؤشر الوفيات اثناء التنويم في المستشفى بسبب حالات محددة", en: "In-Hospital Mortality Due to Specific Conditions"},
            {ar: "مؤشر الانعاش القلبي الرئوي", en: "Cardiopulmonary Resuscitation Indicator"},
            {ar: "مؤشر العناية المركزة لحديثي الولادة", en: "Neonatal Intensive Care Indicator"},
            {ar: "معدل السقوط وحدوث وقرح الفراش للمرضى المنومين", en: "Falls and Pressure Ulcers Rate for Inpatients"},
            {ar: "معدل وحدة العناية المركزة للأطفال", en: "Pediatric Intensive Care Unit Rate"},
            {ar: "معدل اصابة المرضى المنومين او الذين خرجوا خلال 90 يوما بالجلطة الرئوية او الخثرات الوريدية", en: "Pulmonary Embolism or Venous Thrombosis Rate Within 90 Days"}
        ]
    }
};

// ==================== دالة للحصول على النص حسب اللغة ====================
function getDepartmentName(deptNameAr, lang = 'ar') {
    if (lang === 'en' && departmentsData[deptNameAr]) {
        return departmentsData[deptNameAr].nameEn || deptNameAr;
    }
    return deptNameAr;
}

function getIndicatorName(deptNameAr, indicatorIndex, lang = 'ar') {
    if (departmentsData[deptNameAr] && departmentsData[deptNameAr].indicators[indicatorIndex]) {
        const indicator = departmentsData[deptNameAr].indicators[indicatorIndex];
        return lang === 'en' ? indicator.en : indicator.ar;
    }
    return '';
}

// ==================== الأشهر ====================
const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June',
                 'July', 'August', 'September', 'October', 'November', 'December'];
