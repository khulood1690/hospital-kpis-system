/**
 * نظام أمان كلمات المرور - مستشفى بلسمر العام
 * v11.2.0 - 2025-12-09
 * 
 * يوفر تشفير أساسي لكلمات المرور باستخدام Base64 + Salt
 * ملاحظة: هذا تشفير أساسي للحماية المحلية، للإنتاج استخدم bcrypt أو مكتبة تشفير أقوى
 */

const PasswordSecurity = {
    // مفتاح التشفير (في الإنتاج، يجب أن يكون هذا في خادم آمن)
    SALT: 'BalsamerHospital2025_SecureKey',
    
    /**
     * تشفير كلمة المرور
     * @param {string} password - كلمة المرور النصية
     * @returns {string} - كلمة المرور المشفرة
     */
    encrypt(password) {
        if (!password) return '';
        
        try {
            // إضافة SALT
            const saltedPassword = this.SALT + password + this.SALT.split('').reverse().join('');
            
            // تشفير Base64
            const encrypted = btoa(unescape(encodeURIComponent(saltedPassword)));
            
            // إضافة طبقة إضافية من التعقيد
            return this.scramble(encrypted);
        } catch (error) {
            console.error('خطأ في تشفير كلمة المرور:', error);
            return password; // fallback للتوافق
        }
    },
    
    /**
     * فك تشفير كلمة المرور
     * @param {string} encryptedPassword - كلمة المرور المشفرة
     * @returns {string} - كلمة المرور النصية
     */
    decrypt(encryptedPassword) {
        if (!encryptedPassword) return '';
        
        try {
            // إزالة التعقيد الإضافي
            const unscrambled = this.unscramble(encryptedPassword);
            
            // فك تشفير Base64
            const decrypted = decodeURIComponent(escape(atob(unscrambled)));
            
            // إزالة SALT
            const saltStart = this.SALT;
            const saltEnd = this.SALT.split('').reverse().join('');
            
            if (decrypted.startsWith(saltStart) && decrypted.endsWith(saltEnd)) {
                return decrypted.slice(saltStart.length, -saltEnd.length);
            }
            
            return decrypted; // fallback للتوافق
        } catch (error) {
            console.error('خطأ في فك تشفير كلمة المرور:', error);
            return encryptedPassword; // fallback للتوافق
        }
    },
    
    /**
     * تعقيد إضافي للنص المشفر
     * @param {string} text - النص المراد تعقيده
     * @returns {string} - النص المعقد
     */
    scramble(text) {
        return text.split('').map((char, index) => {
            if (index % 2 === 0) {
                return String.fromCharCode(char.charCodeAt(0) + 1);
            }
            return char;
        }).join('');
    },
    
    /**
     * إزالة التعقيد من النص
     * @param {string} text - النص المراد فك تعقيده
     * @returns {string} - النص الأصلي
     */
    unscramble(text) {
        return text.split('').map((char, index) => {
            if (index % 2 === 0) {
                return String.fromCharCode(char.charCodeAt(0) - 1);
            }
            return char;
        }).join('');
    },
    
    /**
     * التحقق من تطابق كلمة المرور
     * @param {string} plainPassword - كلمة المرور النصية
     * @param {string} encryptedPassword - كلمة المرور المشفرة المخزنة
     * @returns {boolean} - هل تتطابق؟
     */
    verify(plainPassword, encryptedPassword) {
        // محاولة فك التشفير والمقارنة
        const decrypted = this.decrypt(encryptedPassword);
        
        // إذا كانت المقارنة المباشرة تعمل (كلمة مرور قديمة غير مشفرة)
        if (plainPassword === encryptedPassword) {
            return true;
        }
        
        // مقارنة كلمة المرور المفكوكة
        return plainPassword === decrypted;
    },
    
    /**
     * ترقية كلمات المرور القديمة
     * يفحص جميع المستخدمين ويشفر كلمات المرور غير المشفرة
     */
    upgradeOldPasswords() {
        try {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            let upgraded = 0;
            
            users.forEach(user => {
                // فحص إذا كانت كلمة المرور غير مشفرة
                // (كلمات المرور القديمة عادة أقصر وأبسط)
                if (user.password && user.password.length < 30) {
                    // محاولة فك التشفير، إذا فشلت فهي غير مشفرة
                    try {
                        const decrypted = this.decrypt(user.password);
                        if (decrypted === user.password) {
                            // كلمة المرور غير مشفرة، نقوم بتشفيرها
                            user.password = this.encrypt(user.password);
                            upgraded++;
                        }
                    } catch {
                        // كلمة المرور غير مشفرة
                        user.password = this.encrypt(user.password);
                        upgraded++;
                    }
                }
            });
            
            if (upgraded > 0) {
                localStorage.setItem('users', JSON.stringify(users));
                console.log(`✅ تم ترقية ${upgraded} كلمة مرور إلى النظام المشفر`);
            }
            
            return upgraded;
        } catch (error) {
            console.error('خطأ في ترقية كلمات المرور:', error);
            return 0;
        }
    },
    
    /**
     * قياس قوة كلمة المرور
     * @param {string} password - كلمة المرور
     * @returns {object} - {strength: 'weak'|'medium'|'strong', score: 0-100, feedback: []}
     */
    checkStrength(password) {
        let score = 0;
        const feedback = [];
        
        if (!password) {
            return { strength: 'weak', score: 0, feedback: ['كلمة المرور فارغة'] };
        }
        
        // الطول
        if (password.length >= 8) {
            score += 20;
        } else {
            feedback.push('استخدم 8 أحرف على الأقل');
        }
        
        if (password.length >= 12) {
            score += 15;
        }
        
        // حروف صغيرة
        if (/[a-z]/.test(password)) {
            score += 15;
        } else {
            feedback.push('أضف حروف صغيرة (a-z)');
        }
        
        // حروف كبيرة
        if (/[A-Z]/.test(password)) {
            score += 15;
        } else {
            feedback.push('أضف حروف كبيرة (A-Z)');
        }
        
        // أرقام
        if (/\d/.test(password)) {
            score += 15;
        } else {
            feedback.push('أضف أرقام (0-9)');
        }
        
        // رموز خاصة
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            score += 20;
        } else {
            feedback.push('أضف رموز خاصة (!@#$%...)');
        }
        
        // تنوع الأحرف
        const uniqueChars = new Set(password.split('')).size;
        if (uniqueChars / password.length > 0.7) {
            score += 10;
        }
        
        // تحديد القوة
        let strength;
        if (score < 40) {
            strength = 'weak';
        } else if (score < 70) {
            strength = 'medium';
        } else {
            strength = 'strong';
        }
        
        return { strength, score, feedback };
    },
    
    /**
     * توليد كلمة مرور عشوائية قوية
     * @param {number} length - طول كلمة المرور (افتراضي: 12)
     * @returns {string} - كلمة المرور المولدة
     */
    generateStrongPassword(length = 12) {
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        const all = lowercase + uppercase + numbers + symbols;
        
        let password = '';
        
        // ضمان احتواء كل نوع
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];
        
        // إكمال الطول
        for (let i = password.length; i < length; i++) {
            password += all[Math.floor(Math.random() * all.length)];
        }
        
        // خلط الأحرف
        return password.split('').sort(() => Math.random() - 0.5).join('');
    }
};

// تصدير للاستخدام في الوحدات
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PasswordSecurity;
}

// تسجيل في النافذة العالمية
if (typeof window !== 'undefined') {
    window.PasswordSecurity = PasswordSecurity;
}

console.log('🔐 نظام أمان كلمات المرور محمّل - v11.2.0');
