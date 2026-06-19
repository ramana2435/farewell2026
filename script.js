/* ============================================
   FAREWELL MEMORIES - INTERACTIVE JAVASCRIPT
   MCA 2024-2026 | Guru Nanak University
   Made with ❤️ by MCA 2025-2027 Juniors
   ============================================ */

// ===== DOM ELEMENTS =====
const scrollProgress = document.getElementById('scrollProgress');
const cursorGlow = document.getElementById('cursorGlow');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const musicToggle = document.getElementById('musicToggle');
const musicControls = document.getElementById('musicControls');
const bgMusic = document.getElementById('bgMusic');
const volumeSlider = document.getElementById('volumeSlider');
const secretBtn = document.getElementById('secretBtn');
const secretMessage = document.getElementById('secretMessage');
const surpriseBtn = document.getElementById('surpriseBtn');
const randomMemory = document.getElementById('randomMemory');
const randomVideo = document.getElementById('randomVideo');
const randomQuote = document.getElementById('randomQuote');

// Welcome overlay elements
const welcomeOverlay = document.getElementById('welcomeOverlay');
const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeHearts = document.getElementById('welcomeHearts');
const welcomeStars = document.getElementById('welcomeStars');
const replayWelcome = document.getElementById('replayWelcome');
const replayBtn = document.getElementById('replayBtn');

// ===== INITIALIZE ON DOM LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    createStarryBackground();
    createFloatingHearts();
    createGlowingParticles();
    createShootingStars();
    createFloatingBubbles();
    createConfetti();
    initSlideshow();
    initQuoteCarousel();
    initCounters();
    initScrollReveal();
    initCursorGlow();
    initNavigation();
    initLightbox();
    initMusicPlayer();
    initSecretMessage();
    initRandomMemory();
    initRippleEffect();
    initWelcomeOverlay();
});

// ===== SCROLL PROGRESS BAR =====
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = progress + '%';
    
    // Back to top button visibility
    if (scrollTop > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// ===== BACK TO TOP BUTTON =====
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== CURSOR GLOW EFFECT =====
function initCursorGlow() {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 26, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 26, 0.8)';
        }
    });
}

// ===== STARRY BACKGROUND =====
function createStarryBackground() {
    const starryBackground = document.getElementById('starryBackground');
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starryBackground.appendChild(star);
    }
}

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
    const floatingHearts = document.getElementById('floatingHearts');
    const hearts = ['❤️', '💜', '💙', '💗', '💖'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's';
        floatingHearts.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 2000);
}

// ===== GLOWING PARTICLES =====
function createGlowingParticles() {
    const glowingParticles = document.getElementById('glowingParticles');
    const colors = ['#4a90e2', '#9b59b6', '#e91e63', '#00bcd4'];
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        glowingParticles.appendChild(particle);
    }
}

// ===== SHOOTING STARS =====
function createShootingStars() {
    const shootingStars = document.getElementById('shootingStars');
    
    setInterval(() => {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        shootingStar.style.left = Math.random() * 80 + '%';
        shootingStar.style.top = Math.random() * 50 + '%';
        shootingStars.appendChild(shootingStar);
        
        setTimeout(() => {
            shootingStar.remove();
        }, 3000);
    }, 5000);
}

// ===== FLOATING BUBBLES =====
function createFloatingBubbles() {
    const floatingBubbles = document.getElementById('floatingBubbles');
    const colors = ['rgba(74, 144, 226, 0.3)', 'rgba(155, 89, 182, 0.3)', 'rgba(233, 30, 99, 0.3)'];
    
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.width = Math.random() * 60 + 20 + 'px';
        bubble.style.height = bubble.style.width;
        bubble.style.background = `radial-gradient(circle, ${colors[Math.floor(Math.random() * colors.length)]} 0%, transparent 70%)`;
        bubble.style.animationDelay = Math.random() * 15 + 's';
        bubble.style.animationDuration = Math.random() * 10 + 10 + 's';
        floatingBubbles.appendChild(bubble);
    }
}

// ===== SLIDESHOW =====
let currentSlide = 0;
let slideInterval;
let touchStartX = 0;
let touchEndX = 0;

