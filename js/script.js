// SCRIPT BARU UNTUK POP UP PERINGATAN
/*
document.addEventListener('DOMContentLoaded', function() {
    const warningModal = document.getElementById('ageWarningModal');
    const proceedButton = document.getElementById('btnProceed');
    // const goBackButton = document.getElementById('btnGoBack'); // Dihapus

    // Mencegah scroll pada body ketika modal aktif
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';

    // Menampilkan modal ketika halaman dimuat
    warningModal.style.display = 'flex';

    // Tombol Lanjut (Sembunyikan modal)
    proceedButton.addEventListener('click', function() {
        warningModal.style.display = 'none';
        // Kembalikan scroll normal
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
        document.body.style.height = '';
    });

    // Kode untuk goBackButton (Aku Masih Bocil Bang) dihapus.
});
*/
// AKHIR SCRIPT POP UP PERINGATAN

/**
 * 💖 Heart Click Effect
 * Creates a floating heart emoji wherever a link button is clicked.
 */
document.querySelectorAll('.link-btn').forEach(btn => {
    btn.addEventListener('click', e => {
        const heart = document.createElement('div');
        heart.className = 'hearts';
        heart.textContent = '💖';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    });
});

/**
 * ✅ Photocard Slider Logic
 * Handles the infinite scroll and simultaneous image flipping effect.
 * // DIHAPUS
 */
/*
(function initSimultaneousSwitcher() {
    const track = document.querySelector('.photocard-track');
    if (!track) return;

    // 1. Duplicate items for a seamless infinite scroll effect
    track.innerHTML += track.innerHTML;

    const allItems = track.querySelectorAll('.photocard-item');

    const flipImages = () => {
        // Flip all cards to the back
        allItems.forEach(item => item.classList.add('is-flipped'));
        
        // After 2.5 seconds, flip them back to the front
        setTimeout(() => {
            allItems.forEach(item => item.classList.remove('is-flipped'));
        }, 2500);
    };

    // 2. Initial delay before the first flip
    setTimeout(() => {
        flipImages(); // First flip
        
        // 3. Set up a recurring interval for subsequent flips
        setInterval(flipImages, 5000);
    }, 2000);
})();
*/