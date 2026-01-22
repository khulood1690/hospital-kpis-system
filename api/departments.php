<?php
/**
 * API إدارة الأقسام
 * Balsamer Hospital Indicators System - Departments API
 * 
 * Endpoints:
 * - GET /api/departments.php : جلب جميع الأقسام
 */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    
    // ==================== GET - جلب الأقسام ====================
    if ($method === 'GET') {
        
        $stmt = $pdo->query("
            SELECT 
                d.*,
                COUNT(i.id) as indicators_count
            FROM departments d
            LEFT JOIN indicators i ON d.code = i.department
            GROUP BY d.id
            ORDER BY d.name_ar ASC
        ");
        
        $departments = $stmt->fetchAll();
        
        jsonResponse([
            'success' => true,
            'data' => $departments,
            'total' => count($departments)
        ]);
    }
    
    // طريقة غير مدعومة
    else {
        jsonResponse([
            'success' => false,
            'error' => 'طريقة HTTP غير مدعومة'
        ], 405);
    }
    
} catch(PDOException $e) {
    logError("Database error in departments API: " . $e->getMessage());
    
    jsonResponse([
        'success' => false,
        'error' => 'حدث خطأ في النظام'
    ], 500);
}

?>