function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('slideshowDots');
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', () => {
        goToSlide(currentSlide - 1);
    });
    
    document.getElementById('nextBtn').addEventListener('click', () => {
        goToSlide(currentSlide + 1);
    });
    
    // Touch swipe support for mobile
    const slideshowWrapper = document.getElementById('slideshowWrapper');
    
    slideshowWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopSlideshow();
    }, { passive: true });
    
    slideshowWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startSlideshow();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                goToSlide(currentSlide + 1); // Swipe left - next
            } else {
                goToSlide(currentSlide - 1); // Swipe right - previous
            }
        }
    }
    
    // Auto-slide
    startSlideshow();
    
    // Pause on hover (desktop)
    slideshowWrapper.addEventListener('mouseenter', stopSlideshow);
    slideshowWrapper.addEventListener('mouseleave', startSlideshow);
    
    // Lightbox on image click
    slides.forEach(slide => {
        const img = slide.querySelector('img');
        img.addEventListener('click', () => openLightbox(img.src));
    });
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function startSlideshow() {
    slideInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 4000);
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

// ===== QUOTE CAROUSEL =====
let currentQuote = 0;

function initQuoteCarousel() {
    setInterval(() => {
        const quotes = document.querySelectorAll('.quote-item');
        quotes[currentQuote].classList.remove('active');
        
        currentQuote = (currentQuote + 1) % quotes.length;
        
        quotes[currentQuote].classList.add('active');
    }, 5000);
}

// ===== COUNTER ANIMATION =====
function initCounters() {
    const counters = document.querySelectorAll('.counter-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000;
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, stepTime);
}

// ===== SCROLL REVEAL ANIMATION =====
function initScrollReveal() {
    const reveals = document.querySelectorAll('.timeline-content, .glass-card, .section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(element => observer.observe(element));
}

// ===== LIGHTBOX =====
function initLightbox() {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
    
    // Touch swipe to close lightbox
    let lightboxTouchStartY = 0;
    let lightboxTouchEndY = 0;
    
    lightbox.addEventListener('touchstart', (e) => {
        lightboxTouchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
        lightboxTouchEndY = e.changedTouches[0].screenY;
        handleLightboxSwipe();
    }, { passive: true });
    
    function handleLightboxSwipe() {
        const swipeThreshold = 100;
        const diff = lightboxTouchStartY - lightboxTouchEndY;
        
        // Swipe down to close
        if (diff > swipeThreshold) {
            closeLightbox();
        }
    }
}

function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('visible');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('visible');
    document.body.style.overflow = '';
}

// ===== MUSIC PLAYER =====
let isMusicPlaying = false;

function initMusicPlayer() {
    musicToggle.addEventListener('click', () => {
        musicControls.classList.toggle('visible');
    });
    
    musicToggle.addEventListener('dblclick', () => {
        toggleMusic();
    });
    
    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value / 100;
    });
    
    // Set initial volume
    bgMusic.volume = 0.5;
}

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicToggle.querySelector('.music-icon').textContent = '🎵';
    } else {
        bgMusic.play().catch(e => console.log('Audio play failed:', e));
        musicToggle.querySelector('.music-icon').textContent = '⏸️';
    }
    isMusicPlaying = !isMusicPlaying;
}

// ===== SECRET MESSAGE =====
function initSecretMessage() {
    secretBtn.addEventListener('click', () => {
        secretMessage.classList.toggle('visible');
        if (secretMessage.classList.contains('visible')) {
            secretBtn.style.display = 'none';
        }
    });
}

// ===== RANDOM MEMORY GENERATOR =====
const quotes = [
    "Every ending is a new beginning.",
    "Distance may separate us, but memories never fade.",
    "Friends may part, memories remain forever.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Goodbyes are not forever, are not the end. It simply means I'll miss you until we meet again.",
    "Memories are the key not to the past, but to the future.",
    "The best thing about memories is making them.",
    "Some memories are unforgettable, remaining ever vivid and heartwarming.",
    "Life brings tears, smiles, and memories. The tears dry, the smiles fade, but the memories last forever.",
    "A memory is a photograph taken by the heart to make a moment last forever."
];

const randomVideos = [
    'assets/videos/memory1.mp4',
    'assets/videos/memory2.mp4',
    'assets/videos/memory3.mp4',
    'assets/videos/memory4.mp4',
    'assets/videos/memory5.mp4'
];

function initRandomMemory() {
    surpriseBtn.addEventListener('click', () => {
        const randomQuoteIndex = Math.floor(Math.random() * quotes.length);
        const randomVideoIndex = Math.floor(Math.random() * randomVideos.length);
        
        randomQuote.textContent = quotes[randomQuoteIndex];
        randomVideo.src = randomVideos[randomVideoIndex];
        randomVideo.load();
        randomVideo.play().catch(e => console.log('Video play failed:', e));
        
        randomMemory.classList.remove('visible');
        
        setTimeout(() => {
            randomMemory.classList.add('visible');
        }, 100);
    });
}

