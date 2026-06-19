import React, { useEffect, useRef, useState } from 'react';

const Particles = () => {
  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    const resizeTimer = setTimeout(() => checkMobile(), 100);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    
    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2);
      canvas.width = window.innerWidth * dpr * 0.5;
      canvas.height = window.innerHeight * dpr * 0.5;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr * 0.5, dpr * 0.5);
    };
    setCanvasSize();

    const particleCount = isMobile 
      ? Math.min(12, Math.floor(window.innerWidth / 60))
      : Math.min(25, Math.floor(window.innerWidth / 45));

    const particles = [];
    const maxDistance = isMobile ? 50 : 70;
    let animationFrameId;

    class Particle {
      constructor() {
        this.x = Math.random() * (window.innerWidth * 0.5);
        this.y = Math.random() * (window.innerHeight * 0.5);
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.radius = Math.random() * 1 + 0.5;
        this.color = ['#06b6d4', '#a855f7', '#ec4899'][Math.floor(Math.random() * 3)];
        this.opacity = Math.random() * 0.3 + 0.15;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = window.innerWidth * 0.5;
        if (this.x > window.innerWidth * 0.5) this.x = 0;
        if (this.y < 0) this.y = window.innerHeight * 0.5;
        if (this.y > window.innerHeight * 0.5) this.y = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let lastTime = 0;
    const fps = isMobile ? 24 : 36;
    const interval = 1000 / fps;

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);

          if (d < maxDistance) {
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - d / maxDistance) * 0.1;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
    };

    const animate = (currentTime) => {
      animationFrameId = requestAnimationFrame(animate);

      const deltaTime = currentTime - lastTime;
      if (deltaTime < interval) return;
      lastTime = currentTime - (deltaTime % interval);

      ctx.clearRect(0, 0, window.innerWidth * 0.5, window.innerHeight * 0.5);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      if (!isMobile && particles.length < 20) {
        drawConnections();
      }
    };

    animate(0);

    const handleResize = () => {
      setCanvasSize();
      particles.length = 0;
      const newCount = isMobile 
        ? Math.min(12, Math.floor(window.innerWidth / 60))
        : Math.min(25, Math.floor(window.innerWidth / 45));
      for (let i = 0; i < newCount; i++) {
        particles.push(new Particle());
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animate(0);
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30"
      style={{ willChange: 'transform' }}
    />
  );
};

export default React.memo(Particles);
