
// =============================================
// LIBRARY MANAGEMENT SYSTEM
// Dashboard JavaScript + LocalStorage
// =============================================


// =============================================
// 1. ตรวจสอบ Login
// =============================================

const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

if (!currentUser) {
    window.location.href = "index.html";
}


// =============================================
// 2. ข้อมูลตัวอย่าง
// =============================================

const demoBooks = [
    {
        id: 1,
        title: "พื้นฐานการเขียนโปรแกรม",
        author: "John Smith",
        category: "เทคโนโลยี",
        status: "available"
    },
    {
        id: 2,
        title: "การพัฒนาเว็บไซต์",
        author: "David Brown",
        category: "คอมพิวเตอร์",
        status: "available"
    },
    {
        id: 3,
        title: "การออกแบบฐานข้อมูล",
        author: "Sarah Collins",
        category: "เทคโนโลยี",
        status: "borrowed"
    },
    {
        id: 4,
        title: "พื้นฐาน HTML และ CSS",
        author: "Robert James",
        category: "โปรแกรมมิ่ง",
        status: "available"
    },
    {
        id: 5,
        title: "JavaScript สำหรับผู้เริ่มต้น",
        author: "Michael Lee",
        category: "โปรแกรมมิ่ง",
        status: "borrowed"
    }
];


// =============================================
// 3. ดึงข้อมูลจาก LocalStorage
// =============================================

function getData(key, fallback = []) {

    try {

        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : fallback;

    } catch (error) {

        console.error("ไม่สามารถอ่านข้อมูล:", key);

        return fallback;

    }

}

function getBooks() {

    const books = getData("books", []);

    return books.length > 0 ? books : demoBooks;

}

function getUsers() {

    return getData("users", []);

}

function getTransactions() {

    return getData("borrowRecords", []);

}


// =============================================
// 4. แสดงข้อมูลสมาชิกที่ Login
// =============================================

function displayUser() {

    if (!currentUser) return;

    const fullname =
        currentUser.fullname ||
        currentUser.username ||
        "สมาชิก";

    document.getElementById("userName").textContent =
        fullname;

    document.getElementById("userAvatar").textContent =
        fullname.charAt(0).toUpperCase();

    document.getElementById("currentDate").textContent =
        "ยินดีต้อนรับคุณ " + fullname + " เข้าสู่ระบบห้องสมุด";

}

displayUser();


// =============================================
// 5. แสดงวันที่ปัจจุบัน
// =============================================

