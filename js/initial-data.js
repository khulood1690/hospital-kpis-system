/**
 * ملف البيانات الأولية - Initial Data
 * يحتوي على الأقسام والمؤشرات الافتراضية لمستشفى بلسمر العام
 * تم التحديث: 2025-12-18 - القائمة الكاملة بـ 12 قسم و 75+ مؤشر مع التكرارية
 */

// الأقسام - 12 قسماً
const DEPARTMENTS = [
    {
        id: 'dept-001',
        name_ar: 'الطب المنزلي',
        name_en: 'Home Medicine',
        icon: 'fas fa-home-heart',
        color: '#8B5CF6'
    },
    {
        id: 'dept-002',
        name_ar: 'تجربة المريض',
        name_en: 'Patient Experience',
        icon: 'fas fa-user-check',
        color: '#10B981'
    },
    {
        id: 'dept-003',
        name_ar: 'الإحصاء',
        name_en: 'Statistics',
        icon: 'fas fa-chart-bar',
        color: '#3B82F6'
    },
    {
        id: 'dept-004',
        name_ar: 'الإدارة الطبية',
        name_en: 'Medical Administration',
        icon: 'fas fa-user-md',
        color: '#EF4444'
    },
    {
        id: 'dept-005',
        name_ar: 'الجودة',
        name_en: 'Quality',
        icon: 'fas fa-award',
        color: '#F59E0B'
    },
    {
        id: 'dept-006',
        name_ar: 'المختبر',
        name_en: 'Laboratory',
        icon: 'fas fa-flask',
        color: '#06B6D4'
    },
    {
        id: 'dept-007',
        name_ar: 'العلاج الطبيعي',
        name_en: 'Physical Therapy',
        icon: 'fas fa-dumbbell',
        color: '#EC4899'
    },
    {
        id: 'dept-008',
        name_ar: 'الطوارئ',
        name_en: 'Emergency',
        icon: 'fas fa-ambulance',
        color: '#DC2626'
    },
    {
        id: 'dept-009',
        name_ar: 'الصيدلية',
        name_en: 'Pharmacy',
        icon: 'fas fa-pills',
        color: '#059669'
    },
    {
        id: 'dept-010',
        name_ar: 'الموارد البشرية',
        name_en: 'Human Resources',
        icon: 'fas fa-users',
        color: '#7C3AED'
    },
    {
        id: 'dept-011',
        name_ar: 'الصحة العامة',
        name_en: 'Public Health',
        icon: 'fas fa-heartbeat',
        color: '#14B8A6'
    },
    {
        id: 'dept-012',
        name_ar: 'المراجعة الإكلينيكية',
        name_en: 'Clinical Audit',
        icon: 'fas fa-stethoscope',
        color: '#F97316'
    }
];

