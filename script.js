document.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // Penanganan Formulir Janji Temu
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nama = document.getElementById('nama').value;
            const layanan = document.getElementById('layananSelect').value;
            const tanggal = document.getElementById('tanggal').value;

            alert(`Terima kasih ${nama}, permohonan janji temu untuk ${layanan} pada tanggal ${tanggal} berhasil dikirim. Kami akan menghubungi Anda segera.`);
            
            bookingForm.reset();
        });
    }
});