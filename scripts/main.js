// Main Application
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initNavigation();
    initSnowflakes();
    initGallery();
    initHeartModal();
    initDatePage();
    initMusic();
    initConfetti();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Show target page
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetId) {
                    page.classList.add('active');
                }
            });

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Snowflakes
function initSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        // Random properties
        const size = Math.random() * 10 + 5;
        const posX = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;

        // Apply styles
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${posX}vw`;
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;

        snowflakesContainer.appendChild(snowflake);
    }
}

// Gallery
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');

    // Sample images - Replace these with your actual memory images
    const memories = [
        {
            id: 1,
            title: "Our First Date",
            date: "March 15, 2023",
            description: "The day our beautiful journey began"
        },
        {
            id: 2,
            title: "Summer Vacation",
            date: "July 2023",
            description: "Beautiful beaches and unforgettable moments"
        },
        {
            id: 3,
            title: "Anniversary Dinner",
            date: "October 10, 2023",
            description: "Celebrating our love"
        },
        {
            id: 4,
            title: "Christmas Last Year",
            date: "December 25, 2022",
            description: "Our first Christmas together"
        },
        {
            id: 5,
            title: "Weekend Getaway",
            date: "September 2023",
            description: "Cozy cabin in the mountains"
        },
        {
            id: 6,
            title: "Birthday Celebration",
            date: "June 5, 2023",
            description: "The best birthday ever!"
        }
    ];

    // Create gallery items
    memories.forEach(memory => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
                <img src="assets/images/memory${memory.id}.jpg" alt="${memory.title}" 
                onerror="this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 300\"><rect width=\"300\" height=\"300\" fill=\"%23667eea\"/><text x=\"50%\" y=\"50%\" font-family=\"Arial\" font-size=\"20\" fill=\"white\" text-anchor=\"middle\" dy=\".3em\">${memory.title}</text></svg>'">
            <div class="gallery-overlay">
                <h3>${memory.title}</h3>
                <p>${memory.date}</p>
                <p class="description">${memory.description}</p>
            </div>
        `;
        // Add click event for each gallery item
        galleryItem.addEventListener('click', function () {
            showMemoryModal(memory);
        });

        galleryGrid.appendChild(galleryItem);
    });
}

// Memory Modal
function showMemoryModal(memory) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active memory-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="close-modal">&times;</button>
            <div class="memory-details">
                <div class="memory-image">
                    <div class="image-placeholder-large">
                        <i class="fas fa-heart"></i>
                        <p>Memory ${memory.id}</p>
                    </div>
                </div>
                <div class="memory-info">
                    <h2>${memory.title}</h2>
                    <div class="memory-date">
                        <i class="fas fa-calendar-alt"></i>
                        ${memory.date}
                    </div>
                    <p class="memory-description">${memory.description}</p>
                    <div class="memory-quote">
                        <i class="fas fa-quote-left"></i>
                        Every moment with you becomes a beautiful memory
                        <i class="fas fa-quote-right"></i>
                    </div>
                    <button class="love-memory-btn">
                        <i class="fas fa-heart"></i> I Love This Memory!
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Add styles for memory modal
    const style = document.createElement('style');
    style.textContent = `
        .memory-modal .modal-content {
            max-width: 800px;
        }
        
        .memory-details {
            display: flex;
            gap: 2rem;
            align-items: center;
        }
        
        .memory-image {
            flex: 1;
        }
        
        .image-placeholder-large {
            width: 100%;
            height: 300px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 15px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            color: white;
            font-size: 2rem;
        }
        
        .image-placeholder-large i {
            font-size: 4rem;
            margin-bottom: 1rem;
            color: #ffcc00;
        }
        
        .memory-info {
            flex: 1;
            text-align: left;
        }
        
        .memory-date {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #ff4d94;
            margin: 1rem 0;
        }
        
        .memory-description {
            line-height: 1.6;
            margin-bottom: 2rem;
        }
        
        .memory-quote {
            font-style: italic;
            color: #666;
            margin-bottom: 2rem;
            padding: 1rem;
            background: rgba(255, 77, 148, 0.1);
            border-radius: 10px;
        }
        
        .love-memory-btn {
            background: linear-gradient(45deg, #ff4d94, #ff9966);
            color: white;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            font-size: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .love-memory-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(255, 77, 148, 0.3);
        }
        
        @media (max-width: 768px) {
            .memory-details {
                flex-direction: column;
            }
        }
    `;
    document.head.appendChild(style);

    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
        style.remove();
    });

    // Love memory button
    modal.querySelector('.love-memory-btn').addEventListener('click', () => {
        createConfetti();
        showMessage("I love this memory too! ❤️");
    });
}

