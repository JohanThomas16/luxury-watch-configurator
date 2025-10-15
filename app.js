// GSAP Setup and Plugins
gsap.registerPlugin(ScrollTrigger);

// Global variables for state management
let isLoading = true;
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.nav-dot');
let testimonialInterval;

// Luxury watch app state
let currentWatchColor = 'rose-gold';
let isRotating = false;
let rotationAngle = 0;
let cartItems = [];
let wishlistItems = [];
let currentFilter = 'all';
let particleAnimations = [];

// Loading Animation
function initLoadingAnimation() {
    const loadingBar = document.querySelector('.loading-bar');
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingLogo = document.querySelector('.loading-logo');
    
    // Animate loading logo
    gsap.fromTo(loadingLogo, {
        scale: 0,
        rotation: -180
    }, {
        scale: 1,
        rotation: 0,
        duration: 1,
        ease: "back.out(1.7)"
    });
    
    // Animate loading bar with luxury timing
    gsap.to(loadingBar, {
        width: '100%',
        duration: 2.5,
        ease: "power2.inOut",
        onComplete: () => {
            // Elegant exit animation
            const tl = gsap.timeline();
            tl.to(loadingScreen, {
                scale: 0.95,
                duration: 0.5,
                ease: "power2.inOut"
            })
            .to(loadingScreen, {
                opacity: 0,
                duration: 0.5,
                ease: "power2.inOut",
                onComplete: () => {
                    loadingScreen.style.display = 'none';
                    isLoading = false;
                    initMainAnimations();
                }
            }, '-=0.2');
        }
    });
}

// Main animations initialization
function initMainAnimations() {
    initNavigation();
    initHeroAnimations();
    initProductShowcase();
    initCollectionAnimations();
    initScrollTriggerAnimations();
    initInteractiveElements();
    initTestimonialCarousel();
    initFormAnimations();
    initLuxuryParticles();
    initShoppingCart();
    initWishlist();
    initQuickView();
    initCartSidebar();
}

// Navigation animations
function initNavigation() {
    const nav = document.querySelector('.nav');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Slide navigation down
    gsap.to(nav, {
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
    });
    
    // Mobile menu toggle
    let menuOpen = false;
    navToggle.addEventListener('click', () => {
        menuOpen = !menuOpen;
        
        if (menuOpen) {
            navMenu.classList.add('active');
            gsap.to('.hamburger-line', {
                rotation: (i) => i === 0 ? 45 : i === 1 ? 0 : -45,
                y: (i) => i === 0 ? 6 : i === 1 ? 0 : -6,
                opacity: (i) => i === 1 ? 0 : 1,
                duration: 0.3,
                ease: "power2.inOut"
            });
        } else {
            navMenu.classList.remove('active');
            gsap.to('.hamburger-line', {
                rotation: 0,
                y: 0,
                opacity: 1,
                duration: 0.3,
                ease: "power2.inOut"
            });
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    scrollTo: targetSection.offsetTop - 80,
                    duration: 1,
                    ease: "power2.inOut"
                });
            }
            
            // Close mobile menu if open
            if (menuOpen) {
                navToggle.click();
            }
        });
    });
}

// Hero section animations
function initHeroAnimations() {
    // Hero text animations with luxury timing
    const timeline = gsap.timeline({ delay: 0.5 });
    
    timeline
        .fromTo('.brand-badge', {
            scale: 0,
            rotation: -10
        }, {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        })
        .to('.word', {
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.15
        }, '-=0.3')
        .fromTo('.hero-subtitle', {
            opacity: 0,
            y: 20
        }, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, '-=0.5')
        .fromTo('.hero-pricing', {
            opacity: 0,
            scale: 0.8
        }, {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, '-=0.3')
        .fromTo('.hero-cta .btn', {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1
        }, '-=0.2')
        .to('.scroll-indicator', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out"
        }, '-=0.1');
}

