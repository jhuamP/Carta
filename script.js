function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.classList.add('open');
    
    // Wait for the envelope opening animation to finish
    setTimeout(() => {
        document.getElementById('envelope-screen').classList.remove('active');
        document.getElementById('content-screen').classList.add('active');
        createFloatingHearts();
    }, 1400); // Wait 1.4s for envelope animation to finish and disappear
}

function updateCounter() {
    // 14 de febrero de 2025, 00:00:00 (ajusta la hora si es necesario)
    const startDate = new Date('2025-02-14T00:00:00').getTime();
    const now = new Date().getTime();
    const difference = now - startDate;

    if (difference < 0) {
        document.getElementById('time-counter').innerHTML = "¡Pronto comenzará nuestra historia!";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
}

// Update the counter every second
setInterval(updateCounter, 1000);
updateCounter(); // Initial call

// Generate floating hearts in the background
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    
    // Initial batch of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            spawnHeart(container);
        }, Math.random() * 3000); 
    }
}

function spawnHeart(container) {
    const heart = document.createElement('div');
    heart.classList.add('bg-heart');
    
    // Randomize position and animation speed
    const left = Math.random() * 100;
    const animationDuration = 6 + Math.random() * 10; // 6s to 16s
    const sizeScale = 0.5 + Math.random() * 1; // 0.5 to 1.5 scale
    
    heart.style.left = `${left}vw`;
    heart.style.animationDuration = `${animationDuration}s`;
    heart.style.transform = `scale(${sizeScale})`;
    
    container.appendChild(heart);
    
    // Clean up and spawn a new one to keep the loop going
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
        spawnHeart(container);
    }, animationDuration * 1000);
}
