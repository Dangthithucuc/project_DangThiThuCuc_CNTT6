


// articledetails.js

let articles = [
    { id: 1, title: "Học JavaScript cơ bản", entries: "Nhật ký học tập", content: "Hôm nay mình học về biến, hàm và vòng lặp. Mọi thứ khá thú vị...", mood: "Hứng thú", status: "Công khai", image: "", date: "2025-04-05" },
    { id: 2, title: "Chạy bộ buổi sáng", entries: "Nhật ký trải nghiệm", content: "Buổi sáng đi chạy, không khí thật trong lành và dễ chịu...", mood: "Thư giãn", status: "Công khai", image: "", date: "2025-04-04" },
    { id: 3, title: "Cafe chiều chủ nhật", entries: "Nhật ký trải nghiệm", content: "Ngồi một mình trong quán quen, nghe nhạc lofi và viết vài dòng nhật ký...", mood: "Thư giãn", status: "Công khai", image: "", date: "2025-04-03" },
    { id: 4, title: "Deadline đầu tiên của kỳ học", entries: "Nhật ký học tập", content: "Hôm nay mình vừa nộp xong bài tập lớn. Mệt nhưng thấy rất nhẹ nhõm!", mood: "Căng thẳng", status: "Riêng tư", image: "", date: "2025-03-23" },
    { id: 5, title: "Overthinking Everything", entries: "Cảm xúc cá nhân", content: "Lately, I have been overthinking everything that happens in my life...", mood: "Buồn", status: "Công khai", image: "", date: "2025-03-18" },
    { id: 6, title: "Top 10 Javascript frameworks", entries: "Nhật ký học tập", content: "JS frameworks make development easier and faster...", mood: "Hứng thú", status: "Công khai", image: "", date: "2025-03-15" }
];

const COMMON_IMAGE = "../homepage/ảnh/Image (4).png"; 

function getTagClass(category) {
    if (category.includes("học") || category.includes("Work")) return "tag-blue";
    if (category.includes("trải nghiệm")) return "tag-purple";
    if (category.includes("cảm") || category.includes("Cảm")) return "tag-green";
    return "tag-blue";
}

function renderArticleDetails() {
    const articleId = sessionStorage.getItem("selectedArticleId");
    if (!articleId) return;

    const article = articles.find(a => a.id == articleId);
    if (!article) return;

    // Lấy khung container chính
    const mainCard = document.querySelector(".main-card .content-wrapper");
    if (!mainCard) return;

    // Xóa toàn bộ HTML cũ trong khung
    mainCard.innerHTML = "";

    // Render toàn bộ nội dung bài viết
    const postHTML = `
    <div class="post-container">
        <div class="post-content">
            <h2>${article.title}</h2>
            <p>${article.content}</p>
        </div>
    </div>
`;
    

    mainCard.innerHTML = postHTML;
}

// Khi load trang
document.addEventListener("DOMContentLoaded", () => {
    renderArticleDetails();
});