// ===== CONFETTI =====
function createConfetti() {
    const confetti = document.getElementById('confetti');
    const colors = ['#4a90e2', '#9b59b6', '#e91e63', '#00bcd4', '#ffeb3b', '#4caf50'];
    
    for (let i = 0; i < 100; i++) {
        const confettiPiece = document.createElement('div');
        confettiPiece.className = 'confetti-piece';
        confettiPiece.style.left = Math.random() * 100 + '%';
        confettiPiece.style.background = colors[Math.floor(Math.random() * colors.length)];
        confettiPiece.style.animationDelay = Math.random() * 5 + 's';
        confettiPiece.style.animationDuration = Math.random() * 3 + 3 + 's';
        confetti.appendChild(confettiPiece);
    }
    
    // Trigger confetti when thank you section is visible
    const thankYouSection = document.getElementById('thankyou');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                confetti.style.opacity = '1';
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(thankYouSection);
}

// ===== RIPPLE EFFECT =====
function initRippleEffect() {
    const buttons = document.querySelectorAll('.secret-btn, .surprise-btn, .guestbook-btn, .memory-link');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== WELCOME OVERLAY =====
function initWelcomeOverlay() {
    createWelcomeHearts();
    createWelcomeStars();
    
    welcomeBtn.addEventListener('click', handleWelcomeButtonClick);
    replayBtn.addEventListener('click', handleReplayButtonClick);
}

function createWelcomeHearts() {
    const hearts = ['❤️', '💜', '💙', '💗', '💖'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'welcome-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's';
        welcomeHearts.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 2000);
}

function createWelcomeStars() {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'welcome-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        welcomeStars.appendChild(star);
    }
}

function handleWelcomeButtonClick() {
    // Fade out overlay
    welcomeOverlay.classList.add('hidden');
    
    // Play welcome audio or use speech synthesis
    playWelcomeAudio();
    
    // Show replay button after a delay
    setTimeout(() => {
        replayWelcome.classList.add('visible');
    }, 3000);
}

function useSpeechSynthesis() {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech first
        speechSynthesis.cancel();
        
        const welcomeMessage = "Happy Farewell Day dear seniors. Thank you for guiding us and supporting us. We will miss you forever. Made with love by MCA 2025-2027 juniors. Distance may separate us, but memories never fade.";
        
        const utterance = new SpeechSynthesisUtterance(welcomeMessage);
        
        // Try to get a sweet Indian lady voice
        const voices = speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Indian') || 
            voice.name.includes('India') ||
            voice.name.includes('Hindi') ||
            voice.lang.includes('en-IN') ||
            voice.lang.includes('hi-IN') ||
            voice.name.includes('Female') && voice.lang.includes('en') ||
            voice.name.includes('Samantha') ||
            voice.name.includes('Google')
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.volume = 1.0;
        
        utterance.onstart = () => {
            console.log('Speech synthesis started');
        };
        
        utterance.onend = () => {
            console.log('Speech synthesis ended');
        };
        
        utterance.onerror = (e) => {
            console.log('Speech synthesis error:', e);
        };
        
        // Wait for voices to load
        if (speechSynthesis.getVoices().length === 0) {
            speechSynthesis.onvoiceschanged = () => {
                const voices = speechSynthesis.getVoices();
                const preferredVoice = voices.find(voice => 
                    voice.name.includes('Indian') || 
                    voice.name.includes('India') ||
                    voice.name.includes('Hindi') ||
                    voice.lang.includes('en-IN') ||
                    voice.lang.includes('hi-IN') ||
                    voice.name.includes('Female') && voice.lang.includes('en') ||
                    voice.name.includes('Samantha') ||
                    voice.name.includes('Google')
                );
                if (preferredVoice) {
                    utterance.voice = preferredVoice;
                }
                speechSynthesis.speak(utterance);
            };
        } else {
            speechSynthesis.speak(utterance);
        }
    } else {
        console.log('Speech synthesis not supported');
    }
}