// المؤشرات - مع التكرارية لكل مؤشر
const INDICATORS = [
    // 1. الطب المنزلي - 13 مؤشر (كلها شهري)
    {
        id: 'ind-001',
        department_id: 'dept-001',
        name_ar: 'رعاية المرضى',
        name_en: 'Patient Care',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-002',
        department_id: 'dept-001',
        name_ar: 'سقوط المرضى وقرح الفراش',
        name_en: 'Patient Falls and Bedsores',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 5,
        unit: 'حالة'
    },
    {
        id: 'ind-003',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى المسجلين بالطب المنزلي',
        name_en: 'Number of Registered Home Medicine Patients',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 100,
        unit: 'مريض'
    },
    {
        id: 'ind-004',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى الذين تم إدخالهم شهرياً بالطب المنزلي',
        name_en: 'Number of Monthly Admitted Home Medicine Patients',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 50,
        unit: 'مريض'
    },
    {
        id: 'ind-005',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى الذين تم إخراجهم شهرياً بالطب المنزلي',
        name_en: 'Number of Monthly Discharged Home Medicine Patients',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 45,
        unit: 'مريض'
    },
    {
        id: 'ind-006',
        department_id: 'dept-001',
        name_ar: 'عدد الزيارات المنفذة بالطب المنزلي',
        name_en: 'Number of Home Medicine Visits Conducted',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 200,
        unit: 'زيارة'
    },
    {
        id: 'ind-007',
        department_id: 'dept-001',
        name_ar: 'عدد الفرقة الطبية بالطب المنزلي',
        name_en: 'Number of Home Medicine Medical Team',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 10,
        unit: 'موظف'
    },
    {
        id: 'ind-008',
        department_id: 'dept-001',
        name_ar: 'الأداء بالطب المنزلي',
        name_en: 'Home Medicine Performance',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-009',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى الذين تم تقييمهم عن طريق مقاييس خاصة بالطب المنزلي',
        name_en: 'Number of Patients Assessed via Home Medicine Specific Scales',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 80,
        unit: 'مريض'
    },
    {
        id: 'ind-010',
        department_id: 'dept-001',
        name_ar: 'عدد القوى العاملة بالطب المنزلي',
        name_en: 'Home Medicine Workforce Count',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 15,
        unit: 'موظف'
    },
    {
        id: 'ind-011',
        department_id: 'dept-001',
        name_ar: 'جدول الزائر السري بالطب المنزلي',
        name_en: 'Home Medicine Mystery Visitor Schedule',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 4,
        unit: 'زيارة'
    },
    {
        id: 'ind-012',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى الذين لهم زيارة في الأسبوع',
        name_en: 'Number of Patients with Weekly Visits',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 60,
        unit: 'مريض'
    },
    {
        id: 'ind-013',
        department_id: 'dept-001',
        name_ar: 'عدد المرضى المصابين بالقرح السريرية',
        name_en: 'Number of Patients with Pressure Ulcers',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 3,
        unit: 'مريض'
    },

    // 2. تجربة المريض - 2 مؤشر
    {
        id: 'ind-014',
        department_id: 'dept-002',
        name_ar: 'رفع البيانات الأسبوعي لتجربة المريض',
        name_en: 'Weekly Patient Experience Data Upload',
        frequency_ar: 'أسبوعي',
        frequency_en: 'Weekly',
        target: 100,
        unit: '%'
    },
    {
        id: 'ind-015',
        department_id: 'dept-002',
        name_ar: 'الزائر السري لتجربة المريض',
        name_en: 'Patient Experience Mystery Visitor',
        frequency_ar: 'ربع سنوي',
        frequency_en: 'Quarterly',
        target: 85,
        unit: '%'
    },

    // 3. الإحصاء - 1 مؤشر
    {
        id: 'ind-016',
        department_id: 'dept-003',
        name_ar: 'الإحصاء',
        name_en: 'Statistics',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },

    // 4. الإدارة الطبية - 4 مؤشرات (كلها شهري)
    {
        id: 'ind-017',
        department_id: 'dept-004',
        name_ar: 'وفيات حديثي الولادة',
        name_en: 'Neonatal Mortality',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 2,
        unit: 'حالة'
    },
    {
        id: 'ind-018',
        department_id: 'dept-004',
        name_ar: 'إحصائية مرضى الرعاية المديدة والإقامة الطويلة',
        name_en: 'Long-term Care and Extended Stay Patients Statistics',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 30,
        unit: 'مريض'
    },
    {
        id: 'ind-019',
        department_id: 'dept-004',
        name_ar: 'إحصائية الجالية اليمنية',
        name_en: 'Yemeni Community Statistics',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 50,
        unit: 'مراجع'
    },
    {
        id: 'ind-020',
        department_id: 'dept-004',
        name_ar: 'إحصائية المبتورين',
        name_en: 'Amputees Statistics',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 5,
        unit: 'حالة'
    },

    // 5. الجودة - 18 مؤشر (17 شهري + 1 ربع سنوي)
    {
        id: 'ind-021',
        department_id: 'dept-005',
        name_ar: 'غرفة العمليات',
        name_en: 'Operating Room',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-022',
        department_id: 'dept-005',
        name_ar: 'التمريض',
        name_en: 'Nursing',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-023',
        department_id: 'dept-005',
        name_ar: 'المختبر',
        name_en: 'Laboratory',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-024',
        department_id: 'dept-005',
        name_ar: 'قسم الطوارئ',
        name_en: 'Emergency Department',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-025',
        department_id: 'dept-005',
        name_ar: 'قسم الصيدلية',
        name_en: 'Pharmacy Department',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-026',
        department_id: 'dept-005',
        name_ar: 'إدارة الأسرة',
        name_en: 'Bed Management',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-027',
        department_id: 'dept-005',
        name_ar: 'رضا المرضى',
        name_en: 'Patient Satisfaction',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-028',
        department_id: 'dept-005',
        name_ar: 'عيادة كبار السن',
        name_en: 'Elderly Clinic',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-029',
        department_id: 'dept-005',
        name_ar: 'مكافحة العدوى',
        name_en: 'Infection Control',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-030',
        department_id: 'dept-005',
        name_ar: 'إدارة الالتزام',
        name_en: 'Compliance Management',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-031',
        department_id: 'dept-005',
        name_ar: 'الإدارة',
        name_en: 'Administration',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-032',
        department_id: 'dept-005',
        name_ar: 'أداء',
        name_en: 'Performance',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-033',
        department_id: 'dept-005',
        name_ar: 'الصيانة',
        name_en: 'Maintenance',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-034',
        department_id: 'dept-005',
        name_ar: 'الصحة الإلكترونية',
        name_en: 'E-Health',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-035',
        department_id: 'dept-005',
        name_ar: 'قسم الموارد البشرية',
        name_en: 'Human Resources Department',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-036',
        department_id: 'dept-005',
        name_ar: 'شكاوى المرضى',
        name_en: 'Patient Complaints',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 10,
        unit: 'شكوى'
    },
    {
        id: 'ind-037',
        department_id: 'dept-005',
        name_ar: 'الرضاعة الطبيعية',
        name_en: 'Breastfeeding',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-038',
        department_id: 'dept-005',
        name_ar: 'QPSA',
        name_en: 'QPSA',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-039',
        department_id: 'dept-005',
        name_ar: 'وازن',
        name_en: 'Wazen',
        frequency_ar: 'ربع سنوي',
        frequency_en: 'Quarterly',
        target: 85,
        unit: '%'
    },

    // 6. المختبر - 3 مؤشرات (بدون تكرارية)
    {
        id: 'ind-040',
        department_id: 'dept-006',
        name_ar: 'إحصائية الخدمات المخبرية',
        name_en: 'Laboratory Services Statistics',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-041',
        department_id: 'dept-006',
        name_ar: 'عينتي',
        name_en: 'My Sample',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-042',
        department_id: 'dept-006',
        name_ar: 'تدوير العينة بين الطوارئ',
        name_en: 'Sample Turnaround in Emergency',
        target: 60,
        unit: 'دقيقة'
    },

    // 7. العلاج الطبيعي - 1 مؤشر
    {
        id: 'ind-043',
        department_id: 'dept-007',
        name_ar: 'أداء التأهيل الطبي',
        name_en: 'Medical Rehabilitation Performance',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },

    // 8. الطوارئ - 1 مؤشر
    {
        id: 'ind-044',
        department_id: 'dept-008',
        name_ar: 'إحصائية مراجعي أقسام الطوارئ',
        name_en: 'Emergency Department Visitors Statistics',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 500,
        unit: 'مراجع'
    },

    // 9. الصيدلية - 2 مؤشر
    {
        id: 'ind-045',
        department_id: 'dept-009',
        name_ar: 'السلامة الدوائية',
        name_en: 'Medication Safety',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-046',
        department_id: 'dept-009',
        name_ar: 'القوى العاملة',
        name_en: 'Workforce',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 12,
        unit: 'موظف'
    },

    // 10. الموارد البشرية - 1 مؤشر
    {
        id: 'ind-047',
        department_id: 'dept-010',
        name_ar: 'الأداء الوظيفي',
        name_en: 'Job Performance',
        frequency_ar: 'ربع سنوي',
        frequency_en: 'Quarterly',
        target: 85,
        unit: '%'
    },

    // 11. الصحة العامة - 22 مؤشر
    {
        id: 'ind-048',
        department_id: 'dept-011',
        name_ar: 'مركز بلسمر - مستعد',
        name_en: 'Balsamer Center - Ready',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-049',
        department_id: 'dept-011',
        name_ar: 'مركز حوراء - مستعد',
        name_en: 'Hawraa Center - Ready',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-050',
        department_id: 'dept-011',
        name_ar: 'مركز خارف - مستعد',
        name_en: 'Kharif Center - Ready',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-051',
        department_id: 'dept-011',
        name_ar: 'مركز سدوان - مستعد',
        name_en: 'Sudwan Center - Ready',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-052',
        department_id: 'dept-011',
        name_ar: 'مركز بلسمر - العيادات الإفتراضية',
        name_en: 'Balsamer Center - Virtual Clinics',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-053',
        department_id: 'dept-011',
        name_ar: 'مركز حوراء - العيادات الإفتراضية',
        name_en: 'Hawraa Center - Virtual Clinics',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-054',
        department_id: 'dept-011',
        name_ar: 'مركز خارف - العيادات الإفتراضية',
        name_en: 'Kharif Center - Virtual Clinics',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-055',
        department_id: 'dept-011',
        name_ar: 'مركز سدوان - العيادات الإفتراضية',
        name_en: 'Sudwan Center - Virtual Clinics',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-056',
        department_id: 'dept-011',
        name_ar: 'مركز بلسمر - إستخدام البرامج الإلكترونية',
        name_en: 'Balsamer Center - Electronic Programs Usage',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-057',
        department_id: 'dept-011',
        name_ar: 'مركز حوراء - إستخدام البرامج الإلكترونية',
        name_en: 'Hawraa Center - Electronic Programs Usage',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-058',
        department_id: 'dept-011',
        name_ar: 'مركز خارف - إستخدام البرامج الإلكترونية',
        name_en: 'Kharif Center - Electronic Programs Usage',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-059',
        department_id: 'dept-011',
        name_ar: 'مركز سدوان - إستخدام البرامج الإلكترونية',
        name_en: 'Sudwan Center - Electronic Programs Usage',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-060',
        department_id: 'dept-011',
        name_ar: 'مركز بلسمر - مسارات التحول الوطني',
        name_en: 'Balsamer Center - National Transformation Paths',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-061',
        department_id: 'dept-011',
        name_ar: 'مركز حوراء - مسارات التحول الوطني',
        name_en: 'Hawraa Center - National Transformation Paths',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-062',
        department_id: 'dept-011',
        name_ar: 'مركز خارف - مسارات التحول الوطني',
        name_en: 'Kharif Center - National Transformation Paths',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-063',
        department_id: 'dept-011',
        name_ar: 'مركز سدوان - مسارات التحول الوطني',
        name_en: 'Sudwan Center - National Transformation Paths',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-064',
        department_id: 'dept-011',
        name_ar: 'المراكز - الصحة المدرسية',
        name_en: 'Centers - School Health',
        frequency_ar: 'أسبوعي',
        frequency_en: 'Weekly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-065',
        department_id: 'dept-011',
        name_ar: 'الحملات المدرسية للتطعيمات',
        name_en: 'School Vaccination Campaigns',
        frequency_ar: 'موسمي',
        frequency_en: 'Seasonal',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-066',
        department_id: 'dept-011',
        name_ar: 'مركز بلسمر - مدراء المراكز',
        name_en: 'Balsamer Center - Center Directors',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-067',
        department_id: 'dept-011',
        name_ar: 'مركز حوراء - مدراء المراكز',
        name_en: 'Hawraa Center - Center Directors',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-068',
        department_id: 'dept-011',
        name_ar: 'مركز خارف - مدراء المراكز',
        name_en: 'Kharif Center - Center Directors',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-069',
        department_id: 'dept-011',
        name_ar: 'مركز سدوان - مدراء المراكز',
        name_en: 'Sudwan Center - Center Directors',
        target: 85,
        unit: '%'
    },

    // 12. المراجعة الإكلينيكية - 10 مؤشرات (كلها شهري)
    {
        id: 'ind-070',
        department_id: 'dept-012',
        name_ar: 'مؤشرات وحدة العناية المركزة',
        name_en: 'ICU Indicators',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-071',
        department_id: 'dept-012',
        name_ar: 'مؤشرات الطوارئ',
        name_en: 'Emergency Indicators',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-072',
        department_id: 'dept-012',
        name_ar: 'مؤشر الولادات والرضاعة الطبيعية',
        name_en: 'Births and Breastfeeding Indicator',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 90,
        unit: '%'
    },
    {
        id: 'ind-073',
        department_id: 'dept-012',
        name_ar: 'مؤشر حالات الحمل عالي الخطورة الذين تتم متابعتهم خلال النصف الأول من الحمل',
        name_en: 'High-Risk Pregnancy Cases Monitored During First Half',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 95,
        unit: '%'
    },
    {
        id: 'ind-074',
        department_id: 'dept-012',
        name_ar: 'مؤشر الوفيات أثناء التنويم في المستشفى بسبب حالات محددة',
        name_en: 'Mortality During Hospitalization for Specific Cases',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 2,
        unit: 'حالة'
    },
    {
        id: 'ind-075',
        department_id: 'dept-012',
        name_ar: 'مؤشر الإنعاش القلبي الرئوي',
        name_en: 'CPR Indicator',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 80,
        unit: '%'
    },
    {
        id: 'ind-076',
        department_id: 'dept-012',
        name_ar: 'مؤشر العناية المركزة لحديثي الولادة',
        name_en: 'Neonatal ICU Indicator',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-077',
        department_id: 'dept-012',
        name_ar: 'معدل السقوط وحدوث قرح الفراش للمرضى المنومين',
        name_en: 'Fall Rate and Bedsores for Hospitalized Patients',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 5,
        unit: 'حالة'
    },
    {
        id: 'ind-078',
        department_id: 'dept-012',
        name_ar: 'معدل وحدة العناية المركزة للأطفال',
        name_en: 'Pediatric ICU Rate',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 85,
        unit: '%'
    },
    {
        id: 'ind-079',
        department_id: 'dept-012',
        name_ar: 'معدل إصابة المرضى المنومين أو الذين خرجوا خلال 90 يوماً بالجلطة الرئوية أو الخثرات الوريدية',
        name_en: 'Rate of Pulmonary Embolism or Venous Thrombosis in Hospitalized or Discharged Patients within 90 Days',
        frequency_ar: 'شهري',
        frequency_en: 'Monthly',
        target: 3,
        unit: 'حالة'
    }
];

