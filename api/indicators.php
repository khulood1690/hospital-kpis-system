<?php
/**
 * API إدارة المؤشرات
 * Balsamer Hospital Indicators System - Indicators API
 * 
 * Endpoints:
 * - GET    /api/indicators.php          : جلب جميع المؤشرات
 * - GET    /api/indicators.php?id=123   : جلب مؤشر محدد
 * - POST   /api/indicators.php          : إضافة مؤشر جديد
 * - PUT    /api/indicators.php?id=123   : تعديل مؤشر
 * - DELETE /api/indicators.php?id=123   : حذف مؤشر
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    
    // ==================== GET - جلب المؤشرات ====================
    if ($method === 'GET') {
        
        // جلب مؤشر واحد محدد
        if (isset($_GET['id'])) {
            $id = intval($_GET['id']);
            
            $stmt = $pdo->prepare("
                SELECT 
                    i.*,
                    u.username,
                    u.full_name as user_full_name,
                    d.name_ar as department_name
                FROM indicators i
                LEFT JOIN users u ON i.user_id = u.id
                LEFT JOIN departments d ON i.department = d.code
                WHERE i.id = ?
            ");
            
            $stmt->execute([$id]);
            $indicator = $stmt->fetch();
            
            if (!$indicator) {
                jsonResponse([
                    'success' => false,
                    'error' => 'المؤشر غير موجود'
                ], 404);
            }
            
            jsonResponse([
                'success' => true,
                'data' => $indicator
            ]);
        }
        
        // جلب جميع المؤشرات مع إمكانية الفلترة
        $filters = [];
        $params = [];
        
        // فلترة حسب القسم
        if (isset($_GET['department']) && !empty($_GET['department'])) {
            $filters[] = "i.department = ?";
            $params[] = $_GET['department'];
        }
        
        // فلترة حسب المستخدم
        if (isset($_GET['user_id']) && !empty($_GET['user_id'])) {
            $filters[] = "i.user_id = ?";
            $params[] = intval($_GET['user_id']);
        }
        
        // فلترة حسب الشهر
        if (isset($_GET['month']) && !empty($_GET['month'])) {
            $filters[] = "i.indicator_month = ?";
            $params[] = $_GET['month'];
        }
        
        // فلترة حسب السنة
        if (isset($_GET['year']) && !empty($_GET['year'])) {
            $filters[] = "i.indicator_year = ?";
            $params[] = $_GET['year'];
        }
        
        // فلترة حسب الحالة
        if (isset($_GET['status']) && !empty($_GET['status'])) {
            $filters[] = "i.status = ?";
            $params[] = $_GET['status'];
        }
        
        // بناء الاستعلام
        $sql = "
            SELECT 
                i.*,
                u.username,
                u.full_name as user_full_name,
                d.name_ar as department_name
            FROM indicators i
            LEFT JOIN users u ON i.user_id = u.id
            LEFT JOIN departments d ON i.department = d.code
        ";
        
        if (!empty($filters)) {
            $sql .= " WHERE " . implode(" AND ", $filters);
        }
        
        $sql .= " ORDER BY i.created_at DESC";
        
        // إضافة pagination
        $page = isset($_GET['page']) ? intval($_GET['page']) : 1;
        $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 100;
        $offset = ($page - 1) * $limit;
        
        $sql .= " LIMIT ? OFFSET ?";
        $params[] = $limit;
        $params[] = $offset;
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $indicators = $stmt->fetchAll();
        
        // حساب العدد الإجمالي
        $countSql = "SELECT COUNT(*) as total FROM indicators i";
        if (!empty($filters)) {
            $countSql .= " WHERE " . implode(" AND ", $filters);
        }
        
        $countStmt = $pdo->prepare($countSql);
        $countStmt->execute(array_slice($params, 0, -2)); // بدون limit و offset
        $totalCount = $countStmt->fetch()['total'];
        
        jsonResponse([
            'success' => true,
            'data' => $indicators,
            'pagination' => [
                'total' => intval($totalCount),
                'page' => $page,
                'limit' => $limit,
                'totalPages' => ceil($totalCount / $limit)
            ]
        ]);
    }
    
    // ==================== POST - إضافة مؤشر جديد ====================
    elseif ($method === 'POST') {
        
        // الحصول على البيانات
        $department = $_POST['department'] ?? '';
        $indicator_name = $_POST['indicator'] ?? '';
        $indicator_month = $_POST['indicatorMonth'] ?? '';
        $indicator_year = $_POST['indicatorYear'] ?? '';
        $ministerial_user = $_POST['ministerialUser'] ?? '';
        $notes = $_POST['notes'] ?? '';
        $send_date = $_POST['sendDate'] ?? date('Y-m-d');
        $send_time = $_POST['sendTime'] ?? date('H:i:s');
        $status = $_POST['status'] ?? 'مرسل';
        
        // للتبسيط: استخدم user_id من الـ token أو ثابت
        // في الإنتاج: احصل عليه من الـ token
        $user_id = $_POST['user_id'] ?? 1;
        
        // التحقق من البيانات المطلوبة
        if (empty($department) || empty($indicator_name)) {
            jsonResponse([
                'success' => false,
                'error' => 'القسم واسم المؤشر مطلوبان'
            ], 400);
        }
        
        // معالجة رفع الملف
        $file_name = null;
        $file_path = null;
        $file_size = null;
        
        if (isset($_FILES['file']) && $_FILES['file']['error'] === UPLOAD_ERR_OK) {
            $file = $_FILES['file'];
            
            // التحقق من حجم الملف
            if ($file['size'] > MAX_FILE_SIZE) {
                jsonResponse([
                    'success' => false,
                    'error' => 'حجم الملف كبير جداً. الحد الأقصى: 10MB'
                ], 400);
            }
            
            // التحقق من نوع الملف
            if (!isAllowedFile($file['name'])) {
                jsonResponse([
                    'success' => false,
                    'error' => 'نوع الملف غير مسموح به'
                ], 400);
            }
            
            // إنشاء اسم ملف فريد
            $file_name = $file['name'];
            $file_extension = pathinfo($file_name, PATHINFO_EXTENSION);
            $unique_filename = uniqid() . '_' . time() . '.' . $file_extension;
            $file_path = UPLOAD_DIR . $unique_filename;
            
            // رفع الملف
            if (!move_uploaded_file($file['tmp_name'], $file_path)) {
                jsonResponse([
                    'success' => false,
                    'error' => 'فشل رفع الملف'
                ], 500);
            }
            
            $file_size = $file['size'];
        }
        
        // إضافة إلى قاعدة البيانات
        $stmt = $pdo->prepare("
            INSERT INTO indicators 
            (user_id, department, indicator_name, indicator_month, indicator_year, 
             ministerial_user, file_name, file_path, file_size, notes, status, send_date, send_time)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $user_id,
            $department,
            $indicator_name,
            $indicator_month,
            $indicator_year,
            $ministerial_user,
            $file_name,
            $file_path,
            $file_size,
            $notes,
            $status,
            $send_date,
            $send_time
        ]);
        
        $new_id = $pdo->lastInsertId();
        
        // جلب المؤشر المضاف
        $stmt = $pdo->prepare("SELECT * FROM indicators WHERE id = ?");
        $stmt->execute([$new_id]);
        $newIndicator = $stmt->fetch();
        
        jsonResponse([
            'success' => true,
            'message' => 'تم إضافة المؤشر بنجاح',
            'data' => $newIndicator
        ], 201);
    }
    
    // ==================== PUT - تعديل مؤشر ====================
    elseif ($method === 'PUT') {
        
        if (!isset($_GET['id'])) {
            jsonResponse([
                'success' => false,
                'error' => 'معرف المؤشر مطلوب'
            ], 400);
        }
        
        $id = intval($_GET['id']);
        
        // الحصول على البيانات
        $input = json_decode(file_get_contents('php://input'), true);
        
        // التحقق من وجود المؤشر
        $stmt = $pdo->prepare("SELECT * FROM indicators WHERE id = ?");
        $stmt->execute([$id]);
        $indicator = $stmt->fetch();
        
        if (!$indicator) {
            jsonResponse([
                'success' => false,
                'error' => 'المؤشر غير موجود'
            ], 404);
        }
        
        // تحديث الحقول المرسلة فقط
        $updateFields = [];
        $params = [];
        
        $allowedFields = [
            'department', 'indicator_name', 'indicator_month', 'indicator_year',
            'ministerial_user', 'notes', 'status', 'send_date', 'send_time'
        ];
        
        foreach ($allowedFields as $field) {
            if (isset($input[$field])) {
                $updateFields[] = "{$field} = ?";
                $params[] = $input[$field];
            }
        }
        
        if (empty($updateFields)) {
            jsonResponse([
                'success' => false,
                'error' => 'لا توجد حقول للتحديث'
            ], 400);
        }
        
        $params[] = $id;
        
        $sql = "UPDATE indicators SET " . implode(", ", $updateFields) . " WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        
        // جلب المؤشر المحدث
        $stmt = $pdo->prepare("SELECT * FROM indicators WHERE id = ?");
        $stmt->execute([$id]);
        $updatedIndicator = $stmt->fetch();
        
        jsonResponse([
            'success' => true,
            'message' => 'تم تحديث المؤشر بنجاح',
            'data' => $updatedIndicator
        ]);
    }
    
    // ==================== DELETE - حذف مؤشر ====================
    elseif ($method === 'DELETE') {
        
        if (!isset($_GET['id'])) {
            jsonResponse([
                'success' => false,
                'error' => 'معرف المؤشر مطلوب'
            ], 400);
        }
        
        $id = intval($_GET['id']);
        
        // التحقق من وجود المؤشر
        $stmt = $pdo->prepare("SELECT * FROM indicators WHERE id = ?");
        $stmt->execute([$id]);
        $indicator = $stmt->fetch();
        
        if (!$indicator) {
            jsonResponse([
                'success' => false,
                'error' => 'المؤشر غير موجود'
            ], 404);
        }
        
        // حذف الملف إذا كان موجوداً
        if (!empty($indicator['file_path']) && file_exists($indicator['file_path'])) {
            unlink($indicator['file_path']);
        }
        
        // حذف من قاعدة البيانات
        $stmt = $pdo->prepare("DELETE FROM indicators WHERE id = ?");
        $stmt->execute([$id]);
        
        jsonResponse([
            'success' => true,
            'message' => 'تم حذف المؤشر بنجاح'
        ], 200);
    }
    
    // طريقة غير مدعومة
    else {
        jsonResponse([
            'success' => false,
            'error' => 'طريقة HTTP غير مدعومة'
        ], 405);
    }
    
} catch(PDOException $e) {
    logError("Database error in indicators API: " . $e->getMessage());
    
    jsonResponse([
        'success' => false,
        'error' => 'حدث خطأ في النظام'
    ], 500);
} catch(Exception $e) {
    logError("General error in indicators API: " . $e->getMessage());
    
    jsonResponse([
        'success' => false,
        'error' => 'حدث خطأ غير متوقع'
    ], 500);
}

?>
