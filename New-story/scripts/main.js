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
    initHomeButtons();
    initGreetingCard();

    // Add floating hearts background
    createFloatingHearts();
});

// Create floating hearts in background
function createFloatingHearts() {
    const colors = ['#ff4d94', '#ff9966', '#667eea', '#00b09b', '#ffcc00'];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 30 + 20}px;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.3 + 0.1};
            z-index: 0;
            pointer-events: none;
            animation: floatHeart ${Math.random() * 30 + 20}s linear infinite;
        `;

        document.body.appendChild(heart);
    }

    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatHeart {
            0% {
                transform: translateY(100vh) rotate(0deg);
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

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

    // YOUR MEMORIES DATA - Replace these with your actual photos
    const memories = [
        {
            id: 1,
            title: "Our First Date",
            date: "March 15, 2023",
            description: "The day our beautiful journey began",
            color: "#ff4d94",
            image: "assets/images/memory1.jpg"
        },
        {
            id: 2,
            title: "Summer Vacation",
            date: "July 2023",
            description: "Beautiful beaches and unforgettable moments",
            color: "#667eea",
            image: "assets/images/memory2.jpg"
        },
        {
            id: 3,
            title: "Anniversary Dinner",
            date: "October 10, 2023",
            description: "Celebrating our love",
            color: "#00b09b",
            image: "assets/images/memory3.jpg"
        },
        {
            id: 4,
            title: "Christmas Last Year",
            date: "December 25, 2022",
            description: "Our first Christmas together",
            color: "#ff9966",
            image: "assets/images/memory4.jpg"
        },
        {
            id: 5,
            title: "Weekend Getaway",
            date: "September 2023",
            description: "Cozy cabin in the mountains",
            color: "#9d50bb",
            image: "assets/images/memory5.jpg"
        },
        {
            id: 6,
            title: "Birthday Celebration",
            date: "June 5, 2023",
            description: "The best birthday ever!",
            color: "#ffcc00",
            image: "assets/images/memory6.jpg"
        }
    ];

    // Create gallery items
    memories.forEach(memory => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${memory.image}" alt="${memory.title}" 
                 onerror="this.onerror=null; this.style.display='none'; 
                          this.parentElement.querySelector('.image-fallback').style.display='flex';">
            <div class="image-fallback" style="display: none; background: ${memory.color}; position: absolute; top: 0; left: 0; width: 100%; height: 100%; flex-direction: column; justify-content: center; align-items: center; color: white; padding: 1rem;">
                <i class="fas fa-heart"></i>
                <h3>${memory.title}</h3>
                <p>${memory.date}</p>
            </div>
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
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active memory-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="close-modal">&times;</button>
            <div class="memory-details">
                <div class="memory-image" style="background: ${memory.color};">
                    <i class="fas fa-heart"></i>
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

    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });

    // Love memory button
    modal.querySelector('.love-memory-btn').addEventListener('click', () => {
        createConfetti();
        showMessage("I love this memory too! 💖", "love");
        setTimeout(() => {
            modal.remove();
        }, 1500);
    });

    // Close when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            modal.remove();
        }
    });
}

// Heart Modal with Carousel
function initHeartModal() {
    const heart = document.getElementById('specialHeart');
    const modal = document.getElementById('heartModal');

    // Heart click event
    heart.addEventListener('click', function () {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        createConfetti();

        // Initialize carousel
        setTimeout(() => {
            initHeartCarousel();
        }, 300);
    });

    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', function () {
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

// Heart Messages Carousel - FIXED VERSION
function initHeartCarousel() {
    const track = document.querySelector('.carousel-track');
    const dotsContainer = document.querySelector('.carousel-dots');

    if (!track) return;

    // Clear existing content
    track.innerHTML = '';
    dotsContainer.innerHTML = '';

    // Romantic messages with Labubu GIFs
    const messages = [
        {
            id: 1,
            title: "My Love for You",
            message: "Every day with you feels like a beautiful dream come true. Your smile lights up my world and your love completes my soul. I'm endlessly grateful for you.",
            gif: "assets/images/labubu.gif",
            bg: "#ff4d94"
        },
        {
            id: 2,
            title: "Your Beautiful Heart",
            message: "Your kindness, compassion, and beautiful heart inspire me every day. You're not just my girlfriend, you're my best friend and my greatest blessing.",
            gif: "assets/images/weee.gif",
            bg: "#667eea"
        },
        {
            id: 3,
            title: "Our Magical Moments",
            message: "From our first date to every adventure we've shared, every moment with you is magical. I cherish every laugh, every hug, every memory.",
            gif: "assets/images/img.gif",
            bg: "#00b09b"
        },
        {
            id: 4,
            title: "Forever with You",
            message: "No matter what life brings, I'll always choose you. You're my forever love, my constant, my home. I can't wait to spend forever with you.",
            gif: "assets/images/weee.gif",
            bg: "#ff9966"
        },
        {
            id: 5,
            title: "My Dream Girl",
            message: "You're everything I've ever dreamed of and more. Your love makes me a better person, and your presence makes every day beautiful.",
            gif: "assets/images/labubu.gif",
            bg: "#764ba2"
        }
    ];

    // Create slides
    messages.forEach((message, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.dataset.slideIndex = index;

        // Create a simpler, properly escaped fallback
        const fallbackSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='45' fill='${message.bg.replace('#', '%23')}'/%3E%3C/svg%3E`;

        slide.innerHTML = `
        <img src="${message.gif}" alt="Labubu" class="labubu-gif" 
             onerror="this.src='${fallbackSVG}'">
        <div class="slide-content">
            <h3>${message.title}</h3>
            <p>${message.message}</p>
        </div>
        <div class="slide-number">${message.id}/${messages.length}</div>
    `;

        track.appendChild(slide);

        // Create dot
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.dataset.slide = index;
        dotsContainer.appendChild(dot);
    });

    // Initialize carousel controls
    initCarouselControls();
}