// ScrollTrigger animations
function initScrollTriggerAnimations() {
    // Section title animations
    gsap.utils.toArray('.title-word').forEach((word, i) => {
        gsap.to(word, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: word,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.1
        });
    });
    
    // Product cards animation
    gsap.utils.toArray('.product-card').forEach((card, i) => {
        gsap.fromTo(card, {
            y: 80,
            opacity: 0,
            scale: 0.8,
            rotationY: 15
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            rotationY: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.1
        });
    });
    
    // Heritage cards animation
    gsap.utils.toArray('.heritage-card').forEach((card, i) => {
        gsap.fromTo(card, {
            y: 60,
            opacity: 0,
            scale: 0.9
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.15
        });
    });
    
    // Collection filters animation
    gsap.fromTo('.collection-filters', {
        y: 30,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.collection-filters',
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    });
    
    // Stats animation
    gsap.utils.toArray('.stat-item').forEach((item, i) => {
        const number = item.querySelector('.stat-number');
        const progressBar = item.querySelector('.progress-bar');
        const target = parseFloat(number.dataset.target);
        
        ScrollTrigger.create({
            trigger: item,
            start: "top 80%",
            onEnter: () => {
                // Animate number counter
                gsap.to({ value: 0 }, {
                    value: target,
                    duration: 2,
                    ease: "power2.out",
                    onUpdate: function() {
                        const current = this.targets()[0].value;
                        if (target % 1 === 0) {
                            number.textContent = Math.round(current);
                        } else {
                            number.textContent = current.toFixed(1);
                        }
                        
                        // Add suffix for specific stats
                        const label = item.querySelector('.stat-label').textContent;
                        if (label.includes('Years')) {
                            number.textContent += '+';
                        } else if (label.includes('Satisfaction')) {
                            number.textContent += '%';
                        } else if (label.includes('Timepieces')) {
                            number.textContent += '+';
                        } else if (label.includes('Craftsmen')) {
                            // No suffix for craftsmen count
                        }
                    }
                });
                
                // Animate progress bar
                gsap.to(progressBar, {
                    width: '100%',
                    duration: 2,
                    ease: "power2.out",
                    delay: 0.5
                });
            }
        });
    });
    
    // General scroll animations for other elements
    gsap.utils.toArray('.contact-method, .newsletter-signup').forEach((element, i) => {
        gsap.fromTo(element, {
            y: 40,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            delay: i * 0.1
        });
    });
}

// Product showcase animations
function initProductShowcase() {
    const productRotation = document.getElementById('productRotation');
    const watchFace = document.querySelector('.watch-face');
    const colorOptions = document.querySelectorAll('.color-option');
    
    // Watch rotation on drag
    let startX = 0;
    let isDragging = false;
    
    productRotation.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        productRotation.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - startX;
        rotationAngle += deltaX * 0.5;
        
        gsap.set(watchFace, {
            rotationY: rotationAngle
        });
        
        startX = e.clientX;
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
        productRotation.style.cursor = 'grab';
    });
    
    // Auto rotation
    gsap.to(watchFace, {
        rotationY: 360,
        duration: 20,
        ease: "none",
        repeat: -1
    });
    
    // Color switching
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const color = option.dataset.color;
            const hex = option.dataset.hex;
            
            // Update active state
            colorOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            // Animate color change
            gsap.to(watchFace, {
                scale: 0.9,
                duration: 0.2,
                ease: "power2.inOut",
                onComplete: () => {
                    // Update watch color
                    if (color === 'rose-gold') {
                        watchFace.style.background = 'linear-gradient(135deg, #D4AF37, #B8860B)';
                    } else if (color === 'steel') {
                        watchFace.style.background = 'linear-gradient(135deg, #C0C0C0, #A8A8A8)';
                    } else if (color === 'black') {
                        watchFace.style.background = 'linear-gradient(135deg, #2C2C2C, #000000)';
                    }
                    
                    gsap.to(watchFace, {
                        scale: 1,
                        duration: 0.3,
                        ease: "back.out(1.7)"
                    });
                }
            });
            
            currentWatchColor = color;
        });
    });
}

