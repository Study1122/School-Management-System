// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {

    // ================= Sidebar Toggle =================
    window.toggleSidebar = function () {
        const sidebar = document.querySelector(".sidebar");
        const overlay = document.querySelector(".overlay");

        sidebar.classList.toggle("active");
        overlay.classList.toggle("show");
    };

    // ================= Students Chart =================
    const studentCanvas = document.getElementById("studentsChart");

    if (studentCanvas) {
        new Chart(studentCanvas.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"],
                datasets: [{
                    label: "New Students",
                    data: [30, 45, 28, 60, 40, 75,90,54,68,95,34,67],
                    backgroundColor: "#7C3AED"
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // ================= Fees Chart =================
    const feesCanvas = document.getElementById("feesChart");

    if (feesCanvas) {
        new Chart(feesCanvas.getContext("2d"), {
            type: "line",
            data: {
                labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"],
                datasets: [{
                    label: "Fees Collection",
                    data: [20000, 35000, 28000, 40000, 30000, 50000,70000,40000,60000,26000,78000,56000],
                    borderColor: "#4C1D95",
                    backgroundColor: "rgba(124, 58, 237, 0.2)",
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true
            }
        });
    }

});