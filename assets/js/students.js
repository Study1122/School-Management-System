
// ================= STUDENT SEARCH ================
const searchInput = document.getElementById("studentSearch");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        const filter = searchInput.value.toLowerCase();
        const rows = document.querySelectorAll(".student-table tbody tr");

        rows.forEach(row => {
            const rowText = row.textContent.toLowerCase();

            if (rowText.includes(filter)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
}


document.addEventListener("DOMContentLoaded", function () {

    const openModal = document.getElementById("openModal");
    const closeModal = document.getElementById("closeModal");
    const modal = document.getElementById("studentModal");
    const form = document.getElementById("studentForm");

    if (openModal) {
        openModal.addEventListener("click", () => {
            modal.style.display = "flex";
        });
    }

    if (closeModal) {
        closeModal.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("studentName").value;
            const studentClass = document.getElementById("studentClass").value;
            const email = document.getElementById("studentEmail").value;
            const status = document.getElementById("studentStatus").value;

            const tableBody = document.querySelector(".student-table tbody");

            const newRow = document.createElement("tr");

            newRow.innerHTML = `
                <td>${Math.floor(Math.random() * 1000)}</td>
                <td>${name}</td>
                <td>${studentClass}</td>
                <td>${email}</td>
                <td><span class="status ${status.toLowerCase()}">${status}</span></td>
                <td>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;

            tableBody.appendChild(newRow);

            modal.style.display = "none";
            form.reset();
        });
    }

});
