
let entries = JSON.parse(localStorage.getItem("entries"));
if (!entries) {
    entries = [
        { id: 1, name: "Nhật ký học tập" },
        { id: 2, name: "Nhật ký mục tiêu và kế hoạch" },
        { id: 3, name: "Nhật ký trải nghiệm- học qua đời sống" }
    ];
    localStorage.setItem("entries", JSON.stringify(entries));
}

// Element DOM
const catInput = document.getElementById('cat-name');
const btnAdd = document.querySelector('.btn-add');
const tableBody = document.querySelector('tbody');
const errorMsg = document.getElementById('error-msg');

let editId = null;

// =========================
// Hàm render danh sách category
// =========================
function renderEntries() {
    tableBody.innerHTML = "";

    entries.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>
                <button class="btn-action btn-edit" onclick="prepareEdit(${item.id})">Edit</button>
                <button class="btn-action btn-delete" onclick="deleteEntry(${item.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Gửi event để các trang khác biết entries đã thay đổi
    localStorage.setItem("entries", JSON.stringify(entries));
    window.dispatchEvent(new Event("storage")); // trigger event cho các trang khác
}

// =========================
// Thêm hoặc Cập nhật category
// =========================
btnAdd.addEventListener('click', () => {
    const nameValue = catInput.value.trim();

    // Kiểm tra rỗng
    if (nameValue === "") {
        errorMsg.innerText = "Vui lòng nhập tên danh mục!";
        catInput.classList.add("error");
        return;
    } else {
        errorMsg.innerText = "";
        catInput.classList.remove("error");
    }

    // Cập nhật nếu đang edit
    if (editId !== null) {
        entries = entries.map(item =>
            item.id === editId ? { ...item, name: nameValue } : item
        );
        editId = null;
        btnAdd.innerText = "Add Category";
    } else {
        // Thêm mới
        const newEntry = {
            id: Date.now(),
            name: nameValue
        };
        entries.push(newEntry);
    }

    catInput.value = "";
    renderEntries();
});

// =========================
// Sửa category
// =========================
window.prepareEdit = function(id) {
    const item = entries.find(e => e.id === id);
    if (item) {
        catInput.value = item.name;
        catInput.focus();
        editId = id;
        btnAdd.innerText = "Update Category";
    }
}

// =========================
// Xóa category
// =========================
window.deleteEntry = function(id) {
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa không?");
    if (confirmDelete) {
        entries = entries.filter(e => e.id !== id);
        renderEntries();
    }
}

// =========================
// Lắng nghe storage event từ các trang khác (nếu category thay đổi)
// =========================
window.addEventListener("storage", () => {
    entries = JSON.parse(localStorage.getItem("entries")) || [];
    renderEntries();
});

// =========================
// Render lần đầu
// =========================
renderEntries();