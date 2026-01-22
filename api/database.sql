-- ====================================================================
-- قاعدة بيانات نظام تتبع مؤشرات مستشفى بلسمر العام
-- Balsamer General Hospital Indicators Tracking System - Database
-- 
-- تاريخ الإنشاء: 1 ديسمبر 2025
-- الإصدار: 1.0
-- ====================================================================

-- إنشاء قاعدة البيانات
CREATE DATABASE IF NOT EXISTS balsamer_indicators 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE balsamer_indicators;

-- ====================================================================
-- جدول المستخدمين
-- ====================================================================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL COMMENT 'اسم المستخدم',
    password_hash VARCHAR(255) NOT NULL COMMENT 'كلمة المرور المشفرة',
    role ENUM('manager', 'employee') NOT NULL COMMENT 'الدور: مدير أو موظف',
    email VARCHAR(100) COMMENT 'البريد الإلكتروني',
    full_name VARCHAR(100) COMMENT 'الاسم الكامل',
    department VARCHAR(100) COMMENT 'القسم',
    phone VARCHAR(20) COMMENT 'رقم الجوال',
    is_active BOOLEAN DEFAULT TRUE COMMENT 'نشط/غير نشط',
    last_login DATETIME COMMENT 'آخر تسجيل دخول',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ الإنشاء',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'تاريخ آخر تحديث',
    
    INDEX idx_username (username),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول المستخدمين';

-- ====================================================================
-- جدول الأقسام
-- ====================================================================
CREATE TABLE IF NOT EXISTS departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(50) UNIQUE NOT NULL COMMENT 'كود القسم',
    name_ar VARCHAR(100) NOT NULL COMMENT 'اسم القسم بالعربي',
    name_en VARCHAR(100) NOT NULL COMMENT 'اسم القسم بالإنجليزي',
    description TEXT COMMENT 'وصف القسم',
    manager_id INT COMMENT 'معرف مدير القسم',
    is_active BOOLEAN DEFAULT TRUE COMMENT 'نشط/غير نشط',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ الإنشاء',
    
    INDEX idx_code (code),
    INDEX idx_is_active (is_active),
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول الأقسام';

