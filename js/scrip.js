document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. NAVBAR HOVER (Desktop Only)
       ========================================= */
    if (window.innerWidth > 992) {
        document.querySelectorAll('.navbar .nav-item').forEach(function (everyitem) {
            everyitem.addEventListener('mouseover', function (e) {
                let el_link = this.querySelector('a[data-bs-toggle]');
                if (el_link != null) {
                    let nextEl = el_link.nextElementSibling;
                    el_link.classList.add('show');
                    if (nextEl != null) {
                        nextEl.classList.add('show');
                    }
                }
            });
            everyitem.addEventListener('mouseleave', function (e) {
                let el_link = this.querySelector('a[data-bs-toggle]');
                if (el_link != null) {
                    let nextEl = el_link.nextElementSibling;
                    el_link.classList.remove('show');
                    if (nextEl != null) {
                        nextEl.classList.remove('show');
                    }
                }
            });
        });
    }

    /* =========================================
       2. HERO CANVAS ANIMATION (Safe Check Added)
       ========================================= */
    const heroCanvas = document.getElementById('heroCanvas');
    
    // SAFETY CHECK: Code chalane se pehle check karega ki canvas hai ya nahi
    if (heroCanvas) {
        const ctx = heroCanvas.getContext('2d');
        let particlesArray;

        heroCanvas.width = window.innerWidth;
        heroCanvas.height = window.innerHeight;

        const mouse = { x: null, y: null, radius: 150 };

        window.addEventListener('mousemove', function (event) {
            mouse.x = event.x;
            mouse.y = event.y;
        });

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            update() {
                if (this.x > heroCanvas.width || this.x < 0) this.directionX = -this.directionX;
                if (this.y > heroCanvas.height || this.y < 0) this.directionY = -this.directionY;

                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius + this.size) {
                    if (mouse.x < this.x && this.x < heroCanvas.width - this.size * 10) this.x += 10;
                    if (mouse.x > this.x && this.x > this.size * 10) this.x -= 10;
                    if (mouse.y < this.y && this.y < heroCanvas.height - this.size * 10) this.y += 10;
                    if (mouse.y > this.y && this.y > this.size * 10) this.y -= 10;
                }
                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function init() {
            particlesArray = [];
            let numberOfParticles = (heroCanvas.height * heroCanvas.width) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 3) + 1;
                let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 2) - 1;
                let directionY = (Math.random() * 2) - 1;
                let color = '#d9e1edff';
                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, innerWidth, innerHeight);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connect();
        }

        function connect() {
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                        ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                    if (distance < (heroCanvas.width / 7) * (heroCanvas.height / 7)) {
                        let opacityValue = 1 - (distance / 15000);
                        ctx.strokeStyle = 'rgba(70, 135, 237,' + opacityValue + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        window.addEventListener('resize', function () {
            heroCanvas.width = innerWidth;
            heroCanvas.height = innerHeight;
            mouse.radius = ((heroCanvas.height / 80) * (heroCanvas.height / 80));
            init();
        });

        window.addEventListener('mouseout', function () {
            mouse.x = undefined;
            mouse.y = undefined;
        });

        init();
        animate();
    } // End of Hero Canvas Check


    /* =========================================
       3. TYPEWRITER EFFECT (Safe Check Added)
       ========================================= */
    const typedTextSpan = document.getElementById("typewriter-text");
    if (typedTextSpan) {
        const textArray = ["Web Development", "Digital Marketing", "App Development", "SEO Services"];
        const typingDelay = 100;
        const erasingDelay = 50;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 1100);
            }
        }
        setTimeout(type, newTextDelay + 250);
    }


    /* =========================================
       4. SCROLL REVEAL ANIMATIONS (Global)
       ========================================= */
    // Supports .anim-item (fade-up/left/right) AND .reveal (smooth)
    const animatedElements = document.querySelectorAll('.anim-item, .reveal, .nsp-anim-up');
    
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add generic active class
                    entry.target.classList.add('anim-active', 'active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        animatedElements.forEach(el => observer.observe(el));
    }


    /* =========================================
       5. NUMBER COUNTERS (Safe Check)
       ========================================= */
    const counterSection = document.querySelector('.counter-strip');
    const counters = document.querySelectorAll('.counter-num');

    if (counterSection && counters.length > 0) {
        const speed = 200;
        const startCounters = () => {
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target + "+";
                    }
                };
                updateCount();
            });
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startCounters();
                observer.disconnect();
            }
        });
        observer.observe(counterSection);
    }


    /* =========================================
       6. WHAT WE DO CANVAS (Safe Check)
       ========================================= */
    const wwdCanvas = document.getElementById('wwdCanvas');
    if (wwdCanvas) {
        const ctx = wwdCanvas.getContext('2d');
        wwdCanvas.width = window.innerWidth;
        wwdCanvas.height = window.innerHeight;
        let particles = [];
        const particleCount = 40;

        class Particle {
            constructor() {
                this.x = Math.random() * wwdCanvas.width;
                this.y = Math.random() * wwdCanvas.height;
                this.vx = (Math.random() - 0.5) * 1;
                this.vy = (Math.random() - 0.5) * 1;
                this.size = Math.random() * 3;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > wwdCanvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > wwdCanvas.height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(70, 135, 237, 0.2)";
                ctx.fill();
            }
        }

        function init() {
            for (let i = 0; i < particleCount; i++) particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, wwdCanvas.width, wwdCanvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(70, 135, 237, ${0.1 - distance / 1200})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }
        init();
        animate();
    }


    /* =========================================
       7. BUBBLE CANVAS (Safe Check)
       ========================================= */
    const bubbleCanvas = document.getElementById('bubblesCanvas');
    if (bubbleCanvas) {
        const ctx = bubbleCanvas.getContext('2d');
        bubbleCanvas.width = window.innerWidth;
        bubbleCanvas.height = window.innerHeight;
        let bubblesArray = [];
        const bubbleCount = 20;
        const colors = ['rgba(70, 135, 237, 0.3)', 'rgba(255, 193, 7, 0.3)'];

        class Bubble {
            constructor() {
                this.x = Math.random() * bubbleCanvas.width;
                this.y = Math.random() * bubbleCanvas.height;
                this.dx = (Math.random() - 0.5) * 2;
                this.dy = (Math.random() - 0.5) * 2;
                this.radius = Math.random() * 40 + 10;
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            update() {
                if (this.x + this.radius > bubbleCanvas.width || this.x - this.radius < 0) this.dx = -this.dx;
                if (this.y + this.radius > bubbleCanvas.height || this.y - this.radius < 0) this.dy = -this.dy;
                this.x += this.dx;
                this.y += this.dy;
                this.draw();
            }
        }
        function init() {
            for (let i = 0; i < bubbleCount; i++) bubblesArray.push(new Bubble());
        }
        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, bubbleCanvas.width, bubbleCanvas.height);
            for (let i = 0; i < bubblesArray.length; i++) bubblesArray[i].update();
        }
        init();
        animate();
    }


    /* =========================================
       8. TEAM SLIDER LOGIC (Safe Check)
       ========================================= */
    const nspCards = document.querySelectorAll('.nsp-card');
    if (nspCards.length > 0) {
        let nspIndex = 0;

        function updateTeamSlider() {
            nspCards.forEach(card => {
                card.classList.remove('active', 'prev', 'next');
                card.style.opacity = '';
                card.style.visibility = '';
            });

            const total = nspCards.length;
            let active = nspIndex;
            let next = (nspIndex + 1) % total;
            let prev = (nspIndex - 1 + total) % total;

            nspCards[active].classList.add('active');
            nspCards[next].classList.add('next');
            nspCards[prev].classList.add('prev');
        }

        // Attach function to window so HTML buttons can access it
        window.moveTeamSlide = function(direction) {
            const total = nspCards.length;
            nspIndex = (nspIndex + direction + total) % total;
            updateTeamSlider();
        }

        // Auto Slide
        setInterval(() => { window.moveTeamSlide(1); }, 4000);
        updateTeamSlider();
    }


    /* =========================================
       9. REVIEW SLIDER LOGIC (Safe Check)
       ========================================= */
    const ns3Cards = document.querySelectorAll('.ns3-card');
    if (ns3Cards.length > 0) {
        let ns3Index = 0;

        function updateReviews() {
            ns3Cards.forEach(card => {
                card.classList.remove('active', 'prev', 'next');
            });
            let active = ns3Index;
            let next = (ns3Index + 1) % ns3Cards.length;
            let prev = (ns3Index - 1 + ns3Cards.length) % ns3Cards.length;

            ns3Cards[active].classList.add('active');
            ns3Cards[next].classList.add('next');
            ns3Cards[prev].classList.add('prev');
        }

        // Attach to window for HTML access
        window.moveReview = function(dir) {
            ns3Index = (ns3Index + dir + ns3Cards.length) % ns3Cards.length;
            updateReviews();
        }

        setInterval(() => { window.moveReview(1); }, 5000);
        updateReviews();
    }


    /* =========================================
       10. ELASTIC PANELS (Safe Check)
       ========================================= */
    const panels = document.querySelectorAll('.elastic-panel');
    if (panels.length > 0) {
        const removeActiveClasses = () => {
            panels.forEach(panel => panel.classList.remove('active'));
        };
        panels.forEach(panel => {
            panel.addEventListener('mouseenter', () => {
                if (window.innerWidth > 991) {
                    removeActiveClasses();
                    panel.classList.add('active');
                }
            });
            panel.addEventListener('click', () => {
                removeActiveClasses();
                panel.classList.add('active');
            });
        });
    }


    /* =========================================
       11. WHATSAPP FORM (Safe Check)
       ========================================= */
    const ns2Form = document.getElementById('ns2WhatsappForm');
    if (ns2Form) {
        ns2Form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('ns2Name').value;
            const email = document.getElementById('ns2Email').value;
            const phone = document.getElementById('ns2Phone').value;
            const address = document.getElementById('ns2Address').value;
            const service = document.getElementById('ns2Service').value;
            const msg = document.getElementById('ns2Message').value;

            const text = `*New Inquiry*%0aName: ${name}%0aPhone: ${phone}%0aService: ${service}`;
            const myNum = "918094063118 "; 
            window.open(`https://wa.me/${myNum}?text=${text}`, '_blank');
        });
    }

});



