// Wait for DOM
document.addEventListener("DOMContentLoaded", (event) => {

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Navbar background change on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.remove('bg-transparent', 'py-6');
            navbar.classList.add('bg-black/90', 'backdrop-blur-md', 'py-4', 'shadow-lg');
        } else {
            navbar.classList.add('bg-transparent', 'py-6');
            navbar.classList.remove('bg-black/90', 'backdrop-blur-md', 'py-4', 'shadow-lg');
        }
    });

    // Hero Section Parallax & Text Reveal
    gsap.to("#hero-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-video-overlay",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    gsap.from("#hero-content", {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2
    });

    // Generic reveal up for text blocks
    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((elem) => {
        gsap.from(elem, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%", // Trigger when top of element hits 85% of viewport
                toggleActions: "play none none reverse"
            }
        });
    });

    // Staggered reveal for Service Cards
    gsap.from(".service-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#services-section",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

    // Staggered reveal for Gallery Items
    gsap.from(".gallery-item", {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.2)",
        scrollTrigger: {
            trigger: "#gallery-section",
            start: "top 75%",
            toggleActions: "play none none reverse"
        }
    });

});