// Heart Modal
// Heart Modal with 3D Slider
function initHeartModal() {
    const heart = document.getElementById('specialHeart');
    const modal = document.getElementById('heartModal');
    const closeModal = modal.querySelector('.close-modal');

    // Heart click event
    heart.addEventListener('click', function () {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        createConfetti();

        // Add heart animation
        this.classList.add('pulse');
        setTimeout(() => this.classList.remove('pulse'), 1000);

        // Initialize the 3D slider
        init3DSlider();
    });

    // Close modal
    closeModal.addEventListener('click', function () {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Heart Modal with 3D Slider
function initHeartModal() {
    const heart = document.getElementById('specialHeart');
    const modal = document.getElementById('heartModal');
    const closeModal = modal.querySelector('.close-modal');

    // Heart click event
    heart.addEventListener('click', function () {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        createConfetti();

        // Add heart animation
        this.classList.add('pulse');
        setTimeout(() => this.classList.remove('pulse'), 1000);

        // Initialize the 3D slider
        init3DSlider();
    });

    // Close modal
    closeModal.addEventListener('click', function () {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialize 3D Slider with meaningful messages
function init3DSlider() {
    const slider = document.querySelector('#heartModal .slider');
    const dotsContainer = document.querySelector('#heartModal .slider-dots');

    if (!slider) return;

    // Clear existing slides
    slider.innerHTML = '';
    dotsContainer.innerHTML = '';

    // Create slides with meaningful messages
    const slides = [
        {
            id: 1,
            title: "Our First Meeting ✨",
            message: "The moment I saw you, I knew my life would never be the same. Your smile lit up the entire room and I knew I wanted to be the reason for that smile every single day.",
            gif: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
            color: "#ff4d94"
        },
        {
            id: 2,
            title: "Your Beautiful Soul 🌟",
            message: "You have the most beautiful soul I've ever known. Your kindness, compassion, and love for others inspire me to be a better person every day.",
            gif: "https://media.giphy.com/media/3o7TKsQ8gTp3WqXq1q/giphy.gif",
            color: "#667eea"
        },
        {
            id: 3,
            title: "Your Laughter 💖",
            message: "Your laughter is my favorite sound in the world. It's the melody that brightens my darkest days and makes everything feel magical.",
            gif: "https://media.giphy.com/media/l0HU7V8b9aKz9YxAs/giphy.gif",
            color: "#00b09b"
        },
        {
            id: 4,
            title: "My Forever Love 💕",
            message: "No matter what life brings, I'll always choose you. You're not just my girlfriend, you're my best friend, my partner, and my forever love.",
            gif: "https://media.giphy.com/media/l0MYAsd0pR9Dpw5qE/giphy.gif",
            color: "#ff9966"
        },
        {
            id: 5,
            title: "Future Dreams Together 🚀",
            message: "I can't wait to build our future together. Every dream feels possible with you by my side. Let's create a lifetime of beautiful memories.",
            gif: "https://media.giphy.com/media/xT5LMHxhOfscxPfIfm/giphy.gif",
            color: "#764ba2"
        },
        {
            id: 6,
            title: "You Complete Me 🌈",
            message: "With you, I feel complete. You understand me in ways no one else does. Thank you for being my safe place and my greatest adventure.",
            gif: "https://media.giphy.com/media/3o7abAHdYvZdBNnGZq/giphy.gif",
            color: "#9d50bb"
        }
    ];

    // Create slides
    slides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = `slide ${index === 0 ? 'active' : ''}`;
        slideElement.style.setProperty('--slide-color', slide.color);
        slideElement.innerHTML = `
            <div class="slide-content">
                <div class="slide-gif">
                    <img src="${slide.gif}" alt="${slide.title}" 
                         loading="lazy"
                         onerror="this.onerror=null; this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\"><rect width=\"200\" height=\"200\" fill=\"${slide.color.replace('#', '%23')}\"/><text x=\"50%\" y=\"50%\" font-family=\"Arial\" font-size=\"24\" fill=\"white\" text-anchor=\"middle\" dy=\".3em\">❤️</text></svg>'">
                </div>
                <div class="slide-text">
                    <h3>${slide.title}</h3>
                    <p class="slide-message">${slide.message}</p>
                    <div class="slide-number">
                        <i class="fas fa-heart"></i>
                        ${slide.id} / ${slides.length}
                    </div>
                </div>
            </div>
        `;
        slider.appendChild(slideElement);

        // Create dot
        const dot = document.createElement('button');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('data-slide', index);
        dotsContainer.appendChild(dot);
    });

    // Initialize slider controls
    initSliderControls();
}

// Initialize slider controls
function initSliderControls() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('#heartModal .slide');
    const dots = document.querySelectorAll('#heartModal .dot');
    const prevBtn = document.querySelector('#heartModal .slider-nav.prev');
    const nextBtn = document.querySelector('#heartModal .slider-nav.next');

    if (!slides.length) return;

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'next', 'hidden');

            if (index === currentSlide) {
                slide.classList.add('active');
            } else if (index === (currentSlide - 1 + slides.length) % slides.length) {
                slide.classList.add('prev');
            } else if (index === (currentSlide + 1) % slides.length) {
                slide.classList.add('next');
            } else {
                slide.classList.add('hidden');
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        // Add small confetti effect on slide change
        if (currentSlide > 0) {
            createMiniConfetti();
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    }

    // Event listeners for navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            prevSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            nextSlide();
        });
    }

    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            currentSlide = slideIndex;
            updateSlider();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        const modal = document.getElementById('heartModal');
        if (!modal || !modal.classList.contains('active')) return;

        switch (e.key) {
            case 'ArrowLeft':
                prevSlide();
                break;
            case 'ArrowRight':
                nextSlide();
                break;
            case 'Escape':
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
                break;
        }
    });

    // Swipe support for touch devices
    let touchStartX = 0;
    let touchEndX = 0;

    const slider = document.querySelector('#heartModal .slider');
    if (slider) {
        slider.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        });

        slider.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left
                nextSlide();
            } else {
                // Swipe right
                prevSlide();
            }
        }
    }

    // Auto-rotate every 8 seconds (optional)
    let autoSlide = setInterval(nextSlide, 8000);

    // Pause auto-rotate on hover/interaction
    const sliderWrapper = document.querySelector('#heartModal .slider-wrapper');
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoSlide));
        sliderWrapper.addEventListener('touchstart', () => clearInterval(autoSlide));
        sliderWrapper.addEventListener('mouseleave', () => {
            autoSlide = setInterval(nextSlide, 8000);
        });
    }

    updateSlider();
}

