// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Intro Animation Sequence
    const animateIntro = () => {
        const tl = gsap.timeline();
        
        // Intro animation without freezing body overflow to protect GSAP accurate calculation

        tl.to(".loader-logo", {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power3.out"
        })
        .to(".loader-logo", {
            scale: 1.1,
            duration: 0.5,
            ease: "power1.inOut"
        })
        .to(".loader-logo", {
            opacity: 0,
            scale: 0.5,
            duration: 0.5,
            ease: "power2.in"
        })
        .to(".loader", {
            yPercent: -100,
            duration: 1,
            ease: "expo.inOut",
            onComplete: () => {
                // Start Hero Animations
                animateHero();
                // Refresh scroll trigger calculations once layout is restored
                setTimeout(() => ScrollTrigger.refresh(), 200);
            }
        });
    };

    // Hero Animations
    const animateHero = () => {
        const heroTl = gsap.timeline();
        
        // Background scale effect
        gsap.to(".hero-bg img", {
            scale: 1,
            duration: 2,
            ease: "power2.out"
        });

        heroTl.fromTo(".hero-title", 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        )
        .fromTo(".hero-subtitle", 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.6"
        )
        .fromTo(".hero-buttons a", 
            { y: 20, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" },
            "-=0.4"
        );
    };

    // Start intro sequence
    animateIntro();

    // Scroll Animations
    // About Section
    gsap.from(".about-text", {
        scrollTrigger: {
            trigger: ".about",
            start: "top 85%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".about-image-wrapper", {
        scrollTrigger: {
            trigger: ".about",
            start: "top 85%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".stat-item", {
        scrollTrigger: {
            trigger: ".about",
            start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.4
    });

    // Services
    gsap.from(".service-card", {
        scrollTrigger: {
            trigger: ".services",
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Membership Area Visual (Pricing Table)
    gsap.from(".pricing-table", {
        scrollTrigger: {
            trigger: ".membership",
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    gsap.from(".price-row", {
        scrollTrigger: {
            trigger: ".membership",
            start: "top 85%",
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.2
    });

    gsap.from(".membership-content > *", {
        scrollTrigger: {
            trigger: ".membership",
            start: "top 85%",
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
    });

    // Booking Section Animation
    gsap.from(".booking-form-container", {
        scrollTrigger: {
            trigger: ".booking",
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Contact Box
    gsap.from(".contact-box", {
        scrollTrigger: {
            trigger: ".contact",
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".info-item, .contact-info .section-title, .contact-info p, .social-links", {
        scrollTrigger: {
            trigger: ".contact",
            start: "top 80%",
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.3
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(0, 0, 0, 0.95)";
            navbar.style.padding = "0.8rem 0";
            navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.5)";
        } else {
            navbar.style.background = "rgba(0, 0, 0, 0.2)";
            navbar.style.padding = "1.2rem 0";
            navbar.style.boxShadow = "none";
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if(hamburger) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = hamburger.querySelector("i");
            if(navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");
            } else {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove("active"); // close mobile menu on click
            if(hamburger) {
                const icon = hamburger.querySelector("i");
                if (icon) {
                    icon.classList.remove("fa-times");
                    icon.classList.add("fa-bars");
                }
            }
            
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Refresh ScrollTrigger on window resize (fixes mobile viewport shifting)
    window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
    });

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    // Booking Form WhatsApp Redirect
    const bookingForm = document.getElementById("booking-form");
    if(bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("b-name").value;
            const number = document.getElementById("b-number").value;
            const details = document.getElementById("b-details").value;
            
            const message = `*New Booking / Enquiry*%0A%0A*Name:* ${name}%0A*Number:* ${number}%0A*Details:* ${details}`;
            const whatsappUrl = `https://wa.me/919841780222?text=${message}`;
            
            window.open(whatsappUrl, "_blank");
            bookingForm.reset();
        });
    }

});
