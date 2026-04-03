document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    const splash = document.querySelector('.intro-splash');
    const mainContent = document.querySelector('.main-content');
    const swadesiBtn = document.getElementById('btn-swadesi');
    const globalBtn = document.getElementById('btn-global');

    // Splash to Main Content Transition
    setTimeout(() => {
        splash.classList.add('fade-out');
        
        setTimeout(() => {
            splash.style.display = 'none';
            mainContent.classList.remove('hidden');
            
            // Trigger card animations after main content reveal
            const cards = document.querySelectorAll('.feature-card');
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px)';
                
                setTimeout(() => {
                    card.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 300 + (index * 200));
            });
        }, 800); // Wait for splash fade-out to finish
    }, 2500); // Show "NAMASTE" for 2.5 seconds

    // Redirection logic
    swadesiBtn.addEventListener('click', () => {
        window.location.href = 'https://trysync-ai-01.vercel.app/';
    });

    globalBtn.addEventListener('click', () => {
        window.location.href = 'https://features-final.vercel.app/';
    });

    // Subtle parallax effect on background glow
    document.addEventListener('mousemove', (e) => {
        const glow = document.querySelector('.background-glow');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const moveX = (mouseX - 0.5) * 50;
        const moveY = (mouseY - 0.5) * 50;
        
        glow.style.transform = `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`;
    });
});
