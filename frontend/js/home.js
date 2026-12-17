
// ออกจากระบบทดลอง
document.getElementById('logout').addEventListener('click', function (event) {
    event.preventDefault();

    const confirmLogout = confirm('คุณต้องการออกจากระบบหรือไม่?');

    if (confirmLogout) {
        window.location.href = 'index.html';
    }
});
