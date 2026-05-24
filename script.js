document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);


    gsap.from('.cta-title', {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });

    gsap.from('.cta-button', {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.75,
        ease: "back.out(1.7)"
    });

 

    gsap.from('.products-title', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",

        scrollTrigger: {
            trigger: '.products-title',
            start: "top 85%"
        }
    });



    const cards = document.querySelectorAll('.card');

    cards.forEach((card, index) => {

        gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 1,
            delay: index * 0.15,
            ease: "power3.out",

            scrollTrigger: {
                trigger: card,
                start: "top 85%"
            }
        });

    });


    gsap.from('.contact-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",

        scrollTrigger: {
            trigger: '.contact-text',
            start: "top 85%"
        }
    });

    gsap.from('.contact-img', {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",

        scrollTrigger: {
            trigger: '.contact-img',
            start: "top 85%"
        }
    });

    gsap.from('.contact-form', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.35,
        ease: "power3.out",

        scrollTrigger: {
            trigger: '.contact-form',
            start: "top 85%"
        }
    });

});