function playWelcomeAudio() {
    const welcomeAudio = new Audio('assets/music/welcome.mp3');
    
    welcomeAudio.addEventListener('canplaythrough', () => {
        welcomeAudio.play().catch(e => {
            console.log('Audio play failed:', e);
            // Fallback to SpeechSynthesis if audio fails
            useSpeechSynthesis();
        });
    });
    
    welcomeAudio.addEventListener('error', () => {
        console.log('Audio file not found');
        // Fallback to SpeechSynthesis if audio not found
        useSpeechSynthesis();
    });
    
    welcomeAudio.addEventListener('ended', () => {
        console.log('Welcome audio ended');
    });
    
    // Try to load the audio
    welcomeAudio.load();
    
    // Set a timeout to check if audio loaded
    setTimeout(() => {
        if (welcomeAudio.readyState < 3) {
            console.log('Audio file not ready, using SpeechSynthesis');
            // Fallback to SpeechSynthesis if audio doesn't load
            useSpeechSynthesis();
        }
    }, 2000);
}

function handleReplayButtonClick() {
    // Replay the welcome audio file
    const welcomeAudio = new Audio('assets/music/welcome.mp3');
    welcomeAudio.play().catch(e => {
        console.log('Audio replay failed:', e);
        // Fallback to SpeechSynthesis if audio fails
        useSpeechSynthesis();
    });
}

// ===== SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== WALL OF LEGENDS =====
function initWallOfLegends() {
    if (typeof seniorNames === 'undefined' || seniorNames.length === 0) {
        console.log('No senior names found');
        return;
    }

    const icons = ['❤️', '⭐', '🎓', '✨', '🌸'];
    const wallContentLeft = document.getElementById('wallContentLeft');
    const wallContentRight = document.getElementById('wallContentRight');
    const wallLeft = document.getElementById('wallLeft');
    const wallRight = document.getElementById('wallRight');
    const tickerContent = document.getElementById('tickerContent');
    const wallSearch = document.getElementById('wallSearch');
    const searchWelcome = document.getElementById('searchWelcome');

    // Split names into two halves
    const midIndex = Math.ceil(seniorNames.length / 2);
    const leftNames = seniorNames.slice(0, midIndex);
    const rightNames = seniorNames.slice(midIndex);

    // Create name elements for left column
    leftNames.forEach(name => {
        const nameElement = createNameElement(name, icons);
        wallContentLeft.appendChild(nameElement);
    });

    // Create name elements for right column
    rightNames.forEach(name => {
        const nameElement = createNameElement(name, icons);
        wallContentRight.appendChild(nameElement);
    });

    // Create mobile ticker
    seniorNames.forEach(name => {
        const tickerElement = createTickerElement(name, icons);
        tickerContent.appendChild(tickerElement);
    });

    // Pause on hover for desktop columns
    wallLeft.addEventListener('mouseenter', () => {
        wallContentLeft.classList.add('paused');
    });
    wallLeft.addEventListener('mouseleave', () => {
        wallContentLeft.classList.remove('paused');
    });

    wallRight.addEventListener('mouseenter', () => {
        wallContentRight.classList.add('paused');
    });
    wallRight.addEventListener('mouseleave', () => {
        wallContentRight.classList.remove('paused');
    });

    // Pause on hover for mobile ticker
    tickerContent.addEventListener('mouseenter', () => {
        tickerContent.classList.add('paused');
    });
    tickerContent.addEventListener('mouseleave', () => {
        tickerContent.classList.remove('paused');
    });

    // Search functionality
    wallSearch.addEventListener('input', handleSearch);

    // Center highlight effect
    initCenterHighlight();

    // Sparkle effect
    initSparkleEffect();
}

function createNameElement(name, icons) {
    const nameDiv = document.createElement('div');
    nameDiv.className = 'wall-name';
    nameDiv.dataset.name = name.toLowerCase();
    
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    nameDiv.innerHTML = `
        <span class="wall-name-icon">${icon}</span>
        <span class="wall-name-text">${name}</span>
    `;
    
    return nameDiv;
}

