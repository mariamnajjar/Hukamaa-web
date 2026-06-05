document.addEventListener('DOMContentLoaded', () => {
    // محاكاة شاشة البداية
    setTimeout(() => {
        showScreen('login-screen');
    }, 2000);

    // التنقل بين الشاشات
    const screens = document.querySelectorAll('.screen');
    
    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // أحداث النقر للتنقل
    document.getElementById('goto-forgot').addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('forgot-password-screen');
    });

    document.getElementById('back-to-login').addEventListener('click', () => {
        showScreen('login-screen');
    });

    document.getElementById('forgot-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showScreen('verify-screen');
    });

    document.getElementById('back-to-forgot').addEventListener('click', () => {
        showScreen('forgot-password-screen');
    });

    document.getElementById('verify-btn').addEventListener('click', () => {
        showScreen('new-password-screen');
    });

    document.getElementById('back-to-verify').addEventListener('click', () => {
        showScreen('verify-screen');
    });

    document.getElementById('new-password-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('تم تغيير كلمة المرور بنجاح!');
        showScreen('login-screen');
    });

    // أحداث الأزرار الأخرى
    document.getElementById('google-login-btn').addEventListener('click', () => {
        alert('تسجيل الدخول باستخدام جوجل (لم يتم التنفيذ بعد)');
    });

    document.getElementById('signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        alert('الانتقال إلى صفحة التسجيل (لم يتم التنفيذ بعد)');
    });

    document.getElementById('resend-code').addEventListener('click', (e) => {
        e.preventDefault();
        alert('إعادة إرسال رمز التحقق (لم يتم التنفيذ بعد)');
    });

    // التعامل مع مدخلات OTP
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && e.target.value.length === 0 && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    // محاكاة تسجيل الدخول
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('تم تسجيل الدخول بنجاح (نسخة تجريبية)');
    });
});
