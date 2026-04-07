const form = document.getElementById("addForm");
const inputTitle = document.getElementById("title");
const inputCategory = document.getElementById("category");
const inputMood = document.getElementById("mood");
const inputContent = document.getElementById("content");

const errTitle = document.getElementById("error-title");
const errCategory = document.getElementById("error-category");
const errMood = document.getElementById("error-mood");
const errContent = document.getElementById("error-content");

const successMessage = document.getElementById("success-message");

// =========================
// Lấy dữ liệu
// =========================
let articles = JSON.parse(localStorage.getItem("articles")) || [];
let categories = [];

// =========================
// Load lại categories mới nhất
// =========================
function loadCategories() {
    categories = JSON.parse(localStorage.getItem("entries")) || [];
}

// =========================
// Render dropdown category
// =========================
function renderCategoryDropdown() {
    loadCategories();

    inputCategory.innerHTML = "<option value=''>--Chọn danh mục--</option>";

    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat.id;
        option.textContent = cat.name;
        inputCategory.appendChild(option);
    });
}

// =========================
// TỰ ĐỘNG CẬP NHẬT
// =========================

// Khi load trang
renderCategoryDropdown();

// Khi quay lại tab (rất quan trọng)
window.addEventListener("focus", renderCategoryDropdown);

// Khi localStorage thay đổi từ tab khác
window.addEventListener("storage", renderCategoryDropdown);

// Khi trang chủ đề tự dispatch event
window.addEventListener("categoriesUpdated", renderCategoryDropdown);


// =========================
// Validate
// =========================
function checkEmpty(value, errorElement, fieldName) {
    if (!value) {
        errorElement.textContent = `${fieldName} không được để trống`;
        errorElement.style.display = "block";
        errorElement.style.color = "red";
        return false;
    }
    return true;
}

// =========================
// Submit form
// =========================
form.addEventListener("submit", function(e) {
    e.preventDefault();

    // reset lỗi
    errTitle.style.display = "none";
    errCategory.style.display = "none";
    errMood.style.display = "none";
    errContent.style.display = "none";
    successMessage.style.display = "none";

    const title = inputTitle.value.trim();
    const categoryId = inputCategory.value;
    const mood = inputMood.value;
    const content = inputContent.value.trim();
    const statusInput = document.querySelector('input[name="status"]:checked');
    const status = statusInput ? statusInput.value : "draft";

    let isValid = true;

    if (!checkEmpty(title, errTitle, "Tiêu đề")) isValid = false;
    if (!checkEmpty(categoryId, errCategory, "Danh mục")) isValid = false;
    if (!checkEmpty(mood, errMood, "Mood")) isValid = false;
    if (!checkEmpty(content, errContent, "Nội dung")) isValid = false;

    if (!isValid) return;

    const newArticle = {
        id: articles.length > 0 ? articles[articles.length - 1].id + 1 : 1,
        title: title,
        entries: parseInt(categoryId),
        mood: mood,
        content: content,
        status: status,
        date: new Date().toISOString().split("T")[0],
        image: "../phần admin/ảnh/Bài viết mới.png"
    };

    articles.push(newArticle);
    localStorage.setItem("articles", JSON.stringify(articles));

    successMessage.textContent = "Thêm bài viết thành công!";
    successMessage.style.display = "block";

    setTimeout(() => {
        window.location.href = "../phần admin/article.html";
    }, 1000);
});