
// Animasi sederhana saat halaman dibuka
document.addEventListener("DOMContentLoaded", function() {
    console.log("Website Riwayat Hidup berhasil dibuka!");

    const sections = document.querySelectorAll(".content");

    sections.forEach(function(section) {
        section.addEventListener("mouseenter", function() {
            section.style.transition = "0.3s";
        });
    });
});
