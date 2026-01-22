<?php
/**
 * API تسجيل الدخول
 * Balsamer Hospital Indicators System - Login API
 * 
 * Endpoint: POST /api/login.php
 * Body: { "username": "string", "password": "string" }
 */

require_once 'config.php';

// التأكد من أن الطلب POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse([
        'success' => false,
        'error' => 'طريقة الطلب غير صحيحة. استخدم POST'
    ], 405);
}

// الحصول على البيانات
$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);

// التحقق من وجود البيانات
if (json_last_error() !== JSON_ERROR_NONE) {
    jsonResponse([
        'success' => false,
        'error' => 'خطأ في صيغة JSON'
    ], 400);
}

$username = isset($input['username']) ? cleanInput($input['username']) : '';
$password = isset($input['password']) ? $input['password'] : '';

// التحقق من البيانات المطلوبة
if (empty($username) || empty($password)) {
    jsonResponse([
        'success' => false,
        'error' => 'اسم المستخدم وكلمة المرور مطلوبة'
    ], 400);
}

try {
    // البحث عن المستخدم
    $stmt = $pdo->prepare("
        SELECT 
            id, 
            username, 
            password_hash, 
            role, 
            email,
            full_name,
            department,
            is_active,
            created_at
        FROM users 
        WHERE username = ? AND is_active = 1
    ");
    
    $stmt->execute([$username]);
    $user = $stmt->fetch();
    
    // التحقق من وجود المستخدم
    if (!$user) {
        // تسجيل محاولة فاشلة
        logError("Failed login attempt for username: {$username}", [
            'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
        ]);
        
        jsonResponse([
            'success' => false,
            'error' => 'اسم المستخدم أو كلمة المرور غير صحيحة'
        ], 401);
    }
    
    // التحقق من كلمة المرور
    if (!password_verify($password, $user['password_hash'])) {
        // تسجيل محاولة فاشلة
        logError("Failed login attempt - wrong password for: {$username}", [
            'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
        ]);
        
        jsonResponse([
            'success' => false,
            'error' => 'اسم المستخدم أو كلمة المرور غير صحيحة'
        ], 401);
    }
    
    // إنشاء Token
    $token = generateToken();
    $expiresAt = date('Y-m-d H:i:s', time() + SESSION_TIMEOUT);
    
    // حفظ الـ Token في قاعدة البيانات
    $stmt = $pdo->prepare("
        INSERT INTO user_sessions (user_id, token, expires_at, ip_address, user_agent)
        VALUES (?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $user['id'],
        $token,
        $expiresAt,
        $_SERVER['REMOTE_ADDR'] ?? 'unknown',
        $_SERVER['HTTP_USER_AGENT'] ?? 'unknown'
    ]);
    
    // تحديث آخر تسجيل دخول
    $stmt = $pdo->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);
    
    // إرجاع البيانات (بدون كلمة المرور!)
    jsonResponse([
        'success' => true,
        'message' => 'تم تسجيل الدخول بنجاح',
        'token' => $token,
        'expiresAt' => $expiresAt,
        'user' => [
            'id' => $user['id'],
            'username' => $user['username'],
            'role' => $user['role'],
            'email' => $user['email'],
            'fullName' => $user['full_name'],
            'department' => $user['department']
        ]
    ], 200);
    
} catch(PDOException $e) {
    // تسجيل الخطأ
    logError("Database error in login: " . $e->getMessage(), [
        'username' => $username
    ]);
    
    jsonResponse([
        'success' => false,
        'error' => 'حدث خطأ في النظام. يرجى المحاولة لاحقاً'
    ], 500);
}

?>
