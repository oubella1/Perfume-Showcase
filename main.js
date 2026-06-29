document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
            menuToggle.classList.toggle('active');

            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                menuToggle.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });

    const scentCards = document.querySelectorAll('.scent-card');
    const paneContents = document.querySelectorAll('.pane-content');

    scentCards.forEach(card => {
        card.addEventListener('click', () => {

            scentCards.forEach(c => c.classList.remove('active'));
            paneContents.forEach(p => p.classList.remove('active'));

            card.classList.add('active');

            const noteId = card.getAttribute('data-note');
            const targetPane = document.getElementById(`note-${noteId}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    const track = document.querySelector('.carousel-track');
    const cards = Array.from(document.querySelectorAll('.collection-card'));
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const dots = document.querySelectorAll('.dot');

    let currentIndex = 0;

    function updateCarousel(index) {
        if (!track || cards.length === 0) return;

        if (index < 0) index = cards.length - 1;
        if (index >= cards.length) index = 0;

        currentIndex = index;

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = 32;
        const amountToMove = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${amountToMove}px)`;

        cards.forEach((card, idx) => {
            if (idx === currentIndex) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            updateCarousel(currentIndex + 1);
        });

        prevBtn.addEventListener('click', () => {
            updateCarousel(currentIndex - 1);
        });

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetIndex = parseInt(e.target.getAttribute('data-index'));
                updateCarousel(targetIndex);
            });
        });

        window.addEventListener('resize', () => {
            updateCarousel(currentIndex);
        });
    }

    const tSlides = document.querySelectorAll('.testimonial-slide');
    const tPrevBtn = document.querySelector('.prev-t-btn');
    const tNextBtn = document.querySelector('.next-t-btn');
    let tIndex = 0;

    function showTestimonial(index) {
        if (tSlides.length === 0) return;

        if (index < 0) index = tSlides.length - 1;
        if (index >= tSlides.length) index = 0;

        tIndex = index;

        tSlides.forEach((slide, idx) => {
            if (idx === tIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    if (tPrevBtn && tNextBtn) {
        tPrevBtn.addEventListener('click', () => {
            showTestimonial(tIndex - 1);
        });

        tNextBtn.addEventListener('click', () => {
            showTestimonial(tIndex + 1);
        });

        setInterval(() => {
            showTestimonial(tIndex + 1);
        }, 8000);
    }

    const selectBtns = document.querySelectorAll('.order-select-btn');
    const selectDropdown = document.getElementById('selection');

    selectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetProduct = btn.getAttribute('data-product');
            if (selectDropdown) {
                selectDropdown.value = targetProduct;
            }
        });
    });

    const reservationForm = document.getElementById('reservation-form');
    const formMessage = document.getElementById('form-message');

    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submit-btn');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing Reservation...';

            setTimeout(() => {
                const name = document.getElementById('name').value;
                const selectedScent = selectDropdown.options[selectDropdown.selectedIndex].text;

                formMessage.className = 'form-message success';
                formMessage.innerHTML = `Thank you, ${name}! Your reservation for <strong>${selectedScent}</strong> has been received. Our concierge will email you shortly.`;

                reservationForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Reservation';

                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 8000);

            }, 1500);
        });
    }
});
