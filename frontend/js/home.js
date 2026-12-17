
// ==========================================
// LIBRARY APP - DASHBOARD
// ==========================================

// ตรวจสอบสถานะ Login
const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser) {
    window.location.href = "index.html";
} else {

    // แสดงชื่อสมาชิก
    const userName = document.getElementById("userName");
    const welcomeName = document.getElementById("welcomeName");
    const userAvatar = document.getElementById("userAvatar");

    userName.textContent = currentUser.fullname;
    welcomeName.textContent = "ยินดีต้อนรับ คุณ" + currentUser.fullname;

    userAvatar.textContent = currentUser.fullname.charAt(0);
}


// ==========================================
// แสดงวันที่ปัจจุบัน
// ==========================================

const currentDate = document.getElementById("currentDate");

const today = new Date();

currentDate.textContent = today.toLocaleDateString("th-TH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});


// ==========================================
// ข้อมูลหนังสือตัวอย่าง
// ใช้แสดงสถิติเมื่อยังไม่มีข้อมูลหนังสือ
// ==========================================

const demoBooks = [
    {
        title: "พื้นฐานการเขียนโปรแกรม",
        category: "เทคโนโลยี",
        status: "available"
    },
    {
        title: "การพัฒนาเว็บไซต์",
        category: "คอมพิวเตอร์",
        status: "available"
    },
    {
        title: "การออกแบบฐานข้อมูล",
        category: "เทคโนโลยี",
        status: "borrowed"
    }
];


// ==========================================
// คำนวณสถิติ
// ==========================================

function updateStatistics() {

    const savedBooks = JSON.parse(
        localStorage.getItem("books")
    );

    const books = Array.isArray(savedBooks)
        ? savedBooks
        : demoBooks;

    const users = JSON.parse(
        localStorage.getItem("users")
    ) || [];

    const transactions = JSON.parse(
        localStorage.getItem("borrowRecords")
    ) || [];

    const borrowed = books.filter(book =>
        book.status === "borrowed" ||
        book.isBorrowed === true
    ).length;

    const available = books.length - borrowed;

    document.getElementById("totalBooks").textContent =
        books.length;

    document.getElementById("availableBooks").textContent =
        available;

    document.getElementById("borrowedBooks").textContent =
        borrowed;

    document.getElementById("totalTransactions").textContent =
        transactions.length;

    document.getElementById("bookCount").textContent =
        books.length + " รายการ";

    // จำนวนสมาชิกทั้งหมดเก็บไว้สำหรับต่อยอด
    console.log("สมาชิกทั้งหมด:", users.length);
}

updateStatistics();


// ==========================================
// ระบบค้นหาหนังสือ
// ==========================================

const bookSearch = document.getElementById("bookSearch");
const bookCards = document.querySelectorAll(".book-card");
const noBooks = document.getElementById("noBooks");

bookSearch.addEventListener("input", function() {

    const keyword = bookSearch.value.toLowerCase().trim();

    let found = 0;

    bookCards.forEach(function(card) {

        const title = card.dataset.title.toLowerCase();
        const category = card.dataset.category.toLowerCase();

        const matched =
            title.includes(keyword) ||
            category.includes(keyword);

        card.style.display = matched ? "" : "none";

        if (matched) {
            found++;
        }

    });

    noBooks.hidden = found !== 0;

});


// ==========================================
// แสดงรายการยืม-คืนล่าสุด
// ==========================================

function displayTransactions() {

    const transactions = JSON.parse(
        localStorage.getItem("borrowRecords")
    ) || [];

    const transactionList =
        document.getElementById("transactionList");

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-row">
                    ยังไม่มีรายการยืม-คืน
                </td>
            </tr>
        `;

        return;
    }

    // แสดงรายการล่าสุดไม่เกิน 5 รายการ
    const recentTransactions = transactions.slice(-5).reverse();

    recentTransactions.forEach(function(item) {

        const row = document.createElement("tr");

        const bookName = document.createElement("td");
        bookName.textContent =
            item.bookTitle || item.bookName || item.title || "-";

        const memberName = document.createElement("td");
        memberName.textContent =
            item.fullname || item.username || "-";

        const date = document.createElement("td");
        date.textContent =
            item.borrowDate || item.returnDate || item.date || "-";

        const status = document.createElement("td");
        const statusBadge = document.createElement("span");

        const statusText = item.status || "-";

        statusBadge.textContent = statusText;

        if (
            statusText === "returned" ||
            statusText === "คืนแล้ว"
        ) {
            statusBadge.className = "status-badge returned";
        } else {
            statusBadge.className = "status-badge borrowing";
        }

        status.appendChild(statusBadge);

        row.append(bookName, memberName, date, status);

        transactionList.appendChild(row);

    });

}

displayTransactions();


// ==========================================
// ระบบออกจากระบบ
// ==========================================

document.getElementById("logout").addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        const confirmLogout = confirm(
            "คุณต้องการออกจากระบบหรือไม่?"
        );

        if (confirmLogout) {

            // ลบเฉพาะสถานะผู้ใช้งานปัจจุบัน
            localStorage.removeItem("currentUser");

            window.location.href = "index.html";

        }

    }
);
