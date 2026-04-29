// 1. Sistema de Partículas Reativo
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(0, 242, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < 150; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

initParticles();
animate();

// 2. Animações de Entrada Avançadas (GSAP)
window.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    tl.from(".logo", { y: -50, opacity: 0, duration: 1, ease: "power4.out" })
      .from(".nav-links a", { opacity: 0, y: -20, stagger: 0.1, duration: 0.8 }, "-=0.5")
      .from(".glass-card", { scale: 0.8, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.8)" }, "-=0.5")
      .from(".reveal-text", { y: 30, opacity: 0, duration: 1 }, "-=0.8");
});

// 3. Efeito de Interação no Botão
document.getElementById('exploreBtn').addEventListener('click', () => {
    gsap.to(".glass-card", { 
        duration: 0.5, 
        scale: 0.95, 
        yoyo: true, 
        repeat: 1 
    });
    alert("Iniciando Sincronização Neural...");
});
