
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

// Render recent posts (3 bài mới)
function renderRecentPosts() {
    const sorted = articles.slice().sort((a,b) => new Date(b.date) - new Date(a.date));
    const recent3 = sorted.slice(0,3);

    const mainPost = document.querySelector(".main-post");
    const sidePosts = document.querySelector(".side-posts");

    if(!mainPost || !sidePosts) return;

    // Bài mới nhất
    mainPost.setAttribute("data-id", recent3[0].id);
    mainPost.querySelector("img").src = COMMON_IMAGE;
    mainPost.querySelector(".post-date").textContent = "Date: " + recent3[0].date;
    mainPost.querySelector("h3").textContent = recent3[0].title;
    mainPost.querySelector(".post-desc").textContent = recent3[0].content.substring(0,100) + "...";
    mainPost.querySelector(".tag").textContent = recent3[0].entries;
    mainPost.querySelector(".tag").className = "tag " + getTagClass(recent3[0].entries);

    mainPost.addEventListener("click", () => {
        sessionStorage.setItem("selectedArticleId", recent3[0].id);
        window.location.href = "../bài vt/articledetails.html";
    });

    // 2 bài tiếp theo
    sidePosts.innerHTML = recent3.slice(1).map(post => `
        <div class="side-post-item" data-id="${post.id}">
            <img src="${COMMON_IMAGE}" alt="Post Image">
            <div>
                <p class="post-date">Date: ${post.date}</p>
                <h4>${post.title}</h4>
                <p>${post.content.substring(0,100)}...</p>
                <span class="tag ${getTagClass(post.entries)}">${post.entries}</span>
            </div>
        </div>
    `).join("");

    sidePosts.querySelectorAll(".side-post-item").forEach(card => {
        card.addEventListener("click", () => {
            sessionStorage.setItem("selectedArticleId", card.getAttribute("data-id"));
            window.location.href = "../bài vt/articledetails.html";
        });
    });
}

// Render older posts (phần blog-grid)
function renderBlogGrid() {
    const blogContainer = document.querySelector(".blog-grid");
    if(!blogContainer) return;

    const sorted = articles.slice().sort((a,b) => new Date(b.date) - new Date(a.date));
    const olderPosts = sorted.slice(3); // các bài còn lại

    blogContainer.innerHTML = olderPosts.map(post => `
        <div class="post-card" data-id="${post.id}">
            <img src="${COMMON_IMAGE}" alt="Post Image">
            <p class="post-date">Date: ${post.date}</p>
            <h3>${post.title}</h3>
            <p class="post-desc">${post.content.substring(0,100)}...</p>
            <span class="tag ${getTagClass(post.entries)}">${post.entries}</span>
        </div>
    `).join("");

    blogContainer.querySelectorAll(".post-card").forEach(card => {
        card.addEventListener("click", () => {
            sessionStorage.setItem("selectedArticleId", card.getAttribute("data-id"));
            window.location.href = "../bài vt/articledetails.html";
        });
    });
}

// Sign In / Sign Up modal
function setupAuthModal() {
    const signUpBtn = document.getElementById("signUpBtn");
    const signInBtn = document.getElementById("signInBtn");
    const modal = document.getElementById("authModal");
    const modalText = document.getElementById("authModalText");
    const confirmBtn = document.getElementById("confirmAuth");
    const cancelBtn = document.getElementById("cancelAuth");

    function showAuthModal(targetPage) {
        modal.style.display = "flex";
        modalText.textContent = `Bạn có chắc muốn tiếp tục tới trang ${targetPage}?`;

        confirmBtn.replaceWith(confirmBtn.cloneNode(true));
        cancelBtn.replaceWith(cancelBtn.cloneNode(true));

        const newConfirm = document.getElementById("confirmAuth");
        const newCancel = document.getElementById("cancelAuth");

        newConfirm.addEventListener("click", () => {
            modal.style.display = "none";
            if (targetPage === "Sign In") window.location.href = "../phần đăng nhập/login.html";
            else window.location.href = "../phần đky/register.html";
        });

        newCancel.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if(signUpBtn) signUpBtn.addEventListener("click", () => showAuthModal("Sign Up"));
    if(signInBtn) signInBtn.addEventListener("click", () => showAuthModal("Sign In"));
}

// Khi load trang
document.addEventListener("DOMContentLoaded", () => {
    renderRecentPosts();
    renderBlogGrid();
    setupAuthModal();
});