// Carousel Controls - FIXED VERSION
function initCarouselControls() {
    let currentSlide = 0;
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const nextBtn = document.querySelector('.carousel-nav.next');

    if (!slides.length) return;

    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        // Add mini confetti on slide change
        createMiniConfetti();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            prevSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            nextSlide();
        });
    }

    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            const slideIndex = parseInt(this.dataset.slide);
            currentSlide = slideIndex;
            updateCarousel();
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

    if (track) {
        track.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        });

        track.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
        }
    }

    // Auto-rotate every 8 seconds
    let autoSlide = setInterval(nextSlide, 8000);

    // Pause auto-rotate on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
        carouselContainer.addEventListener('touchstart', () => clearInterval(autoSlide));
        carouselContainer.addEventListener('mouseleave', () => {
            autoSlide = setInterval(nextSlide, 8000);
        });
    }

    updateCarousel();
}

// Date Page
function initDatePage() {
    const yesBtn = document.getElementById('yesBtn');
    const maybeBtn = document.getElementById('maybeBtn');
    const persuasionModal = document.getElementById('persuasionModal');
    let countdownActive = false;

    // Set date to tomorrow for demo purposes
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(19, 0, 0, 0);
    const countdownDate = tomorrow.getTime();

    // Yes button - Start countdown
    yesBtn.addEventListener('click', function () {
        if (!countdownActive) {
            countdownActive = true;
            createConfetti();
            showMessage("Yay! I can't wait for our date! 🎉❤️", "success");

            this.innerHTML = '<i class="fas fa-heart"></i> Date Accepted! 💕';
            this.style.background = 'linear-gradient(135deg, #00b09b 0%, #96c93d 100%)';

            // Disable maybe button
            maybeBtn.style.display = 'none';

            // Start countdown immediately
            startCountdown(countdownDate);

            // Show date reminder every hour
            setInterval(() => {
                showMessage("Excited for our date tonight! ✨", "info");
            }, 3600000); // Every hour
        }
    });

    // Maybe button - Show persuasion modal
    maybeBtn.addEventListener('click', function () {
        persuasionModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Persuasion modal buttons
    const persuasionYesBtn = document.getElementById('persuasionYesBtn');
    const stillThinkingBtn = document.getElementById('stillThinkingBtn');

    if (persuasionYesBtn) {
        persuasionYesBtn.addEventListener('click', function () {
            persuasionModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            yesBtn.click(); // Trigger yes button
        });
    }

    if (stillThinkingBtn) {
        stillThinkingBtn.addEventListener('click', function () {
            showMessage("I'll be waiting patiently! 😊", "info");
            persuasionModal.classList.remove('active');
            document.body.style.overflow = 'auto';

            // Show cute messages every 30 seconds
            const messages = [
                "Pretty please with a cherry on top? 🍒",
                "I'll make it extra special just for you! ✨",
                "Think of all the fun we'll have! 🎉",
                "You won't regret it, I promise! 🤞",
                "I'll be the best date ever! 💖"
            ];

            let messageIndex = 0;
            const messageInterval = setInterval(() => {
                if (messageIndex < messages.length) {
                    showMessage(messages[messageIndex], "persuasion");
                    messageIndex++;
                } else {
                    clearInterval(messageInterval);
                }
            }, 30000);
        });
    }

    // Close persuasion modal
    persuasionModal.querySelector('.close-modal').addEventListener('click', function () {
        persuasionModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close when clicking outside
    persuasionModal.addEventListener('click', function (e) {
        if (e.target === this) {
            persuasionModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Initialize countdown display
    updateCountdown(countdownDate);
    setInterval(() => updateCountdown(countdownDate), 1000);
}

// Countdown function
function startCountdown(countdownDate) {
    updateCountdown(countdownDate);
    setInterval(() => {
        updateCountdown(countdownDate);
    }, 1000);
}

function updateCountdown(countdownDate) {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
        // Date has arrived!
        document.querySelector('.countdown h3').textContent = "Today's the Date! 🎉";
        document.querySelector('.countdown-timer').style.display = 'none';
        showMessage("It's our date day! Get ready for magic! ✨", "success");
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update display
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Music Player
function initMusic() {
    const musicToggle = document.querySelector('.music-toggle');
    const musicIcon = musicToggle.querySelector('i');
    const musicText = musicToggle.querySelector('span');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // Set volume
    backgroundMusic.volume = 0.3;

    musicToggle.addEventListener('click', function () {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicIcon.className = 'fas fa-music';
            musicText.textContent = 'Music: ON';
            this.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        } else {
            backgroundMusic.pause();
            musicIcon.className = 'fas fa-volume-mute';
            musicText.textContent = 'Music: OFF';
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        }
    });

    // Try to autoplay on user interaction
    document.addEventListener('click', function startMusicOnce() {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(e => {
                console.log("Autoplay prevented, user needs to interact first");
            });
        }
        document.removeEventListener('click', startMusicOnce);
    });
}

// Confetti System - FIXED VERSION
function initConfetti() {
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
            confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;

            container.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                if (confetti.parentNode === container) {
                    confetti.remove();
                }
            }, (duration + delay) * 1000);
        }
    };

    // Mini confetti for slide changes
    window.createMiniConfetti = function () {
        const container = document.getElementById('confetti-container');
        const colors = ['#ff4d94', '#ff9966', '#ffcc00'];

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
                if (confetti.parentNode === container) {
                    confetti.remove();
                }
            }, duration * 1000);
        }
    };

    // Add confetti animations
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

