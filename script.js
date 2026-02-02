function reveal() {
    // Uzimamo sve elemente koji trebaju imati animaciju
    const reveals = document.querySelectorAll(".reveal-element");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150; // Granica pojavljivanja

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

let heartsDone = false; // Da se srca na dnu ne aktiviraju milion puta dok skrola

function reveal() {
    const reveals = document.querySelectorAll(".reveal-element");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");

            // Ako je doskrolala do zadnjeg dijela i srca još nisu krenula
            if (reveals[i].id === "zadnji-pozdrav" && !heartsDone) {
                createHearts('hearts-container-final');
                heartsDone = true; 
            }
        }
    }
}

window.addEventListener("load", reveal);
window.addEventListener("scroll", reveal);

function createHearts(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '🤍'; 
            
            const x = Math.random() * 90 + 5; 
            const y = Math.random() * 50 + 25; 
            
            const randomRotation = Math.floor(Math.random() * 360) - 180;
            heart.style.setProperty('--rotacija', `${randomRotation}deg`);
            
            heart.style.left = x + '%';
            heart.style.top = y + '%';
            heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
            
            container.appendChild(heart);
            setTimeout(() => { heart.remove(); }, 3500);
        }, i * 150);
    }
}

// Početna srca na vrhu
window.addEventListener("load", () => {
    setTimeout(() => createHearts('hearts-container'), 1000);
});