// Collection filtering animations
function initCollectionAnimations() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Animate filter change
            gsap.to(productCards, {
                scale: 0.8,
                opacity: 0.3,
                duration: 0.3,
                ease: "power2.inOut",
                onComplete: () => {
                    // Show/hide products
                    productCards.forEach(card => {
                        const cardCategory = card.dataset.category;
                        const shouldShow = category === 'all' || cardCategory === category;
                        
                        if (shouldShow) {
                            card.style.display = 'block';
                            gsap.to(card, {
                                scale: 1,
                                opacity: 1,
                                duration: 0.4,
                                ease: "back.out(1.7)",
                                delay: Math.random() * 0.2
                            });
                        } else {
                            gsap.to(card, {
                                scale: 0,
                                opacity: 0,
                                duration: 0.2,
                                onComplete: () => {
                                    card.style.display = 'none';
                                }
                            });
                        }
                    });
                }
            });
            
            currentFilter = category;
        });
    });
    
    // Product card hover effects
    productCards.forEach(card => {
        const watchPreview = card.querySelector('.watch-preview');
        const productActions = card.querySelector('.product-actions');
        
        card.addEventListener('mouseenter', () => {
            gsap.to(watchPreview, {
                scale: 1.05,
                rotation: 15,
                duration: 0.4,
                ease: "power2.out"
            });
            
            gsap.to(productActions, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(watchPreview, {
                scale: 1,
                rotation: 0,
                duration: 0.4,
                ease: "power2.out"
            });
            
            gsap.to(productActions, {
                opacity: 0,
                y: -10,
                duration: 0.2,
                ease: "power2.out"
            });
        });
    });
}

// Shopping cart functionality
function initShoppingCart() {
    const cartBtn = document.getElementById('cartBtn');
    const cartCount = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    
    // Event delegation for dynamically added buttons
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const btn = e.target.closest('.add-to-cart');
            
            // Get product info
            const productCard = btn.closest('.product-card') || btn.closest('.modal-info');
            let productName = 'Heritage Collection GMT';
            let productPrice = 12500;
            
            if (productCard) {
                const nameEl = productCard.querySelector('.product-name, h3');
                const priceEl = productCard.querySelector('.product-price, .modal-price');
                
                if (nameEl) productName = nameEl.textContent;
                if (priceEl) {
                    const priceText = priceEl.textContent.replace(/[^0-9]/g, '');
                    productPrice = parseInt(priceText) || 12500;
                }
            }
            
            // Add to cart animation
            gsap.to(btn, {
                scale: 0.95,
                duration: 0.1,
                ease: "power2.out",
                onComplete: () => {
                    // Update cart
                    const item = {
                        id: Date.now(),
                        name: productName,
                        price: productPrice,
                        image: 'linear-gradient(135deg, #D4AF37, #B8860B)'
                    };
                    
                    cartItems.push(item);
                    updateCartCount();
                    updateCartDisplay();
                    
                    // Success feedback
                    const originalText = btn.querySelector('.btn-text').textContent;
                    btn.querySelector('.btn-text').textContent = 'Added! ✓';
                    
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.2,
                        ease: "back.out(1.7)"
                    });
                    
                    setTimeout(() => {
                        btn.querySelector('.btn-text').textContent = originalText;
                    }, 2000);
                }
            });
        }
    });
    
    function updateCartCount() {
        const count = cartItems.length;
        cartCount.textContent = count;
        
        if (count > 0) {
            gsap.to(cartCount, {
                scale: 1.3,
                duration: 0.2,
                ease: "back.out(1.7)",
                onComplete: () => {
                    gsap.to(cartCount, {
                        scale: 1,
                        duration: 0.2,
                        ease: "power2.out"
                    });
                }
            });
        }
    }
    
    function updateCartDisplay() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <p>Your cart is empty</p>
                    <p class="empty-cart-subtitle">Discover our exclusive timepiece collection</p>
                </div>
            `;
            cartTotal.textContent = '$0';
        } else {
            const total = cartItems.reduce((sum, item) => sum + item.price, 0);
            
            cartItemsContainer.innerHTML = cartItems.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-image" style="background: ${item.image}"></div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    </div>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                </div>
            `).join('');
            
            cartTotal.textContent = `$${total.toLocaleString()}`;
            
            // Add remove functionality
            cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const itemId = parseInt(btn.dataset.id);
                    cartItems = cartItems.filter(item => item.id !== itemId);
                    updateCartCount();
                    updateCartDisplay();
                });
            });
        }
    }
}