// Home Page Buttons
function initHomeButtons() {
    const viewMemoriesBtn = document.getElementById('viewMemoriesBtn');
    const openHeartBtn = document.getElementById('openHeartBtn');

    if (viewMemoriesBtn) {
        viewMemoriesBtn.addEventListener('click', function () {
            navigateToPage('gallery');
            showMessage("Let's relive our beautiful memories! 💫", "info");
        });
    }

    if (openHeartBtn) {
        openHeartBtn.addEventListener('click', function () {
            navigateToPage('heart-page');
            showMessage("Opening my heart for you! 💖", "love");
        });
    }
}

// Navigate to page
function navigateToPage(pageId) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });

    // Show target page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        if (page.id === pageId) {
            page.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Greeting Card
function initGreetingCard() {
    const greetingCard = document.querySelector('.greeting-card');

    if (greetingCard) {
        greetingCard.addEventListener('click', function () {
            const cardInner = this.querySelector('.card-inner');
            cardInner.classList.toggle('flipped');
            createMiniConfetti();
        });
    }
}

// Message System
function showMessage(text, type = "info") {
    // Remove existing message
    const existingMsg = document.querySelector('.floating-message');
    if (existingMsg) existingMsg.remove();

    // Create new message
    const message = document.createElement('div');
    message.className = `floating-message ${type}`;
    message.innerHTML = `
        <div class="message-content">
            <i class="fas fa-heart"></i>
            <span>${text}</span>
        </div>
    `;

    document.body.appendChild(message);

    // Remove message after animation
    setTimeout(() => {
        if (message.parentNode === document.body) {
            message.remove();
        }
    }, 3000);

    // Add message styles if not already added
    if (!document.getElementById('message-styles')) {
        const style = document.createElement('style');
        style.id = 'message-styles';
        style.textContent = `
            .floating-message {
                position: fixed;
                top: 20%;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #ff4d94 0%, #ff9966 100%);
                color: white;
                padding: 1rem 2rem;
                border-radius: 50px;
                z-index: 10000;
                font-weight: 600;
                animation: slideDown 0.5s ease, fadeOut 0.5s ease 2.5s forwards;
                box-shadow: 0 10px 30px rgba(255, 77, 148, 0.3);
                border: 1px solid rgba(255, 255, 255, 0.2);
                backdrop-filter: blur(10px);
                min-width: 300px;
                text-align: center;
            }
            
            .floating-message.love {
                background: linear-gradient(135deg, #ff4d94 0%, #ff9966 100%);
            }
            
            .floating-message.success {
                background: linear-gradient(135deg, #00b09b 0%, #96c93d 100%);
            }
            
            .floating-message.info {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }
            
            .floating-message.persuasion {
                background: linear-gradient(135deg, #ffcc00 0%, #ff9966 100%);
            }
            
            .message-content {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.8rem;
                font-size: 1.1rem;
            }

            @keyframes slideDown {
                from {
                    transform: translate(-50%, -100px);
                    opacity: 0;
                }
                to {
                    transform: translate(-50%, 0);
                    opacity: 1;
                }
            }

            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: translate(-50%, -50px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}