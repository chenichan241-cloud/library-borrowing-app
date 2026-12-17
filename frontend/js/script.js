
const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const message = document.getElementById('message');

// แสดงหรือซ่อนรหัสผ่าน
togglePassword.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePassword.textContent = 'ซ่อน';
    } else {
        passwordInput.type = 'password';
        togglePassword.textContent = 'แสดง';
    }
});

// ทดลองเข้าสู่ระบบ
loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        message.textContent = 'กรุณากรอกข้อมูลให้ครบถ้วน';
        message.style.color = '#dc2626';
        return;
    }

    message.textContent = 'เข้าสู่ระบบทดลองสำเร็จ';
    message.style.color = '#15803d';

    // ไปยังหน้าเมนูหลัก
    setTimeout(function () {
        window.location.href = 'home.html';
    }, 500);
});

// ปุ่มสมัครสมาชิก
document.getElementById('registerLink').addEventListener('click', function (event) {
    event.preventDefault();
    alert('หน้าสมัครสมาชิกกำลังอยู่ระหว่างการพัฒนา');
});
