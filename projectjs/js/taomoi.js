const form = document.getElementById("addForm");
let articles = JSON.parse(localStorage.getItem("articles")) || [];


function checkEmpty(value, errorElement, fieldName) {
    if (!value) {
        errorElement.textContent = `${fieldName} không được để trống`;
        errorElement.style.display = "block";
        errorElement.style.color = "red"; 
        return false;
    }
    return true;
}


const editingArticle = JSON.parse(sessionStorage.getItem("editingArticle"));

if (editingArticle) {
    
    document.getElementById("title").value = editingArticle.title;
    document.getElementById("category").value = editingArticle.entries;
    document.getElementById("mood").value = editingArticle.mood;
    document.getElementById("content").value = editingArticle.content;
    document.querySelector(`input[name="status"][value="${editingArticle.status}"]`).checked = true;

    
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = "Lưu";
}


form.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputTitle = document.getElementById("title");
    const inputCategory = document.getElementById("category");
    const inputMood = document.getElementById("mood");
    const inputContent = document.getElementById("content");

    const errTitle = document.getElementById("error-title");
    const errCategory = document.getElementById("error-category");
    const errMood = document.getElementById("error-mood");
    const errContent = document.getElementById("error-content");

    const successMessage = document.getElementById("success-message");

    const title = inputTitle.value.trim();
    const category = inputCategory.value;
    const mood = inputMood.value;
    const content = inputContent.value.trim();

    // Ẩn lỗi trước khi kiểm tra
    errTitle.style.display = "none";
    errCategory.style.display = "none";
    errMood.style.display = "none";
    errContent.style.display = "none";
    successMessage.style.display = "none";

    let isValid = true;
    if (!checkEmpty(title, errTitle, "Tiêu đề")) isValid = false;
    if (!checkEmpty(category, errCategory, "Danh mục")) isValid = false;
    if (!checkEmpty(mood, errMood, "Mood")) isValid = false;
    if (!checkEmpty(content, errContent, "Nội dung")) isValid = false;

    if (!isValid) return;

    // Nếu đang sửa bài viết
    if (editingArticle) {
        editingArticle.title = title;
        editingArticle.entries = category;
        editingArticle.mood = mood;
        editingArticle.content = content;
        editingArticle.status = document.querySelector('input[name="status"]:checked').value;

        const index = articles.findIndex(a => a.id === editingArticle.id);
        if (index !== -1) {
            articles[index] = editingArticle;
            localStorage.setItem("articles", JSON.stringify(articles));
        }

        sessionStorage.removeItem("editingArticle");
        alert("Cập nhật bài viết thành công!");
        window.location.href = "../homepage/myposts.html";

    } else {
       
        const newArticle = {
            id: articles.length > 0 ? articles[articles.length - 1].id + 1 : 1,
            title: title,
            entries: category,
            content: content,
            mood: mood,
            status: document.querySelector('input[name="status"]:checked').value,
            date: new Date().toISOString().split("T")[0],
            image: "../homepage/ảnh/Image.png"
        };

        articles.push(newArticle);
        localStorage.setItem("articles", JSON.stringify(articles));

        successMessage.textContent = "Thêm bài viết thành công!";
        successMessage.style.display = "block";

        setTimeout(() => {
            window.location.href = "../homepage/myposts.html";
        }, 1000);
    }
});