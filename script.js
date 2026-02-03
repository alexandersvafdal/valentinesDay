// Get elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const celebrationContainer = document.getElementById('celebrationContainer');

// Track how many times "No" has been avoided
let noCount = 0;

// Yes button click handler
yesBtn.addEventListener('click', () => {
    // Hide question container
    questionContainer.style.display = 'none';
    
    // Show celebration container
    celebrationContainer.classList.add('show');
});

// Move "No" button away when mouse gets close
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);

function moveNoButton(e) {
    e.preventDefault();
    noCount++;
    
    // Get button dimensions and viewport dimensions
    const buttonRect = noBtn.getBoundingClientRect();
    const containerRect = questionContainer.getBoundingClientRect();
    
    // Calculate safe boundaries (keeping button within the visible container)
    const maxX = containerRect.width - buttonRect.width - 100;
    const maxY = containerRect.height - buttonRect.height - 100;
    
    // Generate random position
    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY;
    
    // Ensure minimum distance from current position
    const minDistance = 150;
    const currentLeft = parseFloat(noBtn.style.left) || 0;
    const currentTop = parseFloat(noBtn.style.top) || 0;
    
    // If too close, move further away
    while (Math.abs(randomX - currentLeft) < minDistance && 
           Math.abs(randomY - currentTop) < minDistance) {
        randomX = Math.random() * maxX;
        randomY = Math.random() * maxY;
    }
    
    // Apply new position
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    
    // Make "Yes" button bigger each time "No" is avoided
    const currentScale = 1 + (noCount * 0.1);
    yesBtn.style.transform = `scale(${currentScale})`;
    
    // Change button text after several attempts
    if (noCount === 3) {
        noBtn.textContent = "Are you sure? 🥺";
    } else if (noCount === 5) {
        noBtn.textContent = "Really? 💔";
    } else if (noCount === 8) {
        noBtn.textContent = "Please? 🥹";
    }
}

// Prevent default click on "No" button
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton(e);
});

// Initialize "No" button position
window.addEventListener('load', () => {
    noBtn.style.position = 'absolute';
    noBtn.style.left = '0px';
    noBtn.style.top = '0px';
});
