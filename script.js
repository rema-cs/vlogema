document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Fungsionalitas Theme Toggle DIHAPUS ---
    // Semua kode yang berhubungan dengan themeToggle dan localStorage telah dihapus.
    
    // --- 2. Fungsionalitas Dokumentasi ---
    const docButton = document.getElementById('show-docs-btn');
    const docsContainer = document.getElementById('dokumentasi-tambahan');

    if (docButton && docsContainer) {
        // Konten Dokumentasi
        const newDocsText = `cerita adaptasi, kebersamaan, dan kenangan sebelum lulus. Video ini berisi momen seru dan kegiatan yang mewarnai tiga tahun di SMP`;
        
        docsContainer.innerHTML = newDocsText;
        
        docButton.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const isDocsShown = docsContainer.classList.toggle('slide-down');
            
            if (isDocsShown) {
                docButton.textContent = 'Sembunyikan Penjelasan ↑';
            } else {
                docButton.textContent = 'Lihat Penjelasan →';
            }
        });
    }

    // --- 3. Fungsionalitas Parallax Ringan ---
    const heroMedia = document.querySelector('.hero-vlog .vlog-media');
    
    window.addEventListener('scroll', function() {
        if (!heroMedia) return;
        const scrollPos = window.scrollY;
        // Geser 15% dari posisi scroll
        heroMedia.style.transform = `translateY(${scrollPos * 0.15}px)`;
    });

    // --- 4. Fungsionalitas Zoom Video saat Play/Hover ---
    const videoElement = document.querySelector('.video-wrapper video');
    const videoWrapper = document.querySelector('.video-wrapper');

    if (videoElement && videoWrapper) {
        
        // Periksa status awal video (untuk autoplay)
        if (!videoElement.paused) {
            videoWrapper.classList.add('is-playing');
        }

        // Event listener untuk play/pause
        videoElement.addEventListener('play', () => {
            videoWrapper.classList.add('is-playing');
        });

        videoElement.addEventListener('pause', () => {
            videoWrapper.classList.remove('is-playing');
        });
        
        videoElement.addEventListener('ended', () => {
            videoWrapper.classList.remove('is-playing');
        });
    }

    // --- 5. Terapkan Fade-In setelah DOM dimuat penuh ---
    const container = document.querySelector('.container.fade-in');
    if (container) {
        container.classList.add('fade-in');
    }
});