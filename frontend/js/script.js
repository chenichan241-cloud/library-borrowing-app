
// ==================================
// ระบบเข้าสู่ระบบ LIBRARY APP
// ==================================

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// ระบบแสดงและซ่อนรหัสผ่าน
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "ซ่อน";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "แสดง";
    }
});

// ระบบ Login
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = passwordInput.value;

    // ดึงข้อมูลสมาชิกจาก localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // ตรวจสอบบัญชีสมาชิก
    const user = users.find(function (item) {
        return item.username === username &&
               item.password === password;
    });

    if (user) {

        // บันทึกข้อมูลผู้ใช้งานปัจจุบัน
        localStorage.setItem("currentUser", JSON.stringify({
            fullname: user.fullname,
            username: user.username
        }));

        message.textContent = "เข้าสู่ระบบสำเร็จ!";
        message.style.color = "green";

        // ไปยังหน้าเมนูหลัก
        setTimeout(function () {
            window.location.href = "home.html";
        }, 500);

    } else {

        message.textContent = "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
        message.style.color = "red";

    }
});
