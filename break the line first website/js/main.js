document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('vibe-preloader');
    const body = document.body;

    // Vibe Preloader Fade Out
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('fade-out');
            body.classList.remove('loading');

            // Completely remove from DOM after transition
            setTimeout(() => {
                preloader.remove();
            }, 1500);
        }
    }, 3500); // 3.5 seconds of vibe video

    const header = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        navMobile.classList.toggle('active');
        document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
    });

    if (window.Swiper) {
        const createSlider = (selector) => {
            new Swiper(selector, {
                slidesPerView: 1.2,
                spaceBetween: 30,
                centeredSlides: true,
                loop: true,
                autoplay: { delay: 4000, disableOnInteraction: false },
                observer: true,
                observeParents: true,
                breakpoints: {
                    768: { slidesPerView: 2.2, spaceBetween: 50 },
                    1200: { slidesPerView: 2.5, spaceBetween: 80 }
                }
            });
        };
        createSlider('.mySwiper');
        createSlider('.mySwiper2');
        createSlider('.mySwiper3');
        createSlider('.mySwiper4');
    }

    // Scroll Effects
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.height = '70px';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.height = '100px';
            header.style.boxShadow = 'none';
        }
    });
});
