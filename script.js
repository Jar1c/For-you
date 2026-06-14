// --- Navigation Logic ---
function goToScreen(targetId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(targetId).classList.add('active');
}

// --- Scratch Card Logic ---
const canvas = document.getElementById('scratch-canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const btnScratchNext = document.getElementById('btn-scratch-next');
let isDrawing = false;
let totalPixels = 0;
let scratchCompleted = false;

function initScratchCard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw a beautiful heart shape
    ctx.fillStyle = '#E57399'; // Blush 400
    ctx.beginPath();
    ctx.moveTo(150, 80);
    // Left curve
    ctx.bezierCurveTo(150, 30, 50, 30, 50, 110);
    // Left bottom
    ctx.bezierCurveTo(50, 160, 100, 200, 150, 250);
    // Right bottom
    ctx.bezierCurveTo(200, 200, 250, 160, 250, 110);
    // Right curve
    ctx.bezierCurveTo(250, 30, 150, 30, 150, 80);
    ctx.fill();

    // Calculate total non-transparent pixels
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    totalPixels = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] > 0) totalPixels++;
    }

    // Set composite operation to erase
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 35; // slightly thicker for easier scratching
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
}

function getMousePos(evt) {
    const rect = canvas.getBoundingClientRect();
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
    };
}

function scratch(e) {
    if (!isDrawing || scratchCompleted) return;
    e.preventDefault(); // Prevent scrolling on touch
    
    const pos = getMousePos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    
    // Check progress occasionally instead of every frame to boost performance
    if (Math.random() < 0.1) {
        checkScratchProgress();
    }
}

function startScratch(e) {
    if(scratchCompleted) return;
    isDrawing = true;
    const pos = getMousePos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    scratch(e);
}

function endScratch() {
    isDrawing = false;
    checkScratchProgress(); // check once more when user lifts finger
}

function checkScratchProgress() {
    if (scratchCompleted) return;
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let remainingPixels = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] > 0) remainingPixels++;
    }
    
    const scratchedPercent = ((totalPixels - remainingPixels) / totalPixels) * 100;
    
    // If more than 40% scratched, reveal button
    if (scratchedPercent > 40) {
        scratchCompleted = true;
        canvas.style.opacity = '0';
        
        // Show button smoothly
        setTimeout(() => {
            canvas.style.display = 'none';
            btnScratchNext.classList.remove('opacity-0', 'pointer-events-none');
            btnScratchNext.classList.add('opacity-100', 'pointer-events-auto');
        }, 500);
    }
}

// Mouse Events
canvas.addEventListener('mousedown', startScratch);
canvas.addEventListener('mousemove', scratch);
window.addEventListener('mouseup', endScratch);

// Touch Events
canvas.addEventListener('touchstart', startScratch, {passive: false});
canvas.addEventListener('touchmove', scratch, {passive: false});
window.addEventListener('touchend', endScratch);

initScratchCard();

// --- Flowers Animation Logic ---
function triggerFlowers() {
    const container = document.getElementById('flower-container');
    container.innerHTML = ''; // Clear previous
    
    // Cute simple pink flower (round petals + white center + stem + leaves) - color variations
    function makeCuteFlower(petalColor, stemColor) {
        return `<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-md">
            <!-- Stem -->
            <line x1="50" y1="72" x2="50" y2="115" stroke="${stemColor}" stroke-width="5" stroke-linecap="round"/>
            <!-- Left leaf -->
            <ellipse cx="37" cy="100" rx="13" ry="7" fill="${stemColor}" transform="rotate(-30 37 100)"/>
            <!-- Right leaf -->
            <ellipse cx="63" cy="95" rx="13" ry="7" fill="${stemColor}" transform="rotate(30 63 95)"/>
            <!-- Petals (6 round petals in a circle) -->
            <circle cx="50" cy="28" r="14" fill="${petalColor}"/>
            <circle cx="66" cy="38" r="14" fill="${petalColor}"/>
            <circle cx="66" cy="58" r="14" fill="${petalColor}"/>
            <circle cx="50" cy="68" r="14" fill="${petalColor}"/>
            <circle cx="34" cy="58" r="14" fill="${petalColor}"/>
            <circle cx="34" cy="38" r="14" fill="${petalColor}"/>
            <!-- Center -->
            <circle cx="50" cy="48" r="13" fill="white"/>
        </svg>`;
    }

    const flowerColors = [
        ['#F48FB1', '#7CB87E'],
        ['#FF80AB', '#6AAF70'],
        ['#EC407A', '#5D9E66'],
        ['#F06292', '#72B87A'],
        ['#E91E63', '#69A872'],
        ['#FF4081', '#7DBF82'],
        ['#FCB8CF', '#6DB374'],
        ['#F8BBD0', '#78BE80'],
        ['#EF9A9A', '#70B57A'],
        ['#F48FB1', '#7CB87E'],
    ];
    
    const flowerTypes = flowerColors.map(([p, s]) => makeCuteFlower(p, s));

    const numFlowers = 10;
    for(let i=0; i<=numFlowers; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower absolute w-24 h-24 origin-center';
        flower.innerHTML = i === numFlowers ? makeCuteFlower('#FF80AB', '#7CB87E') : flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
        
        
        // Position in center
        flower.style.left = 'calc(50% - 40px)';
        flower.style.top = 'calc(50% - 40px)';
        
        let tx = 0;
        let ty = 0;
        
        // The first 8 flowers spread out in a circle
        if (i < numFlowers) {
            const angle = (i / numFlowers) * Math.PI * 2;
            const radius = 130 + Math.random() * 40; // Increased spacing so they aren't clumped together
            tx = Math.cos(angle) * radius;
            ty = Math.sin(angle) * radius;
        }
        // The last flower (i == numFlowers) stays in the dead center (tx=0, ty=0)
        
        container.appendChild(flower);

        // Use Web Animations API
        flower.animate([
            { opacity: 0, transform: 'translate(0px, 0px) scale(0) rotate(-45deg)' },
            { opacity: 1, transform: `translate(${tx}px, ${ty}px) scale(${i === numFlowers ? 1.3 : 0.8 + Math.random() * 0.4}) rotate(${Math.random() * 30}deg)` }
        ], {
            duration: 1800,
            easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            delay: i * 150 + Math.random() * 200,
            fill: 'forwards'
        });
    }

    // Show next button after animations complete
    setTimeout(() => {
        const btn = document.getElementById('btn-flower-next');
        btn.classList.remove('opacity-0', 'pointer-events-none');
        btn.classList.add('opacity-100', 'pointer-events-auto');
    }, (numFlowers * 150) + 2000);
}

// --- Custom Video Fullscreen Overlay ---
function openVideoOverlay() {
    const mainVideo = document.getElementById('local-video');
    const overlayVideo = document.getElementById('overlay-video');
    const overlay = document.getElementById('video-overlay');

    // Sync time & pause main video
    overlayVideo.currentTime = mainVideo.currentTime;
    mainVideo.pause();

    overlay.classList.add('active');
    overlayVideo.play();

    // Close on ESC key
    document.addEventListener('keydown', _escClose);
}

function closeVideoOverlay() {
    const mainVideo = document.getElementById('local-video');
    const overlayVideo = document.getElementById('overlay-video');
    const overlay = document.getElementById('video-overlay');

    // Sync time back to main video
    mainVideo.currentTime = overlayVideo.currentTime;
    overlayVideo.pause();

    overlay.classList.remove('active');
    document.removeEventListener('keydown', _escClose);
}

function _escClose(e) {
    if (e.key === 'Escape') closeVideoOverlay();
}