/* =========================================
   PORTFOLIO LOGIC (FILTER + LOAD MORE + SCREENSHOT)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURATION ---
    const itemsPerPage = 6; // Start me 6 dikhenge
    const loadCount = 3;    // Button dabane par 3 aur aayenge
    
    const grid = document.getElementById('portfolio-grid');
    const items = Array.from(document.querySelectorAll('.portfolio-item'));
    const loadBtn = document.getElementById('portfolioLoadMore');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let visibleItems = itemsPerPage;
    let currentFilter = 'all';

    // --- 2. INITIAL SETUP ---
    function initPortfolio() {
        // Start: Show first 6, hide others
        updateVisibility();
        
        // Auto-fetch Screenshots (Thum.io API)
        const autoImages = document.querySelectorAll('.auto-fetch-img');
        autoImages.forEach(img => {
            const url = img.getAttribute('data-website');
            if (url) {
                img.src = `https://image.thum.io/get/width/600/crop/800/${url}`;
            }
        });
    }

    // --- 3. VISIBILITY LOGIC ---
    function updateVisibility() {
        let shownCount = 0;
        let totalFiltered = 0;

        items.forEach(item => {
            const category = item.getAttribute('data-category');
            
            // Check Filter Match
            const matchesFilter = (currentFilter === 'all' || category === currentFilter);
            
            if (matchesFilter) {
                totalFiltered++;
                // Check if within visible limit (Only for 'All' filter)
                if (currentFilter === 'all') {
                    if (shownCount < visibleItems) {
                        item.style.display = 'block';
                        item.classList.add('reveal-item');
                        shownCount++;
                    } else {
                        item.style.display = 'none';
                    }
                } else {
                    // If specific filter is selected, show ALL matches (Disable Load More)
                    item.style.display = 'block';
                    item.classList.add('reveal-item');
                }
            } else {
                item.style.display = 'none';
            }
        });

        // Button Logic
        if (currentFilter === 'all') {
            if (visibleItems >= items.length) {
                loadBtn.style.display = 'none';
            } else {
                loadBtn.style.display = 'inline-block';
            }
        } else {
            // Hide button when filtering specific category
            loadBtn.style.display = 'none';
        }
    }

    // --- 4. BUTTON CLICK (LOAD MORE) ---
    if(loadBtn) {
        loadBtn.addEventListener('click', () => {
            visibleItems += loadCount;
            updateVisibility();
        });
    }

    // --- 5. FILTER CLICK ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle Active Class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Set Filter
            currentFilter = btn.getAttribute('data-filter');
            
            // Reset "Load More" logic when switching back to ALL
            if (currentFilter === 'all') {
                visibleItems = itemsPerPage; 
            }
            
            updateVisibility();
        });
    });

    // Run on Load
    initPortfolio();
});