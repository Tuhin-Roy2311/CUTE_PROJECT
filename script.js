// Global Variables
let currentPage = 1;
const totalPages = 6;
let musicPlaying = false;
const bgMusic = new Audio('soniyo_instrumental.mp3'); // Romantic Piano, Public Domain equivalent via Pixabay
bgMusic.loop = true;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Remove loading screen
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 1000);
    }, 2000);

    // Setup Audio Context for SFX (Works without external assets)
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();

    function playBeep(freq, type, duration) {
        if(audioCtx.state === 'suspended') audioCtx.resume();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + duration);
    }

    // Music Controls
    const musicBtn = document.getElementById('music-controls');
    const musicIcon = document.getElementById('music-icon');
    
    musicBtn.addEventListener('click', () => {
        if (musicPlaying) {
            bgMusic.pause();
            musicIcon.textContent = '🔇';
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicIcon.textContent = '🔊';
        }
        musicPlaying = !musicPlaying;
    });

    // Cursor Sparkles
    document.addEventListener('mousemove', (e) => {
        if(Math.random() > 0.8) createCursorSparkle(e.clientX, e.clientY);
    });

    function createCursorSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.fontSize = '12px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'popFade 1s forwards';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }

    // --- Page 2 Logic (Flowers) ---
    const page2 = document.getElementById('page2');
    const flowers = ['🌹', '🌷', '🌸', '💐', '🌺', '🌼'];
    
    // Auto spawn some flowers
    setInterval(() => {
        if(currentPage === 2) spawnFlower(Math.random() * window.innerWidth, window.innerHeight);
    }, 800);

    page2.addEventListener('click', (e) => {
        if(currentPage === 2) {
            for(let i=0; i<3; i++) {
                setTimeout(() => spawnFlower(e.clientX + (Math.random()*40-20), e.clientY + (Math.random()*40-20)), i*100);
            }
        }
    });

    function spawnFlower(x, y) {
        const container = document.getElementById('flower-container');
        const f = document.createElement('div');
        f.classList.add('floating-flower');
        f.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        f.style.left = `${x}px`;
        f.style.top = y < window.innerHeight - 100 ? `${y}px` : 'auto';
        f.style.fontSize = `${Math.random() * 1.5 + 1.5}rem`;
        f.style.animationDuration = `${Math.random() * 3 + 5}s, 3s`;
        container.appendChild(f);
        setTimeout(() => f.remove(), 8000);
    }

    // --- Page 4 Logic (Boxing) ---
    const startFightBtn = document.getElementById('start-fight-btn');
    const fightersContainer = document.querySelector('.fighters-container');
    const fightEffects = document.getElementById('fight-effects');
    const fightResult = document.getElementById('fight-result');
    const fightTexts = ["Boop!", "Pow!", "Bonk!", "Love Hit!", "❤️", "💕"];

    startFightBtn.addEventListener('click', () => {
        startFightBtn.classList.add('hidden');
        fightersContainer.classList.add('fighting');
        
        let fightInterval = setInterval(() => {
            // Spawn hit texts
            const text = document.createElement('div');
            text.classList.add('fight-text');
            text.textContent = fightTexts[Math.floor(Math.random() * fightTexts.length)];
            text.style.left = `${Math.random() * 80 + 10}%`;
            text.style.top = `${Math.random() * 80}%`;
            fightEffects.appendChild(text);
            
            // Random cute SFX
            if(musicPlaying) playBeep(Math.random() * 400 + 400, 'sine', 0.1);
            
            setTimeout(() => text.remove(), 1000);
        }, 400);

        // After 10 seconds, hug
        setTimeout(() => {
            clearInterval(fightInterval);
            fightersContainer.classList.remove('fighting');
            fightersContainer.classList.add('hugging');
            
            // Big heart between them
            const bigHeart = document.createElement('div');
            bigHeart.textContent = '💖';
            bigHeart.style.position = 'absolute';
            bigHeart.style.fontSize = '4rem';
            bigHeart.style.left = '50%';
            bigHeart.style.top = '30%';
            bigHeart.style.transform = 'translate(-50%, -50%)';
            bigHeart.style.animation = 'popInCenter 1s forwards';
            bigHeart.style.zIndex = '3';
            fightEffects.appendChild(bigHeart);

            if(musicPlaying) playBeep(600, 'triangle', 0.5);

            setTimeout(() => {
                fightResult.classList.remove('hidden');
                fightResult.classList.add('fade-in-up');
                fireConfetti();
            }, 1000);
        }, 8000); // 8 seconds is a good attention span
    });

    // --- Page 6 Logic (Typewriter) ---
    const finalQuote = "আমার তোকে শেষ অবধি চাই, বল থাকবি তো?";
    const typeWriterEl = document.getElementById('typewriter-text');
    
    function startTypewriter() {
        let i = 0;
        typeWriterEl.innerHTML = '';
        function type() {
            if (i < finalQuote.length) {
                typeWriterEl.innerHTML += finalQuote.charAt(i);
                i++;
                setTimeout(type, 100);
            } else {
                setTimeout(() => {
                    document.getElementById('forever-text').classList.remove('hidden');
                    setTimeout(() => {
                        document.getElementById('final-buttons').classList.remove('hidden');
                        document.getElementById('final-buttons').classList.add('fade-in-up');
                    }, 1000);
                }, 500);
            }
        }
        type();
    }

    // Expose logic to window for buttons
    window.nextPage = function(pageNumber) {
        document.querySelector('.page.active').classList.remove('active');
        const next = document.getElementById(`page${pageNumber}`);
        next.classList.add('active');
        currentPage = pageNumber;

        if(currentPage === 5) {
            setTimeout(() => {
                document.querySelector('.hands-joining').classList.add('hands-joined');
                setTimeout(() => {
                    document.querySelector('.heart-burst').classList.remove('hidden');
                }, 1500);
            }, 1000);
        }

        if(currentPage === 6) {
            setTimeout(startTypewriter, 1000);
        }
    }

    window.triggerFinale = function() {
        fireConfetti(true);
        if(musicPlaying) bgMusic.volume = 1.0; // Increase volume slightly
        
        document.getElementById('final-card').style.display = 'none';
        const finaleScreen = document.getElementById('finale-screen');
        finaleScreen.classList.remove('hidden');

        // Burst hearts
        for(let i=0; i<50; i++) {
            setTimeout(() => {
                const h = document.createElement('div');
                h.textContent = '❤️';
                h.style.position = 'absolute';
                h.style.left = `${Math.random() * 100}vw`;
                h.style.top = `${Math.random() * 100}vh`;
                h.style.fontSize = `${Math.random() * 2 + 1}rem`;
                h.style.animation = 'popFade 2s forwards';
                h.style.zIndex = '51';
                finaleScreen.appendChild(h);
                setTimeout(() => h.remove(), 2000);
            }, i * 50);
        }

        setTimeout(() => {
            document.getElementById('the-end-text').classList.remove('hidden');
        }, 3000);
    }

    // Lightweight Confetti Generator
    function fireConfetti(massive = false) {
        const colors = ['#ff758c', '#ffb199', '#f9d423', '#00f3ff', '#ffffff'];
        const amount = massive ? 150 : 50;
        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = `${Math.random() * 10 + 5}px`;
            confetti.style.height = `${Math.random() * 20 + 10}px`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = '-20px';
            confetti.style.opacity = Math.random() + 0.5;
            confetti.style.zIndex = '9999';
            
            // Random animations
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            
            confetti.style.animation = `floatUp ${duration}s ${delay}s linear forwards reverse`;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), (duration + delay) * 1000);
        }
    }

    // Global Floating Particles Canvas Layer
    function createBackgroundParticles() {
        const container = document.getElementById('particle-container');
        setInterval(() => {
            const p = document.createElement('div');
            p.textContent = Math.random() > 0.5 ? '✨' : '💕';
            p.classList.add('particle');
            p.style.left = `${Math.random() * 100}vw`;
            p.style.bottom = '-20px';
            p.style.fontSize = `${Math.random() * 10 + 10}px`;
            p.style.setProperty('--duration', `${Math.random() * 10 + 5}s`);
            container.appendChild(p);
            setTimeout(() => p.remove(), 15000);
        }, 1500);
    }
    createBackgroundParticles();
    
    // Background Stars and Fireflies
    function createStarsAndFireflies() {
        const stars = document.querySelectorAll('.stars-container');
        stars.forEach(container => {
            for(let i=0; i<100; i++) {
                const star = document.createElement('div');
                star.style.position = 'absolute';
                star.style.left = `${Math.random() * 100}%`;
                star.style.top = `${Math.random() * 100}%`;
                star.style.width = `${Math.random() * 3}px`;
                star.style.height = star.style.width;
                star.style.backgroundColor = '#fff';
                star.style.borderRadius = '50%';
                star.style.opacity = Math.random();
                star.style.animation = `pulse ${Math.random() * 3 + 1}s infinite alternate`;
                container.appendChild(star);
            }
        });

        const fireflies = document.querySelector('.fireflies-container');
        if(fireflies) {
            for(let i=0; i<20; i++) {
                const fly = document.createElement('div');
                fly.style.position = 'absolute';
                fly.style.left = `${Math.random() * 100}%`;
                fly.style.bottom = `${Math.random() * 100}%`;
                fly.style.width = '4px';
                fly.style.height = '4px';
                fly.style.backgroundColor = '#f9d423';
                fly.style.boxShadow = '0 0 10px #f9d423';
                fly.style.borderRadius = '50%';
                fly.style.animation = `floatRandom 10s infinite alternate, pulse 2s infinite alternate`;
                fireflies.appendChild(fly);
            }
        }
    }
    createStarsAndFireflies();
});