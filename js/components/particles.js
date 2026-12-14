/**
 * NEURAL NETWORK PARTICLES — particles.js
 *
 * Canvas-based interactive neural network particle system.
 * Nodes float gently and connect with lines when close to each other.
 * They also react to the user's mouse movements.
 */

export function initParticles(canvasId = 'ember-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;
  let mouse = { x: -1000, y: -1000, radius: 150 };

  // Detect reduced motion preference
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  // Particle count based on screen size
  const isMobile = window.innerWidth < 768;
  const PARTICLE_COUNT = isMobile ? 40 : 100;
  const MAX_DISTANCE = isMobile ? 100 : 130;

  // Track mouse
  const handleMouseMove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  
  const handleMouseLeave = () => {
    mouse.x = -1000;
    mouse.y = -1000;
  };

  window.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseleave', handleMouseLeave);

  /* ── Particle (Node) class ────────────────────────────── */
  class Node {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.radius = Math.random() * 1.5 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < mouse.radius) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const force = (mouse.radius - distance) / mouse.radius;
        this.x -= forceDirectionX * force * 2;
        this.y -= forceDirectionY * force * 2;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(136, 150, 158, 0.6)';
      ctx.fill();
    }
  }

  /* ── Ember class ──────────────────────────────────────── */
  class Ember {
    constructor(isInitial = false) {
      this.reset(isInitial);
    }

    reset(isInitial = false) {
      this.startX = Math.random() * window.innerWidth;
      this.x = this.startX;
      this.y = isInitial ? Math.random() * window.innerHeight : -Math.random() * 80 - 10;
      this.size   = Math.random() * 2.5 + 0.5;
      this.speed  = Math.random() * 0.6 + 0.2;
      this.swayAmp = Math.random() * 30 + 15;
      this.swayFreq = Math.random() * 0.03 + 0.01;
      this.opacity = Math.random() * 0.6 + 0.1;
      this.opacityDir = (Math.random() - 0.5) * 0.004;
      this.life   = 0;

      const palette = [
        [255, 107,  53],
        [255, 154,  60],
        [255, 197,  97],
        [255,  74,  26],
        [255, 140,  60]
      ];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }

    update(t) {
      this.life++;
      this.y += this.speed;
      // Oscillate around the startX position to prevent drifting off-screen
      this.x = this.startX + Math.sin(this.life * this.swayFreq) * this.swayAmp;

      this.opacity += this.opacityDir;
      if (this.opacity > 0.7 || this.opacity < 0.05) this.opacityDir *= -1;
      this.opacity = Math.max(0.05, Math.min(0.75, this.opacity));

      const fadeStart = canvas.height * 0.75;
      if (this.y > fadeStart) {
        const progress = (this.y - fadeStart) / (canvas.height - fadeStart);
        this.opacity *= (1 - progress);
      }

      if (this.y > canvas.height + 20) this.reset(false);
    }

    draw(ctx) {
      const [r, g, b] = this.color;
      ctx.save();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
      gradient.addColorStop(0, `rgba(${r},${g},${b},${this.opacity})`);
      gradient.addColorStop(0.4, `rgba(${r},${g},${b},${this.opacity * 0.4})`);
      gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);

      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(this.opacity * 1.5, 1)})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ── Resize handler ───────────────────────────────────── */
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  let embers = [];

  /* ── Init ─────────────────────────────────────────────── */
  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Node());
    embers = Array.from({ length: isMobile ? 35 : 80 }, () => new Ember(true));
    window.addEventListener('resize', resize);
  }

  /* ── Render loop ──────────────────────────────────────── */
  function tick(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw embers
    embers.forEach(e => {
      e.update(t);
      e.draw(ctx);
    });

    // Update and draw network nodes
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_DISTANCE) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(136, 150, 158, ${0.15 * (1 - dist / MAX_DISTANCE)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
      
      // Connect to mouse if nearby
      let dxMouse = particles[i].x - mouse.x;
      let dyMouse = particles[i].y - mouse.y;
      let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
      
      if (distMouse < mouse.radius) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(136, 150, 158, ${0.4 * (1 - distMouse / mouse.radius)})`;
          ctx.lineWidth = 1.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
      }
    }

    animId = requestAnimationFrame(tick);
  }

  /* ── Start ────────────────────────────────────────────── */
  init();
  animId = requestAnimationFrame(tick);

  /* ── Cleanup ──────────────────────────────────────────── */
  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseleave', handleMouseLeave);
  };
}
