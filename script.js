// Efek klik galeri untuk zoom
const galeriItems = document.querySelectorAll('.galeri-item');
galeriItems.forEach(item => {
    item.addEventListener('click', () => {
        window.open(item.src, '_blank');
    });
});

// Validasi Form Kontak
document.getElementById('kontakForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();
    const status = document.getElementById('statusPesan');

    if (!nama || !email || !pesan) {
        status.textContent = "⚠️ Harap isi semua kolom dengan benar!";
        status.style.color = "red";
        return;
    }

    // Jika valid
    status.textContent = `✅ Terima kasih, ${nama}! Pesanmu sudah terkirim.`;
    status.style.color = "green";
    this.reset();
});
