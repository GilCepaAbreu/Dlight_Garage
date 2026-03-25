document.addEventListener("DOMContentLoaded", () => {

    // --- Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const hoverElements = document.querySelectorAll('a, button, .bento-card, .menu-toggle');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });

    // --- Lenis Smooth Scrolling ---
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate GSAP with Lenis
    gsap.registerPlugin(ScrollTrigger);

    // Optional: Synchronize Lenis scrolling with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Hero Intro Animation ---
    const tl = gsap.timeline();
    tl.to('.hero-title', {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    })
        .to('.hero-subtitle', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.7")
        .to('.hero-actions', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.7")
        .to('.scroll-indicator', {
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.5");


    // --- Scroll Animations ---

    // Parallax Effect for elements
    gsap.utils.toArray('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed')) || 1;
        const yOffset = (1 - speed) * 100;
        gsap.to(el, {
            yPercent: yOffset,
            ease: "none",
            scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.section-title, .section-subtitle, .about-text p, .stat-item, .bento-card, .info-item');
    revealElements.forEach((el) => {
        gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, { duration: 1.2 });
            }
        });
    });

});