-- ====================================================================
-- جدول المؤشرات
-- ====================================================================
CREATE TABLE IF NOT EXISTS indicators (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL COMMENT 'معرف المستخدم',
    department VARCHAR(100) NOT NULL COMMENT 'القسم',
    indicator_name VARCHAR(200) NOT NULL COMMENT 'اسم المؤشر',
    indicator_month VARCHAR(2) NOT NULL COMMENT 'شهر المؤشر (01-12)',
    indicator_year VARCHAR(4) NOT NULL COMMENT 'سنة المؤشر',
    ministerial_user VARCHAR(100) NOT NULL COMMENT 'مستخدم الوزارة',
    status VARCHAR(50) DEFAULT 'مرسل' COMMENT 'حالة المؤشر',
    file_name VARCHAR(255) COMMENT 'اسم الملف الأصلي',
    file_path VARCHAR(500) COMMENT 'مسار الملف',
    file_size INT COMMENT 'حجم الملف بالبايت',
    notes TEXT COMMENT 'ملاحظات',
    send_date DATE NOT NULL COMMENT 'تاريخ الإرسال',
    send_time TIME NOT NULL COMMENT 'وقت الإرسال',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ الإنشاء',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'تاريخ آخر تحديث',
    
    INDEX idx_user_id (user_id),
    INDEX idx_department (department),
    INDEX idx_indicator_month (indicator_month),
    INDEX idx_indicator_year (indicator_year),
    INDEX idx_status (status),
    INDEX idx_send_date (send_date),
    INDEX idx_created_at (created_at),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول المؤشرات';

-- ====================================================================
-- جدول جلسات المستخدمين (Sessions/Tokens)
-- ====================================================================
CREATE TABLE IF NOT EXISTS user_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL COMMENT 'معرف المستخدم',
    token VARCHAR(128) UNIQUE NOT NULL COMMENT 'رمز الجلسة',
    expires_at DATETIME NOT NULL COMMENT 'تاريخ انتهاء الصلاحية',
    ip_address VARCHAR(45) COMMENT 'عنوان IP',
    user_agent TEXT COMMENT 'معلومات المتصفح',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ الإنشاء',
    
    INDEX idx_token (token),
    INDEX idx_user_id (user_id),
    INDEX idx_expires_at (expires_at),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول جلسات المستخدمين';

-- ====================================================================
-- جدول سجل النشاطات (Activity Log)
-- ====================================================================
CREATE TABLE IF NOT EXISTS activity_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT COMMENT 'معرف المستخدم',
    action VARCHAR(100) NOT NULL COMMENT 'نوع العملية',
    entity_type VARCHAR(50) COMMENT 'نوع الكيان (indicator, user, etc)',
    entity_id INT COMMENT 'معرف الكيان',
    details TEXT COMMENT 'تفاصيل النشاط',
    ip_address VARCHAR(45) COMMENT 'عنوان IP',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ النشاط',
    
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='سجل النشاطات';

-- ====================================================================
-- إضافة بيانات تجريبية
-- ====================================================================

-- 1. إضافة مستخدمين تجريبيين
-- كلمة المرور لكل المستخدمين: password
INSERT INTO users (username, password_hash, role, email, full_name, department) VALUES
('manager', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'manager', 'manager@balsamer.gov.sa', 'مدير النظام', 'الإدارة'),
('employee1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'employee1@balsamer.gov.sa', 'موظف الطوارئ', 'emergency'),
('employee2', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'employee2@balsamer.gov.sa', 'موظف التمريض', 'nursing'),
('employee3', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'employee', 'employee3@balsamer.gov.sa', 'موظف الصيدلية', 'pharmacy');

-- 2. إضافة الأقسام
INSERT INTO departments (code, name_ar, name_en, description) VALUES
('medical_admin', 'الإدارة الطبية', 'Medical Administration', 'إدارة الشؤون الطبية والسريرية'),
('emergency', 'الطوارئ', 'Emergency', 'قسم الطوارئ والحالات العاجلة'),
('nursing', 'التمريض', 'Nursing', 'قسم التمريض والرعاية التمريضية'),
('pharmacy', 'الصيدلية', 'Pharmacy', 'قسم الصيدلية والأدوية'),
('laboratory', 'المختبر', 'Laboratory', 'قسم المختبرات الطبية'),
('radiology', 'الأشعة', 'Radiology', 'قسم الأشعة والتصوير الطبي'),
('surgery', 'الجراحة', 'Surgery', 'قسم الجراحة والعمليات'),
('pediatrics', 'طب الأطفال', 'Pediatrics', 'قسم طب الأطفال'),
('obstetrics', 'النساء والولادة', 'Obstetrics & Gynecology', 'قسم النساء والولادة'),
('cardiology', 'القلب', 'Cardiology', 'قسم أمراض القلب'),
('orthopedics', 'العظام', 'Orthopedics', 'قسم جراحة العظام'),
('dentistry', 'طب الأسنان', 'Dentistry', 'قسم طب وجراحة الأسنان'),
('ophthalmology', 'العيون', 'Ophthalmology', 'قسم طب وجراحة العيون'),
('ent', 'الأنف والأذن والحنجرة', 'ENT', 'قسم الأنف والأذن والحنجرة'),
('dermatology', 'الجلدية', 'Dermatology', 'قسم الأمراض الجلدية'),
('psychiatry', 'الطب النفسي', 'Psychiatry', 'قسم الطب النفسي'),
('physical_therapy', 'العلاج الطبيعي', 'Physical Therapy', 'قسم العلاج الطبيعي والتأهيل'),
('nutrition', 'التغذية', 'Nutrition', 'قسم التغذية العلاجية'),
('infection_control', 'مكافحة العدوى', 'Infection Control', 'قسم مكافحة العدوى'),
('quality', 'الجودة', 'Quality', 'قسم الجودة وسلامة المرضى'),
('hr', 'الموارد البشرية', 'Human Resources', 'قسم الموارد البشرية'),
('it', 'تقنية المعلومات', 'Information Technology', 'قسم تقنية المعلومات'),
('finance', 'المالية', 'Finance', 'قسم الشؤون المالية'),
('maintenance', 'الصيانة', 'Maintenance', 'قسم الصيانة والخدمات الفنية'),
('security', 'الأمن', 'Security', 'قسم الأمن والسلامة');

-- 3. إضافة مؤشرات تجريبية
INSERT INTO indicators (user_id, department, indicator_name, indicator_month, indicator_year, ministerial_user, status, notes, send_date, send_time) VALUES
(2, 'emergency', 'عدد حالات الطوارئ', '10', '2025', 'وزارة الصحة', 'مرسل', 'تم الإرسال بنجاح', '2025-11-15', '10:30:00'),
(2, 'emergency', 'متوسط وقت الانتظار', '10', '2025', 'وزارة الصحة', 'مرسل', '', '2025-11-15', '10:35:00'),
(3, 'nursing', 'عدد الممرضين المناوبين', '10', '2025', 'وزارة الصحة', 'مرسل', '', '2025-11-16', '09:20:00'),
(4, 'pharmacy', 'عدد الوصفات الطبية', '10', '2025', 'وزارة الصحة', 'مرسل', '', '2025-11-16', '11:45:00'),
(4, 'pharmacy', 'مخزون الأدوية الحرجة', '10', '2025', 'وزارة الصحة', 'مرسل', 'تحديث شهري', '2025-11-16', '11:50:00');

-- ====================================================================
-- استعلامات مفيدة
-- ====================================================================

-- عرض جميع المستخدمين
-- SELECT * FROM users;

-- عرض جميع الأقسام
-- SELECT * FROM departments;

-- عرض جميع المؤشرات مع تفاصيل المستخدم
-- SELECT i.*, u.username, u.full_name, d.name_ar as department_name
-- FROM indicators i
-- LEFT JOIN users u ON i.user_id = u.id
-- LEFT JOIN departments d ON i.department = d.code
-- ORDER BY i.created_at DESC;

-- إحصائيات المؤشرات حسب القسم
-- SELECT 
--     d.name_ar as department_name,
--     COUNT(i.id) as indicators_count
-- FROM departments d
-- LEFT JOIN indicators i ON d.code = i.department
-- GROUP BY d.id
-- ORDER BY indicators_count DESC;

-- إحصائيات المؤشرات حسب الشهر
-- SELECT 
--     indicator_year,
--     indicator_month,
--     COUNT(*) as total_indicators
-- FROM indicators
-- GROUP BY indicator_year, indicator_month
-- ORDER BY indicator_year DESC, indicator_month DESC;

-- ====================================================================
-- نهاية السكريبت
-- ====================================================================

-- ملاحظة: تذكر تغيير كلمة المرور الافتراضية (password) بعد التنصيب!
