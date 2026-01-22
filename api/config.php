<?php
/**
 * ملف إعدادات قاعدة البيانات
 * Balsamer Hospital Indicators System - Database Configuration
 * 
 * تاريخ الإنشاء: 1 ديسمبر 2025
 */

// إعدادات قاعدة البيانات
define('DB_HOST', 'localhost');           // عنوان السيرفر
define('DB_NAME', 'balsamer_indicators'); // اسم قاعدة البيانات
define('DB_USER', 'root');                // اسم المستخدم (افتراضي في XAMPP)
define('DB_PASS', '');                    // كلمة المرور (فارغة في XAMPP الافتراضي)
define('DB_CHARSET', 'utf8mb4');          // الترميز (مهم للعربي)

// إعدادات الأمان
define('JWT_SECRET', 'balsamer_hospital_secret_key_2025'); // غيّر هذا في الإنتاج!
define('SESSION_TIMEOUT', 86400); // 24 ساعة

// إعدادات رفع الملفات
define('UPLOAD_DIR', '../uploads/');
define('MAX_FILE_SIZE', 10485760); // 10 MB
define('ALLOWED_EXTENSIONS', ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'jpg', 'jpeg', 'png']);

// الاتصال بقاعدة البيانات
try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET,
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
        ]
    );
    
    // رسالة نجاح (اختياري - احذفها في الإنتاج)
    // echo "✅ Connected to database successfully\n";
    
} catch(PDOException $e) {
    // في حالة فشل الاتصال
    http_response_code(500);
    die(json_encode([
        'success' => false,
        'error' => 'خطأ في الاتصال بقاعدة البيانات',
        'details' => $e->getMessage() // احذف هذا في الإنتاج!
    ]));
}

// إعداد Headers للـ CORS
header('Access-Control-Allow-Origin: *'); // في الإنتاج، حدد النطاق المسموح
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=utf-8');

// التعامل مع OPTIONS request (مهم للـ CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

/**
 * دالة مساعدة: إرجاع استجابة JSON
 */
function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

/**
 * دالة مساعدة: التحقق من صحة البريد الإلكتروني
 */
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

/**
 * دالة مساعدة: تنظيف المدخلات
 */
function cleanInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

/**
 * دالة مساعدة: التحقق من امتداد الملف
 */
function isAllowedFile($filename) {
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    return in_array($ext, ALLOWED_EXTENSIONS);
}

/**
 * دالة مساعدة: إنشاء token بسيط
 */
function generateToken($length = 64) {
    return bin2hex(random_bytes($length / 2));
}

/**
 * دالة مساعدة: تسجيل الأخطاء
 */
function logError($message, $context = []) {
    $logFile = '../logs/error_' . date('Y-m-d') . '.log';
    $logDir = dirname($logFile);
    
    if (!file_exists($logDir)) {
        mkdir($logDir, 0777, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $contextStr = empty($context) ? '' : ' | Context: ' . json_encode($context, JSON_UNESCAPED_UNICODE);
    $logMessage = "[{$timestamp}] {$message}{$contextStr}\n";
    
    file_put_contents($logFile, $logMessage, FILE_APPEND);
}

// تأكد من وجود مجلد الرفع
if (!file_exists(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0777, true);
}

?>