// دالة تحميل البيانات الأولية
function loadInitialData() {
    // إصدار جديد - نحتاج لمسح البيانات القديمة
    const currentVersion = 'v19.0.0';
    const savedVersion = localStorage.getItem('dataVersion');
    
    // إذا كان الإصدار مختلف، امسح البيانات القديمة
    if (savedVersion !== currentVersion) {
        console.log('🔄 إصدار جديد - مسح البيانات القديمة...');
        localStorage.removeItem('departments');
        localStorage.removeItem('indicators');
        localStorage.setItem('dataVersion', currentVersion);
    }
    
    // تحميل الأقسام إذا لم تكن موجودة
    if (!localStorage.getItem('departments')) {
        localStorage.setItem('departments', JSON.stringify(DEPARTMENTS));
        console.log('✅ تم تحميل الأقسام الأولية (12 قسم)');
    }
    
    // تحميل المؤشرات إذا لم تكن موجودة
    if (!localStorage.getItem('indicators')) {
        localStorage.setItem('indicators', JSON.stringify(INDICATORS));
        console.log('✅ تم تحميل المؤشرات الأولية (79 مؤشر)');
    }
    
    console.log('📊 البيانات المحملة:', {
        departments: JSON.parse(localStorage.getItem('departments') || '[]').length,
        indicators: JSON.parse(localStorage.getItem('indicators') || '[]').length
    });
}

// استدعاء الدالة تلقائياً عند تحميل الملف
if (typeof window !== 'undefined') {
    loadInitialData();
}
