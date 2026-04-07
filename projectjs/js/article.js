let articles = JSON.parse(localStorage.getItem("articles"));

if (!articles) {
    articles = [
    { id: 1, title: "Học JavaScript cơ bản", entries: "Nhật ký học tập", content: "Hôm nay mình học về biến, hàm và vòng lặp. Mọi thứ khá thú vị...", mood: "Hứng thú", status: "Công khai", image: "", date: "2025-04-05" },
    { id: 2, title: "Chạy bộ buổi sáng", entries: "Nhật ký trải nghiệm", content: "Buổi sáng đi chạy, không khí thật trong lành và dễ chịu...", mood: "Thư giãn", status: "Công khai", image: "", date: "2025-04-04" },
    { id: 3, title: "Cafe chiều chủ nhật", entries: "Nhật ký trải nghiệm", content: "Ngồi một mình trong quán quen, nghe nhạc lofi và viết vài dòng nhật ký...", mood: "Thư giãn", status: "Công khai", image: "", date: "2025-04-03" },

    
    { id: 4, title: "Deadline đầu tiên của kỳ học", entries: "Nhật ký học tập", content: "Hôm nay mình vừa nộp xong bài tập lớn. Mệt nhưng thấy rất nhẹ nhõm!", mood: "Căng thẳng", status: "Riêng tư", image: "", date: "2025-03-23" },
    { id: 5, title: "Overthinking Everything", entries: "Cảm xúc cá nhân", content: "Lately, I have been overthinking everything that happens in my life...", mood: "Buồn", status: "Công khai", image: "", date: "2025-03-18" },
    { id: 6, title: "Top 10 Javascript frameworks", entries: "Nhật ký học tập", content: "JS frameworks make development easier and faster...", mood: "Hứng thú", status: "Công khai", image: "", date: "2025-03-15" }
    ];

    localStorage.setItem("articles", JSON.stringify(articles));
}


function truncate(text, maxLength = 50) {
    return text.length > maxLength
        ? text.substring(0, maxLength) + "..."
        : text;
}

function renderArticles() {
    let tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    articles.forEach(article => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td><img src="../phần admin/ảnh/Bài viết 1.png" width="60" style="border-radius:4px"></td>
            <td><strong>${article.title}</strong></td>
            <td>${article.entries}</td>
            <td title="${article.content}">${truncate(article.content)}</td>
            <td>
                <span class="status-tag ${article.status === "Công khai" ? "public" : "private"}">
                    ${article.status}
                </span>
            </td>
            <td>
                <select onchange="changeStatus(${article.id}, this.value)">
                    <option ${article.status === "Công khai" ? "selected" : ""}>Công khai</option>
                    <option ${article.status === "Riêng tư" ? "selected" : ""}>Riêng tư</option>
                </select>
            </td>
            <td class="actions">
                <a href="#" onclick="editArticle(${article.id})">Sửa</a>
                <a href="#" onclick="deleteArticle(${article.id})">Xóa</a>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function changeStatus(id, value) {
    let index = articles.findIndex(a => a.id === id);
    if (index !== -1) {
        articles[index].status = value;
        localStorage.setItem("articles", JSON.stringify(articles));
        renderArticles();
    }
}

function deleteArticle(id) {
    if (confirm("Bạn chắc chắn muốn xóa?")) {
        articles = articles.filter(a => a.id !== id);
        localStorage.setItem("articles", JSON.stringify(articles));
        renderArticles();
    }
}



renderArticles();
function editArticle(id) {
   
    const article = articles.find(a => a.id === id);
    if (!article) return;

    sessionStorage.setItem("editingArticle", JSON.stringify(article));

    
    window.location.href = "../bài vt/taomoi.html"; 
}