// Mini confetti for slide changes
function createMiniConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff4d94', '#ff9966', '#ffcc00', '#667eea'];

    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti mini';

        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 6 + 3;
        const posX = Math.random() * 100;
        const duration = Math.random() * 1 + 0.5;

        confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            top: 50%;
            left: ${posX}%;
            z-index: 10001;
            animation: miniFall ${duration}s linear forwards;
        `;

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }

    // Add mini confetti animation
    if (!document.getElementById('mini-confetti-style')) {
        const style = document.createElement('style');
        style.id = 'mini-confetti-style';
        style.textContent = `
            @keyframes miniFall {
                0% {
                    transform: translateY(-50px) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100px) rotate(180deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Update the initHeartModal function
function initHeartModal() {
    const heart = document.getElementById('specialHeart');
    const modal = document.getElementById('heartModal');
    const closeModal = modal.querySelector('.close-modal');
    const loveBtn = modal.querySelector('#loveMessageBtn');
    const closeBtn = modal.querySelector('#closeHeartBtn');

    // Heart click event
    heart.addEventListener('click', function () {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        createConfetti();

        // Add heart animation
        this.classList.add('pulse');
        setTimeout(() => this.classList.remove('pulse'), 1000);

        // Initialize the 3D slider
        setTimeout(() => {
            init3DSlider();
        }, 300);
    });

    // Close modal
    closeModal.addEventListener('click', function () {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Love message button
    if (loveBtn) {
        loveBtn.addEventListener('click', function () {
            createConfetti();
            showMessage("I love you too! You're the best! 💖");
            setTimeout(() => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }, 2000);
        });
    }

    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
            showMessage("You're so sweet! 😘");
        });
    }
}



