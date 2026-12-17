
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    // ตรวจสอบข้อมูลว่าง
    if (!fullname || !username || !password) {
        message.textContent = "กรุณากรอกข้อมูลให้ครบถ้วน";
        return;
    }

    // ตรวจสอบรหัสผ่าน
    if (password !== confirmPassword) {
        message.textContent = "รหัสผ่านไม่ตรงกัน";
        return;
    }

    // ดึงข้อมูลสมาชิกเดิม
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ตรวจสอบชื่อผู้ใช้ซ้ำ
    const existingUser = users.find(user =>
        user.username.toLowerCase() === username.toLowerCase()
    );

    if (existingUser) {
        message.textContent = "ชื่อผู้ใช้นี้ถูกใช้งานแล้ว";
        return;
    }

    // สร้างข้อมูลสมาชิกใหม่
    const newUser = {
        fullname: fullname,
        username: username,
        password: password
    };

    // เพิ่มข้อมูลสมาชิก
    users.push(newUser);

    // บันทึกลง localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("สมัครสมาชิกสำเร็จ!");

    // กลับไปหน้า Login
    window.location.href = "index.html";
});