function displayDate() {

    const today = new Date();

    const dateText = today.toLocaleDateString("th-TH", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("currentDate").textContent =
        dateText;

}

displayDate();


// =============================================
// 6. ตรวจสอบสถานะหนังสือ
// =============================================

function isBorrowed(book) {

    return book.status === "borrowed" ||
           book.status === "ยืมแล้ว" ||
           book.isBorrowed === true;

}

function isReturned(record) {

    return record.status === "returned" ||
           record.status === "คืนแล้ว";

}

function isOverdue(record) {

    if (isReturned(record)) return false;

    const dueDate = record.dueDate || record.returnDueDate;

    if (!dueDate) return false;

    const due = new Date(dueDate);

    if (isNaN(due.getTime())) return false;

    due.setHours(23, 59, 59, 999);

    return due < new Date();

}


// =============================================
// 7. คำนวณสถิติ Dashboard
// =============================================

function updateStatistics() {

    const books = getBooks();

    const users = getUsers();

    const transactions = getTransactions();

    const issued = books.filter(isBorrowed).length;

    const available = books.length - issued;

    const overdue = transactions.filter(isOverdue).length;

    // จำนวนหนังสือ
    document.getElementById("totalBooks").textContent =
        books.length;

    // จำนวนสมาชิก
    document.getElementById("totalMembers").textContent =
        users.length;

    // หนังสือที่ถูกยืม
    document.getElementById("issuedBooksCount").textContent =
        issued;

    // หนังสือที่ว่าง
    document.getElementById("availableBooks").textContent =
        available;

    // หนังสือเกินกำหนด
    document.getElementById("overdueBooks").textContent =
        overdue;

    // กราฟวงกลม
    document.getElementById("donutTotal").textContent =
        books.length;

    document.getElementById("legendAvailable").textContent =
        available;

    document.getElementById("legendIssued").textContent =
        issued - overdue < 0 ? 0 : issued - overdue;

    document.getElementById("legendOverdue").textContent =
        overdue;

    const total = books.length || 1;

    const availablePercent = available / total * 100;

    const overduePercent = Math.min(overdue / total * 100, 100);

    const issuedPercent = Math.max(
        0,
        100 - availablePercent - overduePercent
    );

    document.getElementById("donutChart").style.background =
        `conic-gradient(
            #56b67a 0% ${availablePercent}%,
            #2788c4 ${availablePercent}% ${availablePercent + issuedPercent}%,
            #e47b7b ${availablePercent + issuedPercent}% 100%
        )`;

}

updateStatistics();


// =============================================
// 8. แสดงหนังสือที่กำลังถูกยืม
// =============================================

function displayIssuedBooks() {

    const books = getBooks();

    const transactions = getTransactions();

    const issuedList = document.getElementById("issuedList");

    issuedList.innerHTML = "";

    const issuedBooks = books.filter(isBorrowed);

    if (issuedBooks.length === 0) {

        issuedList.innerHTML = `
            <div class="empty-state">
                ยังไม่มีรายการหนังสือที่ถูกยืม
            </div>
        `;

        return;

    }

    issuedBooks.slice(0, 4).forEach(function(book) {

        const record = [...transactions].reverse().find(item => {

            const title =
                item.bookTitle ||
                item.bookName ||
                item.title;

            return title === book.title && !isReturned(item);

        });

        const item = document.createElement("div");

        item.className = "issued-item";

        const cover = document.createElement("div");
        cover.className = "issued-cover";
        cover.textContent = "📕";

        const details = document.createElement("div");
        details.className = "issued-details";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + (book.author || "-");

        const status = document.createElement("span");
        status.textContent = record && isOverdue(record)
            ? "Overdue"
            : "Currently Issued";

        details.append(title, author, status);

        item.append(cover, details);

        issuedList.appendChild(item);

    });

}

displayIssuedBooks();


// =============================================
// 9. แสดงประวัติการยืม-คืน
// =============================================

function displayActivity() {

    const transactions = getTransactions();

    const activityTable =
        document.getElementById("activityTable");

    activityTable.innerHTML = "";

    if (transactions.length === 0) {

        activityTable.innerHTML = `
            <tr>
                <td colspan="5" class="empty-row">
                    ยังไม่มีประวัติการยืม-คืน
                </td>
            </tr>
        `;

        return;

    }

    const recent = [...transactions].reverse().slice(0, 8);

    recent.forEach(function(record) {

        const bookName =
            record.bookTitle ||
            record.bookName ||
            record.title ||
            "-";

        const memberName =
            record.fullname ||
            record.username ||
            "-";

        const issueDate =
            record.borrowDate ||
            record.date ||
            "-";

        const dueDate =
            record.dueDate ||
            record.returnDueDate ||
            "-";

        const returnDate =
            record.returnDate || "-";

        let statusText = "Borrowing";
        let statusClass = "borrowing";

        if (isReturned(record)) {

            statusText = "Returned";
            statusClass = "returned";

        } else if (isOverdue(record)) {

            statusText = "Overdue";
            statusClass = "overdue";

        }

        const row = document.createElement("tr");

        const bookCell = document.createElement("td");

        const bookWrapper = document.createElement("div");
        bookWrapper.className = "book-cell";

        const cover = document.createElement("div");
        cover.className = "table-cover";
        cover.textContent = "📘";

        const bookInfo = document.createElement("div");

        const bookTitle = document.createElement("strong");
        bookTitle.textContent = bookName;

        const bookSubtitle = document.createElement("small");
        bookSubtitle.textContent = "Library Book";

        bookInfo.append(bookTitle, bookSubtitle);
        bookWrapper.append(cover, bookInfo);
        bookCell.appendChild(bookWrapper);


        const memberCell = document.createElement("td");

        const memberWrapper = document.createElement("div");
        memberWrapper.className = "member-cell";

        const memberTitle = document.createElement("strong");
        memberTitle.textContent = memberName;

        const memberSubtitle = document.createElement("small");
        memberSubtitle.textContent = "Library Member";

        memberWrapper.append(memberTitle, memberSubtitle);
        memberCell.appendChild(memberWrapper);


        const issueCell = document.createElement("td");
        issueCell.textContent =
            issueDate + " / " + dueDate;

        const returnCell = document.createElement("td");
        returnCell.textContent = returnDate;


        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");
        statusBadge.className = "status " + statusClass;
        statusBadge.textContent = statusText;

        statusCell.appendChild(statusBadge);

        row.append(
            bookCell,
            memberCell,
            issueCell,
            returnCell,
            statusCell
        );

        activityTable.appendChild(row);

    });

}

displayActivity();


// =============================================
// 10. แสดงหนังสือแนะนำ
// =============================================

function displayPopularBooks() {

    const books = getBooks();

    const popularBooks =
        document.getElementById("popularBooks");

    popularBooks.innerHTML = "";

    if (books.length === 0) {

        popularBooks.innerHTML = `
            <div class="empty-state">
                ยังไม่มีหนังสือในระบบ
            </div>
        `;

        return;

    }

    books.slice(0, 5).forEach(function(book, index) {

        const item = document.createElement("div");
        item.className = "popular-item";

        const cover = document.createElement("div");
        cover.className = "popular-cover";
        cover.textContent = ["📘", "📙", "📕", "📗", "📔"][index % 5];

        const details = document.createElement("div");
        details.className = "popular-details";

        const title = document.createElement("strong");
        title.textContent = book.title || "ไม่มีชื่อหนังสือ";

        const author = document.createElement("small");
        author.textContent =
            (book.author || "ไม่ระบุผู้แต่ง") +
            " • " +
            (book.category || "ทั่วไป");

        details.append(title, author);

        const count = document.createElement("span");
        count.className = "popular-count";
        count.textContent = isBorrowed(book)
            ? "ถูกยืม"
            : "ว่าง";

        item.append(cover, details, count);

        popularBooks.appendChild(item);

    });

}

displayPopularBooks();


// =============================================
// 11. แสดงสมาชิก
// =============================================

function displayMembers() {

    const users = getUsers();

    const memberList =
        document.getElementById("memberList");

    memberList.innerHTML = "";

    if (users.length === 0) {

        memberList.innerHTML = `
            <div class="empty-state">
                ยังไม่มีสมาชิก
            </div>
        `;

        return;

    }

    users.slice(-5).reverse().forEach(function(user) {

        const fullname =
            user.fullname ||
            user.username ||
            "สมาชิก";

        const item = document.createElement("div");
        item.className = "member-item";

        const avatar = document.createElement("div");
        avatar.className = "member-avatar";
        avatar.textContent = fullname.charAt(0).toUpperCase();

        const details = document.createElement("div");
        details.className = "member-details";

        const name = document.createElement("strong");
        name.textContent = fullname;

        const username = document.createElement("small");
        username.textContent =
            "Username: " + (user.username || "-");

        details.append(name, username);

        item.append(avatar, details);

        memberList.appendChild(item);

    });

}

displayMembers();


// =============================================
// 12. ระบบค้นหาหนังสือ
// =============================================

const globalSearch = document.getElementById("globalSearch");

globalSearch.addEventListener("input", function() {

    const keyword = globalSearch.value
        .trim()
        .toLowerCase();

    const books = getBooks();

    const results = books.filter(function(book) {

        const title = (book.title || "").toLowerCase();

        const author = (book.author || "").toLowerCase();

        const category = (book.category || "").toLowerCase();

        return title.includes(keyword) ||
               author.includes(keyword) ||
               category.includes(keyword);

    });

    const popularBooks =
        document.getElementById("popularBooks");

    popularBooks.innerHTML = "";

    if (results.length === 0) {

        popularBooks.innerHTML = `
            <div class="empty-state">
                ไม่พบหนังสือที่ค้นหา
            </div>
        `;

    } else {

        results.slice(0, 5).forEach(function(book, index) {

            const item = document.createElement("div");
            item.className = "popular-item";

            const cover = document.createElement("div");
            cover.className = "popular-cover";
            cover.textContent = "📘";

            const details = document.createElement("div");
            details.className = "popular-details";

            const title = document.createElement("strong");
            title.textContent = book.title;

            const author = document.createElement("small");
            author.textContent =
                book.author || book.category || "Library Book";

            details.append(title, author);

            item.append(cover, details);

            popularBooks.appendChild(item);

        });

    }

    document.getElementById("books").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// =============================================
// 13. เมนูสำหรับโทรศัพท์
// =============================================

const menuToggle = document.getElementById("menuToggle");

const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", function() {

    sidebar.classList.toggle("open");

});

document.querySelectorAll(".nav-item").forEach(function(item) {

    item.addEventListener("click", function() {

        if (window.innerWidth <= 850) {
            sidebar.classList.remove("open");
        }

    });

});


// =============================================
// 14. ออกจากระบบ
// =============================================

document.getElementById("logout").addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        const confirmLogout = confirm(
            "คุณต้องการออกจากระบบหรือไม่?"
        );

        if (confirmLogout) {

            localStorage.removeItem("currentUser");

            window.location.href = "index.html";

        }

    }
);