// Wishlist functionality
function initWishlist() {
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistCount = document.querySelector('.wishlist-count');
    const wishlistBtns = document.querySelectorAll('.wishlist-btn, .add-wishlist');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const isActive = btn.classList.contains('active');
            
            if (isActive) {
                // Remove from wishlist
                btn.classList.remove('active');
                wishlistItems = wishlistItems.filter(item => item.id !== btn.dataset.id);
            } else {
                // Add to wishlist
                btn.classList.add('active');
                wishlistItems.push({ id: btn.dataset.id || Date.now(), name: 'Watch' });
                
                // Heart animation
                gsap.to(btn, {
                    scale: 1.2,
                    duration: 0.2,
                    ease: "back.out(1.7)",
                    onComplete: () => {
                        gsap.to(btn, {
                            scale: 1,
                            duration: 0.2,
                            ease: "power2.out"
                        });
                    }
                });
            }
            
            updateWishlistCount();
        });
    });
    
    function updateWishlistCount() {
        const count = wishlistItems.length;
        wishlistCount.textContent = count;
        
        if (count > 0) {
            gsap.to(wishlistCount, {
                scale: 1.3,
                duration: 0.2,
                ease: "back.out(1.7)",
                onComplete: () => {
                    gsap.to(wishlistCount, {
                        scale: 1,
                        duration: 0.2,
                        ease: "power2.out"
                    });
                }
            });
        }
    }
}

// Luxury particle effects
function initLuxuryParticles() {
    const particleContainer = document.querySelector('.luxury-particles');
    
    // Create floating particles
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(212, 175, 55, ${Math.random() * 0.3 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        particleContainer.appendChild(particle);
        
        // Animate particle
        gsap.to(particle, {
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
            duration: Math.random() * 10 + 10,
            ease: "none",
            repeat: -1,
            yoyo: true
        });
        
        gsap.to(particle, {
            opacity: Math.random() * 0.5 + 0.3,
            duration: Math.random() * 3 + 2,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true
        });
    }
}

// Interactive elements
function initInteractiveElements() {
    // Button ripple effect
    document.querySelectorAll('.ripple-effect').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            gsap.set(ripple, {
                width: size,
                height: size,
                x: x,
                y: y,
                scale: 0,
                opacity: 1
            });
            
            gsap.to(ripple, {
                scale: 1,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    });
    
    // Heritage card hover effects
    document.querySelectorAll('.heritage-card').forEach(card => {
        const hoverEffect = card.querySelector('.heritage-hover-effect');
        const bgColor = card.dataset.bg;
        
        if (hoverEffect && bgColor) {
            hoverEffect.style.background = bgColor;
        }
        
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -5,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Navigation link hover effects
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                scale: 1.05,
                duration: 0.2,
                ease: "power2.out"
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
            });
        });
    });
}

// Testimonial carousel
function initTestimonialCarousel() {
    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
            testimonialDots[i].classList.remove('active');
            
            if (i === index) {
                testimonial.classList.add('active');
                testimonialDots[i].classList.add('active');
                
                gsap.fromTo(testimonial, {
                    x: 50,
                    opacity: 0
                }, {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out"
                });
            }
        });
        currentTestimonial = index;
    }
    
    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(next);
    }
    
    // Dot navigation
    testimonialDots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showTestimonial(i);
            resetTestimonialInterval();
        });
    });
    
    // Auto-advance testimonials
    function resetTestimonialInterval() {
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
    }
    
    resetTestimonialInterval();
    
    // Pause on hover
    const testimonialContainer = document.querySelector('.testimonials-container');
    testimonialContainer.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });
    
    testimonialContainer.addEventListener('mouseleave', () => {
        resetTestimonialInterval();
    });
}

// Form animations
function initFormAnimations() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        const focusLine = input.nextElementSibling;
        
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.2,
                ease: "power2.out"
            });
            
            if (focusLine && focusLine.classList.contains('input-focus-line')) {
                gsap.to(focusLine, {
                    width: '100%',
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
        
        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.2,
                ease: "power2.out"
            });
            
            if (focusLine && focusLine.classList.contains('input-focus-line')) {
                gsap.to(focusLine, {
                    width: '0%',
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
        });
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.querySelector('.btn-text').textContent;
            
            // Animate button
            gsap.to(submitBtn, {
                scale: 0.95,
                duration: 0.1,
                ease: "power2.out",
                onComplete: () => {
                    submitBtn.querySelector('.btn-text').textContent = 'Subscribing...';
                    
                    // Simulate form submission
                    setTimeout(() => {
                        submitBtn.querySelector('.btn-text').textContent = 'Welcome! ✓';
                        
                        // Confetti effect
                        for (let i = 0; i < 20; i++) {
                            const confetti = document.createElement('div');
                            confetti.style.position = 'fixed';
                            confetti.style.width = '8px';
                            confetti.style.height = '8px';
                            confetti.style.background = '#D4AF37';
                            confetti.style.borderRadius = '50%';
                            confetti.style.left = submitBtn.getBoundingClientRect().left + 'px';
                            confetti.style.top = submitBtn.getBoundingClientRect().top + 'px';
                            confetti.style.zIndex = '10000';
                            confetti.style.pointerEvents = 'none';
                            
                            document.body.appendChild(confetti);
                            
                            gsap.to(confetti, {
                                x: (Math.random() - 0.5) * 200,
                                y: -Math.random() * 200 - 100,
                                opacity: 0,
                                duration: 1.5,
                                ease: "power2.out",
                                onComplete: () => {
                                    confetti.remove();
                                }
                            });
                        }
                        
                        setTimeout(() => {
                            submitBtn.querySelector('.btn-text').textContent = originalText;
                            gsap.to(submitBtn, {
                                scale: 1,
                                duration: 0.2,
                                ease: "power2.out"
                            });
                            
                            // Reset form
                            newsletterForm.reset();
                        }, 3000);
                    }, 1500);
                }
            });
        });
    }
}



