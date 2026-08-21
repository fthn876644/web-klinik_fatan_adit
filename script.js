document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const alertBox = document.getElementById('formAlert');

  if (name.trim() !== '') {
    alertBox.textContent = `Terima kasih ${name}, pesan Anda telah dikirim ke PT fathan Adit Nusantara!`;
    alertBox.classList.remove('hidden');
    
    // Reset form
    this.reset();

    // Sembunyikan alert setelah 4 detik
    setTimeout(() => {
      alertBox.classList.add('hidden');
    }, 4000);
  }
});