// Interactive 3D animations and effects
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            const title = form.querySelector('#title');
            if (title && !title.value.trim()) {
                alert('Title is required!');
                e.preventDefault();
            }
        });
    });

    // Add click animations to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.offsetX - 10) + 'px';
            ripple.style.top = (e.offsetY - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            button.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);

            // Trigger Spline interaction on button click
            triggerSplineAnimation();
        });
    });

    // Add mouse movement parallax effect to container
    const container = document.querySelector('.container');
    if (container) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            container.style.transform = `translateZ(0) rotateX(${y}deg) rotateY(${x}deg)`;

            // Update Spline camera based on mouse
            updateSplineCamera(e.clientX, e.clientY);
        });
    }

    // Add entrance animations with delay
    const cards = document.querySelectorAll('.task-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add hover sound effect (visual feedback)
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform += ' scale(1.1)';
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = button.style.transform.replace(' scale(1.1)', '');
        });
    });

    // Initialize Spline interaction
    initializeSplineInteraction();
});

// Spline 3D Background Interaction
let splineApp = null;

function initializeSplineInteraction() {
    const splineViewer = document.getElementById('spline-background');
    if (splineViewer) {
        splineViewer.addEventListener('load', (e) => {
            splineApp = e.detail.app;
            console.log('Spline scene loaded and interactive');
        });
    }
}

function updateSplineCamera(mouseX, mouseY) {
    if (splineApp) {
        // Subtle camera movement based on mouse position
        const camera = splineApp.scene.getObjectByName('Camera');
        if (camera) {
            const xRotation = (mouseY / window.innerHeight - 0.5) * 0.1;
            const yRotation = (mouseX / window.innerWidth - 0.5) * 0.1;
            camera.rotation.x = xRotation;
            camera.rotation.y = yRotation;
        }
    }
}

function triggerSplineAnimation() {
    if (splineApp) {
        // Trigger a subtle animation or effect in the Spline scene
        console.log('Triggering Spline animation');
        
        // Example: Find and animate an object
        const animatedObject = splineApp.scene.getObjectByName('AnimatedObject');
        if (animatedObject) {
            animatedObject.rotation.y += 0.1;
        }
    }
}

// Live Particle Background Animation
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 3 + 1;
        this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
        this.alpha = Math.random() * 0.8 + 0.2;
        this.originalVx = this.vx;
        this.originalVy = this.vy;
    }

    update(mouseX, mouseY) {
        // Mouse interaction
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            this.vx += (dx / distance) * force * 0.5;
            this.vy += (dy / distance) * force * 0.5;
        } else {
            // Return to original velocity
            this.vx += (this.originalVx - this.vx) * 0.01;
            this.vy += (this.originalVy - this.vy) * 0.01;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;

        this.alpha -= 0.005;
        if (this.alpha <= 0) {
            this.x = Math.random() * this.canvas.width;
            this.y = Math.random() * this.canvas.height;
            this.alpha = Math.random() * 0.8 + 0.2;
        }
    }

    draw() {
        this.ctx.save();
        this.ctx.globalAlpha = this.alpha;
        this.ctx.fillStyle = this.color;
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
    }
}

function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;
    let mouseX = 0;
    let mouseY = 0;

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas));
    }

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update(mouseX, mouseY);
            particle.draw();
        });

        // Draw connections between nearby particles
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.save();
                    ctx.globalAlpha = (100 - distance) / 100 * 0.2;
                    ctx.strokeStyle = p1.color;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                    ctx.restore();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize particle background
initParticleBackground();