// Add 3D slider styles
function add3DSliderStyles() {
    const styleId = '3d-slider-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        /* 3D Slider Styles */
        .slider-3d-container {
            width: 100%;
            max-width: 800px;
            margin: 0 auto;
            perspective: 1000px;
        }
        
        .slider-wrapper {
            position: relative;
            width: 100%;
            height: 500px;
            margin: 2rem auto;
        }
        
        .slider {
            position: relative;
            width: 100%;
            height: 100%;
            transform-style: preserve-3d;
            transition: transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1);
        }
        
        .slide {
            position: absolute;
            width: 80%;
            height: 90%;
            top: 5%;
            left: 10%;
            background: var(--slide-color);
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            transition: transform 0.8s, opacity 0.8s;
            opacity: 0.5;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            backface-visibility: hidden;
        }
        
        .slide.active {
            transform: translateZ(200px);
            opacity: 1;
            z-index: 10;
        }
        
        .slide.prev {
            transform: translateX(-40%) translateZ(-100px) rotateY(20deg);
            opacity: 0.7;
        }
        
        .slide.next {
            transform: translateX(40%) translateZ(-100px) rotateY(-20deg);
            opacity: 0.7;
        }
        
        .slide.hidden {
            transform: translateZ(-300px);
            opacity: 0;
        }
        
        .slide-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            color: white;
            text-align: center;
            gap: 2rem;
        }
        
        .slide-gif {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            overflow: hidden;
            border: 5px solid rgba(255, 255, 255, 0.3);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .slide-gif img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .slide-text {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            max-width: 80%;
        }
        
        .slide-text h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .slide-message {
            font-size: 1.2rem;
            line-height: 1.6;
            margin-bottom: 1rem;
            font-weight: 300;
        }
        
        .slide-number {
            font-size: 1rem;
            opacity: 0.8;
            margin-top: 1rem;
        }
        
        .slider-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 100;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .slider-nav:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-50%) scale(1.1);
        }
        
        .slider-nav.prev {
            left: -25px;
        }
        
        .slider-nav.next {
            right: -25px;
        }
        
        .slider-dots {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 2rem;
        }
        
        .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .dot.active {
            background: white;
            transform: scale(1.3);
        }
        
        .dot:hover {
            background: rgba(255, 255, 255, 0.5);
        }
        
        /* Responsive styles */
        @media (max-width: 768px) {
            .slider-wrapper {
                height: 400px;
            }
            
            .slide {
                width: 85%;
                left: 7.5%;
                padding: 1.5rem;
            }
            
            .slide-gif {
                width: 150px;
                height: 150px;
            }
            
            .slide-text h3 {
                font-size: 1.5rem;
            }
            
            .slide-message {
                font-size: 1rem;
            }
            
            .slider-nav {
                width: 40px;
                height: 40px;
                font-size: 1.2rem;
            }
            
            .slider-nav.prev {
                left: -20px;
            }
            
            .slider-nav.next {
                right: -20px;
            }
        }
        
        @media (max-width: 480px) {
            .slider-wrapper {
                height: 350px;
            }
            
            .slide-gif {
                width: 120px;
                height: 120px;
            }
            
            .slide-text h3 {
                font-size: 1.3rem;
            }
            
            .slide-message {
                font-size: 0.9rem;
            }
        }
    `;
    document.head.appendChild(style);
}


// Initialize slider controls
function initSliderControls() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-nav.prev');
    const nextBtn = document.querySelector('.slider-nav.next');

    function updateSlider() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'next', 'hidden');

            if (index === currentSlide) {
                slide.classList.add('active');
            } else if (index === (currentSlide - 1 + slides.length) % slides.length) {
                slide.classList.add('prev');
            } else if (index === (currentSlide + 1) % slides.length) {
                slide.classList.add('next');
            } else {
                slide.classList.add('hidden');
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
        createConfetti();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
        createConfetti();
    }

    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            currentSlide = slideIndex;
            updateSlider();
            createConfetti();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (!document.querySelector('.slider-3d-container')) return;

        switch (e.key) {
            case 'ArrowLeft':
                prevSlide();
                break;
            case 'ArrowRight':
                nextSlide();
                break;
        }
    });

    // Auto-rotate every 5 seconds (optional)
    let autoSlide = setInterval(nextSlide, 5000);

    // Pause auto-rotate on hover
    const slider = document.querySelector('.slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
        slider.addEventListener('mouseleave', () => {
            autoSlide = setInterval(nextSlide, 5000);
        });
    }

    updateSlider();
}


// Date Page
function initDatePage() {
    const yesBtn = document.getElementById('yesBtn');
    const maybeBtn = document.getElementById('maybeBtn');
    const countdownDate = new Date('January 6, 2024 19:00:00').getTime();

    // Yes button
    yesBtn.addEventListener('click', function () {
        createConfetti();
        showMessage("Yay! I can't wait for our date! 🎉❤️");
        this.innerHTML = '<i class="fas fa-heart"></i> You said YES! So excited!';
        this.style.background = 'linear-gradient(45deg, #00b09b, #96c93d)';

        // Disable maybe button
        document.getElementById('maybeBtn').style.display = 'none';
    });

    // Maybe button
    maybeBtn.addEventListener('click', function () {
        createConfetti();
        showMessage("Take your time, my love. I'll be waiting! 😊");

        // Create cute persuasion
        setTimeout(() => {
            showMessage("Pretty please? I'll make it extra special! 🌟");
        }, 2000);

        setTimeout(() => {
            showMessage("I promise it will be magical! ✨");
        }, 4000);
    });

    // Countdown timer
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = "Our date is here! ❤️";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Music Player
function initMusic() {
    const musicToggle = document.querySelector('.music-toggle');
    const musicIcon = musicToggle.querySelector('i');
    const musicText = musicToggle.querySelector('span');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // Try to autoplay music
    backgroundMusic.volume = 0.3;

    musicToggle.addEventListener('click', function () {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicIcon.className = 'fas fa-music';
            musicText.textContent = 'Music: ON';
            this.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        } else {
            backgroundMusic.pause();
            musicIcon.className = 'fas fa-volume-mute';
            musicText.textContent = 'Music: OFF';
            this.style.background = 'linear-gradient(45deg, #666, #333)';
        }
    });

    // Add event listener for page interaction to start music
    document.addEventListener('click', function startMusicOnce() {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(e => {
                console.log("Autoplay prevented:", e);
            });
        }
        document.removeEventListener('click', startMusicOnce);
    });
}

// Confetti System
function initConfetti() {
    // Function to create confetti
    window.createConfetti = function () {
        const container = document.getElementById('confetti-container');
        const colors = ['#ff4d94', '#ff9966', '#ffcc00', '#667eea', '#00b09b'];

        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';

            // Random properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 10 + 5;
            const posX = Math.random() * window.innerWidth;
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 1;

            // Apply styles
            confetti.style.left = `${posX}px`;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.background = color;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';

            // Animation
            confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;

            container.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }

        // Add CSS for confetti animation
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes fall {
                    0% {
                        transform: translateY(-10px) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    };
}

// Utility Functions
function showMessage(text) {
    // Remove existing message
    const existingMsg = document.querySelector('.floating-message');
    if (existingMsg) existingMsg.remove();

    // Create new message
    const message = document.createElement('div');
    message.className = 'floating-message';
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff4d94, #ff9966);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        z-index: 10000;
        font-weight: bold;
        animation: fadeInOut 2s ease;
        box-shadow: 0 10px 30px rgba(255, 77, 148, 0.3);
    `;

    // Add animation style
    if (!document.getElementById('message-animation')) {
        const style = document.createElement('style');
        style.id = 'message-animation';
        style.textContent = `
            @keyframes fadeInOut {
                0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                20%, 80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(message);

    // Remove message after animation
    setTimeout(() => {
        message.remove();
    }, 2000);
}

// Initialize greeting card flip
function initGreetingCard() {
    const greetingCard = document.querySelector('.greeting-card');

    greetingCard.addEventListener('click', function () {
        this.classList.toggle('flipped');
    });
}

// Call init functions
initGreetingCard();

// Add Christmas lights effect
function initChristmasLights() {
    const container = document.querySelector('.home-container');

    // Create lights
    for (let i = 0; i < 20; i++) {
        const light = document.createElement('div');
        light.className = 'christmas-light';

        const colors = ['#ff0000', '#00ff00', '#ffff00', '#00ffff', '#ff00ff'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        light.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: ${color};
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            box-shadow: 0 0 10px ${color}, 0 0 20px ${color};
            animation: twinkle ${Math.random() * 2 + 1}s infinite alternate;
            z-index: 1;
        `;

        container.appendChild(light);
    }

    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize Christmas lights