function createTickerElement(name, icons) {
    const tickerDiv = document.createElement('div');
    tickerDiv.className = 'ticker-name';
    tickerDiv.dataset.name = name.toLowerCase();
    
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    tickerDiv.innerHTML = `
        <span>${icon}</span>
        <span>${name}</span>
    `;
    
    return tickerDiv;
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const searchWelcome = document.getElementById('searchWelcome');
    const allNames = document.querySelectorAll('.wall-name, .ticker-name');
    
    // Remove previous highlights
    allNames.forEach(name => {
        name.classList.remove('highlighted');
    });
    
    // Hide welcome message
    searchWelcome.classList.remove('visible');
    
    if (searchTerm === '') return;
    
    // Find matching name
    const matchedName = Array.from(allNames).find(name => 
        name.dataset.name === searchTerm
    );
    
    if (matchedName) {
        // Highlight the matched name
        matchedName.classList.add('highlighted');
        
        // Show welcome message
        const displayName = matchedName.querySelector('.wall-name-text, span:last-child').textContent;
        searchWelcome.textContent = `❤️ Welcome Back, ${displayName} ❤️`;
        searchWelcome.classList.add('visible');
        
        // Auto-scroll to the name (for desktop columns)
        if (matchedName.classList.contains('wall-name')) {
            const wallContent = matchedName.parentElement;
            const nameRect = matchedName.getBoundingClientRect();
            const containerRect = wallContent.parentElement.getBoundingClientRect();
            
            // Calculate position to center the name
            const scrollPosition = matchedName.offsetTop - (containerRect.height / 2) + (nameRect.height / 2);
            
            // Smooth scroll to the name
            wallContent.style.animation = 'none';
            wallContent.style.transform = `translateY(-${scrollPosition}px)`;
        }
    }
}

function initCenterHighlight() {
    const wallContentLeft = document.getElementById('wallContentLeft');
    const wallContentRight = document.getElementById('wallContentRight');
    
    // Use IntersectionObserver to detect when names reach center
    const observerOptions = {
        root: null,
        rootMargin: '-45% 0px -45% 0px', // Center 10% of viewport
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const nameElement = entry.target;
                
                // Add highlight effect
                nameElement.classList.add('highlighted');
                
                // Remove highlight after 2 seconds
                setTimeout(() => {
                    nameElement.classList.remove('highlighted');
                }, 2000);
            }
        });
    }, observerOptions);
    
    // Observe all name elements
    document.querySelectorAll('.wall-name').forEach(name => {
        observer.observe(name);
    });
}

function initSparkleEffect() {
    // Create sparkle effect on random names every few seconds
    setInterval(() => {
        const allNames = document.querySelectorAll('.wall-name');
        if (allNames.length === 0) return;
        
        // Select random name
        const randomIndex = Math.floor(Math.random() * allNames.length);
        const randomName = allNames[randomIndex];
        
        // Create sparkle effect
        createSparkles(randomName);
    }, 3000);
}

function createSparkles(nameElement) {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.className = 'wall-sparkle';
    
    const nameRect = nameElement.getBoundingClientRect();
    sparkleContainer.style.left = nameRect.left + 'px';
    sparkleContainer.style.top = nameRect.top + 'px';
    sparkleContainer.style.width = nameRect.width + 'px';
    sparkleContainer.style.height = nameRect.height + 'px';
    
    // Create stars
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.className = 'sparkle-star';
        star.textContent = '✨';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 0.5 + 's';
        sparkleContainer.appendChild(star);
    }
    
    // Create hearts
    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('div');
        heart.className = 'sparkle-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        sparkleContainer.appendChild(heart);
    }
    
    document.body.appendChild(sparkleContainer);
    
    // Remove sparkle container after animation
    setTimeout(() => {
        sparkleContainer.remove();
    }, 2000);
}

// Initialize Wall of Legends when DOM is loaded
if (typeof seniorNames !== 'undefined') {
    initWallOfLegends();
} else {
    // Wait for seniors.js to load
    window.addEventListener('load', () => {
        if (typeof seniorNames !== 'undefined') {
            initWallOfLegends();
        }
    });
}

// ===== LAZY LOADING FOR IMAGES =====
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ===== PRELOAD CRITICAL ASSETS =====
function preloadAssets() {
    // Preload images
    const images = document.querySelectorAll('.slide img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preloadLink = document.createElement('link');
            preloadLink.rel = 'preload';
            preloadLink.as = 'image';
            preloadLink.href = src;
            document.head.appendChild(preloadLink);
        }
    });
}

// Call preload after DOM is ready
window.addEventListener('load', preloadAssets);

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(() => {
    // Any scroll-dependent calculations
}, 10));

// ===== ACCESSIBILITY =====
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft') {
        goToSlide(currentSlide - 1);
    }
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.message);
});

// ===== CONSOLE MESSAGE =====
console.log('%c❤️ Farewell Memories - MCA 2024-2026 ❤️', 'color: #e91e63; font-size: 20px; font-weight: bold;');
console.log('%cMade with ❤️ by MCA 2025-2027 Juniors', 'color: #4a90e2; font-size: 14px;');
console.log('%cGuru Nanak University', 'color: #9b59b6; font-size: 12px;');
