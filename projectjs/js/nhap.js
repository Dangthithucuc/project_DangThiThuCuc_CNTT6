// const users = [
//     { id: 1, firstname: "Lê", lastname: "Minh Thu", email: "minhthu@gmail.com", password: "123456" },
//     { id: 2, firstname: "Vũ", lastname: "Hồng Vân", email: "hongvan@yahoo.com", password: "abc123" },
//     { id: 3, firstname: "Đặng", lastname: "Thu Cúc", email: "dangthucuc.2007@gmail.com", password: "thucuc123" }
//     // { id: 4, firstname: "Nguyễn", lastname: "An", email: "nguyenan@gmail.com", password: "123abc" },
//     // { id: 5, firstname: "Trần", lastname: "Bích", email: "tranbich@gmail.com", password: "abc456" },
//     // { id: 6, firstname: "Phạm", lastname: "Cường", email: "phamcuong@gmail.com", password: "cuong123" },
//     // { id: 7, firstname: "Hoàng", lastname: "Dương", email: "hoangduong@gmail.com", password: "duong789" },
//     // { id: 8, firstname: "Lê", lastname: "Hạnh", email: "lehanh@gmail.com", password: "hanh101" },
//     // { id: 9, firstname: "Ngô", lastname: "Kiên", email: "ngokien@gmail.com", password: "kien202" },
//     // { id: 10, firstname: "Đinh", lastname: "Lan", email: "dinhlan@gmail.com", password: "lan303" }
// ];

// let currentUsers = [...users]; 
// const tbody = document.querySelector("tbody");
// const searchInput = document.getElementById("search-input");
// const usersCount = document.getElementById("users");
// const sortBtn = document.querySelector("th img"); 
// const paginationDiv = document.querySelector(".pg div");
// const itemsPerPage = 5;
// let currentPage = 1;


// function renderUsers(list) {
//     tbody.innerHTML = "";
//     const start = (currentPage - 1) * itemsPerPage;
//     const pagedUsers = list.slice(start, start + itemsPerPage);

//     pagedUsers.forEach(user => {
//         const tr = document.createElement("tr");
//         tr.innerHTML = `
//         <td>
//             <div class="user">
//                 <img src="../phần admin/ảnh/Avatar.png" alt="avatar" class="avatar-img">
//                 <div><strong>${user.firstname} ${user.lastname}</strong><br><small>@${user.firstname.toLowerCase()}</small></div>
//             </div>
//         </td>
//         <td>hoạt động</td>
//         <td>${user.email}</td>
//         <td class="actions"><a href="#">block</a><a href="#">unblock</a></td>
//         `;
//         tbody.appendChild(tr);
//     });

//     usersCount.textContent = `${list.length} users`;
//     renderPagination(list.length);
// }


// searchInput.addEventListener("input", () => {
//     const keyword = searchInput.value.toLowerCase();
//     currentUsers = users.filter(u => 
//         (u.firstname + " " + u.lastname).toLowerCase().includes(keyword) || 
//         u.email.toLowerCase().includes(keyword)
//     );
//     currentPage = 1; // reset về trang 1
//     renderUsers(currentUsers);
// });


// let sortAsc = true;
// sortBtn.addEventListener("click", () => {
//     currentUsers.sort((a,b) => {
//         let nameA = (a.firstname + " " + a.lastname).toLowerCase();
//         let nameB = (b.firstname + " " + b.lastname).toLowerCase();
//         return sortAsc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
//     });
//     sortAsc = !sortAsc;
//     renderUsers(currentUsers);
// });


// function renderPagination(totalItems) {
//     paginationDiv.innerHTML = "";
//     const totalPages = Math.ceil(totalItems / itemsPerPage);
//     for (let i=1; i<=totalPages; i++) {
//         const btn = document.createElement("button");
//         btn.textContent = i;
//         if (i === currentPage) btn.classList.add("at");
//         btn.addEventListener("click", () => {
//             currentPage = i;
//             renderUsers(currentUsers);
//         });
//         paginationDiv.appendChild(btn);
//     }
// }


// document.querySelectorAll(".buttonbig").forEach(btn => {
//     btn.addEventListener("click", () => {
//         const totalPages = Math.ceil(currentUsers.length / itemsPerPage);
//         if (btn.textContent.includes("Previous") && currentPage > 1) currentPage--;
//         if (btn.textContent.includes("Next") && currentPage < totalPages) currentPage++;
//         renderUsers(currentUsers);
//     });
// });


// renderUsers(currentUsers);