initChristmasLights();

// Make home page buttons functional
function initHomeButtons() {
    const viewMemoriesBtn = document.getElementById('viewMemoriesBtn');
    const openHeartBtn = document.getElementById('openHeartBtn');

    if (viewMemoriesBtn) {
        viewMemoriesBtn.addEventListener('click', function () {
            // Navigate to gallery page
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#gallery') {
                    link.classList.add('active');
                }
            });

            // Show gallery page
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
                if (page.id === 'gallery') {
                    page.classList.add('active');
                }
            });

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Add animation effect
            this.classList.add('pulse');
            setTimeout(() => this.classList.remove('pulse'), 1000);
        });
    }

    if (openHeartBtn) {
        openHeartBtn.addEventListener('click', function () {
            // Navigate to heart page
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#heart-page') {
                    link.classList.add('active');
                }
            });

            // Show heart page
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
                if (page.id === 'heart-page') {
                    page.classList.add('active');
                }
            });

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Add animation effect
            this.classList.add('pulse');
            setTimeout(() => this.classList.remove('pulse'), 1000);

            // Show a cute message
            showMessage("Opening your special heart! ❤️");
        });
    }
}

// Call this function in your DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initNavigation();
    initSnowflakes();
    initGallery();
    initHeartModal(); // This initializes the 3D slider
    initDatePage();
    initMusic();
    initConfetti();
    initHomeButtons();
    initChristmasLights();
});