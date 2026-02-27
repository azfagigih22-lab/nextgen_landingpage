// ============================
// NAVBAR HAMBURGER MENU
// ============================
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});
// ============================
// TESTIMONIALS SLIDER
// ============================
const wrapper = document.getElementById('testimonialsWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (wrapper && prevBtn && nextBtn) {
    let isDown = false;
    let startX;
    let scrollLeft;

    // Drag to scroll
    wrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        wrapper.style.cursor = 'grabbing';
        startX = e.pageX - wrapper.offsetLeft;
        scrollLeft = wrapper.scrollLeft;
    });

    wrapper.addEventListener('mouseleave', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mouseup', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - wrapper.offsetLeft;
        const walk = (x - startX) * 2;
        wrapper.scrollLeft = scrollLeft - walk;
    });

    // Navigation buttons
    prevBtn.addEventListener('click', () => {
        const cardWidth = wrapper.querySelector('.testimonial-card').offsetWidth + 28;
        wrapper.scrollBy({
            left: -cardWidth,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        const cardWidth = wrapper.querySelector('.testimonial-card').offsetWidth + 28;
        wrapper.scrollBy({
            left: cardWidth,
            behavior: 'smooth'
        });
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    wrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            const cardWidth = wrapper.querySelector('.testimonial-card').offsetWidth + 28;
            wrapper.scrollBy({
                left: cardWidth,
                behavior: 'smooth'
            });
        }
        if (touchEndX > touchStartX + 50) {
            const cardWidth = wrapper.querySelector('.testimonial-card').offsetWidth + 28;
            wrapper.scrollBy({
                left: -cardWidth,
                behavior: 'smooth'
            });
        }
    }
}

const slider = document.getElementById('testimonial');

    nextBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: 350, 
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: -350, 
            behavior: 'smooth'
        });
    });