// Smooth scrolling enhancement
function initSmoothScrolling() {
    // Only on desktop for performance
    if (window.innerWidth > 768) {
        gsap.registerPlugin(ScrollToPlugin);
        
        // Smooth scroll to top on page load
        window.addEventListener('beforeunload', () => {
            window.scrollTo(0, 0);
        });
    }
}

// Performance optimizations
function optimizePerformance() {
    // Throttle scroll events
    let ticking = false;
    
    function updateAnimations() {
        // Update any scroll-based animations here
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    });
    
    // Reduce animations on mobile for better performance
    if (window.innerWidth <= 768) {
        gsap.globalTimeline.timeScale(0.8);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLoadingAnimation();
    initSmoothScrolling();
    optimizePerformance();
});

// Handle resize events
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Handle visibility change (for performance)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
        clearInterval(testimonialInterval);
        particleAnimations.forEach(anim => anim.pause());
    } else {
        gsap.globalTimeline.resume();
        if (testimonials.length > 1) {
            testimonialInterval = setInterval(() => {
                const next = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(next);
            }, 5000);
        }
        particleAnimations.forEach(anim => anim.resume());
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Animation error:', e.error);
});

// Cart sidebar functionality
function initCartSidebar() {
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    
    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        
        gsap.fromTo(cartSidebar, {
            x: 400
        }, {
            x: 0,
            duration: 0.4,
            ease: "power3.out"
        });
    }
    
    function closeCartSidebar() {
        gsap.to(cartSidebar, {
            x: 400,
            duration: 0.4,
            ease: "power3.in",
            onComplete: () => {
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('active');
            }
        });
    }
    
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
}

// Quick view modal functionality
function initQuickView() {
    const quickViewModal = document.getElementById('quickViewModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalWatch = document.getElementById('modalWatch');
    
    function openQuickView(productData) {
        modalTitle.textContent = productData.name;
        modalPrice.textContent = productData.price;
        modalWatch.style.background = productData.gradient;
        
        quickViewModal.classList.add('active');
        modalOverlay.classList.add('active');
        
        gsap.fromTo(quickViewModal, {
            scale: 0.8,
            rotation: -5
        }, {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(1.7)"
        });
    }
    
    function closeQuickViewModal() {
        gsap.to(quickViewModal, {
            scale: 0.8,
            rotation: 5,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                quickViewModal.classList.remove('active');
                modalOverlay.classList.remove('active');
            }
        });
    }
    
    // Quick view button functionality
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-view')) {
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const watchPreview = productCard.querySelector('.watch-preview');
            const gradient = window.getComputedStyle(watchPreview).background;
            
            openQuickView({
                name: productName,
                price: productPrice,
                gradient: gradient
            });
        }
    });
    
    closeModal.addEventListener('click', closeQuickViewModal);
    modalOverlay.addEventListener('click', closeQuickViewModal);
    
    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (quickViewModal.classList.contains('active')) {
                closeQuickViewModal();
            }
            if (cartSidebar.classList.contains('open')) {
                closeCartSidebar();
            }
        }
    });
}

// Export for debugging (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initMainAnimations,
        initHeroAnimations,
        initScrollTriggerAnimations,
        initProductShowcase,
        initShoppingCart
    };
}