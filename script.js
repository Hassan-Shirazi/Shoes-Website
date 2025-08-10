 document.addEventListener('DOMContentLoaded', () => {

        gsap.registerPlugin(ScrollTrigger);
        Splitting();

        const lenis = new Lenis();
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');
        const root = document.documentElement;

        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            root.style.setProperty('--cursor-x', `${mouseX}px`);
            root.style.setProperty('--cursor-y', `${mouseY}px`);
        });

        const animateCursor = () => {
            dotX += (mouseX - dotX) * 0.9;
            dotY += (mouseY - dotY) * 0.9;
            outlineX += (mouseX - outlineX) * 0.1;
            outlineY += (mouseY - outlineY) * 0.1;

            cursorDot.style.transform = `translate(-50%, -50%) translate(${dotX}px, ${dotY}px)`;
            cursorOutline.style.transform = `translate(-50%, -50%) translate(${outlineX}px, ${outlineY}px)`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();
        
        const interactiveElements = document.querySelectorAll('a, button, .product-card, .magnetic-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover-grow'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover-grow'));
        });
        
        document.querySelectorAll('.magnetic-item').forEach(item => {
            item.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(this, { x: x * 0.3, y: y * 0.5, duration: 0.8, ease: "power4.out" });
            });
            item.addEventListener('mouseleave', function() {
                gsap.to(this, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
            });
        });

        const header = document.getElementById('main-header');
        ScrollTrigger.create({
            start: 'top -80',
            end: 99999,
            toggleClass: { className: 'scrolled', target: header }
        });

        const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTimeline
            .from('.hero-bg', { scale: 1.2, duration: 2.5, opacity: 0 })
            .to('.hero-content .char', { y: 0, stagger: 0.04, duration: 1.5 }, "-=2")
            .from('.hero-content p, .hero-content .btn', { y: 30, opacity: 0, stagger: 0.1, duration: 1 }, "-=1.2");
        gsap.to('.hero-bg', { scale: 1, duration: 1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }});

        document.querySelectorAll('.reveal-up').forEach(el => {
            gsap.fromTo(el,
                { y: 60, opacity: 0, skewY: 5 },
                {
                    y: 0, opacity: 1, skewY: 0,
                    duration: 1.2, ease: 'power4.out',
                    delay: parseFloat(el.dataset.delay) || 0,
                    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
                }
            );
        });
        
        document.querySelectorAll('.section-title').forEach(title => {
             gsap.timeline({ scrollTrigger: { trigger: title, start: 'top 90%' } })
                .from(title, { opacity: 0, y: 30, duration: 1 })
                .to(title.querySelector('.divider'), { scaleX: 1, duration: 1, ease: 'power2.inOut' }, '-=0.5');
        });

        gsap.to('#about-img-parallax', {
            y: "0%",
            ease: 'none',
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        gsap.to('.cta-bg', {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.5
            }
        });

        document.querySelectorAll('.testimonial-card').forEach(card => {
            gsap.from(card.querySelectorAll('.stars span'), {
                opacity: 0,
                y: 10,
                stagger: 0.1,
                duration: 0.5,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%'
                }
            });
        });

        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 15;
                const rotateY = -(x - centerX) / 15;
                const shadowX = -(x - centerX) / 20;
                const shadowY = (y - centerY) / 20;
                
                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    scale: 1.05,
                    boxShadow: `${shadowX}px ${shadowY}px 40px rgba(0,0,0,0.5)`,
                    duration: 0.8,
                    ease: 'power3.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    scale: 1,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                    duration: 1,
                    ease: 'elastic.out(1, 0.5)'
                });
            });
        });
    });