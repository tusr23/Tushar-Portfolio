import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport interactive monochrome particle constellation background.
 * Renders floating nodes connected by fine hairline threads with subtle
 * cursor attraction/glow, depth parallax on scroll, and reduced-motion support.
 */
export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = null;
    let particles = [];
    let lastScrollY = window.scrollY;
    let scrollDelta = 0;
    let config = {
      count: 60,
      linkDist: 140,
      linkDistSq: 19600,
      mouseRadius: 185,
      mouseRadiusSq: 34225,
    };

    const mouse = {
      x: null,
      y: null,
      smoothX: null,
      smoothY: null,
      active: false,
    };

    const computeConfig = (w, h) => {
      const count = Math.max(32, Math.min(95, Math.floor((w * h) / 18500)));
      const linkDist = w < 640 ? 105 : 140;
      const mouseRadius = w < 640 ? 120 : 185;
      return {
        count,
        linkDist,
        linkDistSq: linkDist * linkDist,
        mouseRadius,
        mouseRadiusSq: mouseRadius * mouseRadius,
      };
    };

    const createParticle = (w, h) => {
      const depth = 0.35 + Math.random() * 0.65;
      const speed = (0.12 + Math.random() * 0.28) * depth;
      const angle = Math.random() * Math.PI * 2;
      const baseVx = Math.cos(angle) * speed;
      const baseVy = Math.sin(angle) * speed;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: 0.8 + depth * 1.15,
        alpha: 0.14 + depth * 0.34,
        depth,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.008 + Math.random() * 0.015,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      config = computeConfig(width, height);
      if (particles.length < config.count) {
        while (particles.length < config.count) {
          particles.push(createParticle(width, height));
        }
      } else if (particles.length > config.count) {
        particles.length = config.count;
      }

      for (const p of particles) {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (mouse.smoothX === null) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
      }
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = null;
      mouse.y = null;
      mouse.smoothX = null;
      mouse.smoothY = null;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollDelta += currentY - lastScrollY;
      lastScrollY = currentY;
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      const { linkDist, linkDistSq, mouseRadius, mouseRadiusSq } = config;
      const hasMouse = mouse.active && mouse.smoothX !== null && mouse.x !== null;

      if (hasMouse) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;

        const glow = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          mouseRadius * 1.6
        );
        glow.addColorStop(0, 'rgba(255, 255, 255, 0.085)');
        glow.addColorStop(0.45, 'rgba(148, 163, 184, 0.038)');
        glow.addColorStop(1, 'rgba(12, 13, 16, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const frameScrollShift = scrollDelta * 0.12;
      scrollDelta *= 0.85;
      const pad = 12;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.twinklePhase += p.twinkleSpeed;

          if (hasMouse) {
            const dx = p.x - mouse.smoothX;
            const dy = p.y - mouse.smoothY;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / mouseRadius) * 0.035;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx += (p.baseVx - p.vx) * 0.02;
          p.vy += (p.baseVy - p.vy) * 0.02;
          p.x += p.vx;
          p.y += p.vy - frameScrollShift * p.depth;

          if (p.x < -pad) p.x = width + pad;
          else if (p.x > width + pad) p.x = -pad;
          if (p.y < -pad) p.y = height + pad;
          else if (p.y > height + pad) p.y = -pad;
        }
      }

      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > linkDist || Math.abs(dy) > linkDist) continue;

          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * 0.13;
            if (alpha < 0.01) continue;
            ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (hasMouse) {
        ctx.lineWidth = 0.9;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - mouse.smoothX;
          const dy = p.y - mouse.smoothY;
          if (Math.abs(dx) > mouseRadius || Math.abs(dy) > mouseRadius) continue;

          const distSq = dx * dx + dy * dy;
          if (distSq < mouseRadiusSq) {
            const alpha = (1 - Math.sqrt(distSq) / mouseRadius) * 0.38;
            if (alpha < 0.01) continue;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(mouse.smoothX, mouse.smoothY);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const twinkle = 0.8 + 0.2 * Math.sin(p.twinklePhase);
        let boost = 0;

        if (hasMouse) {
          const dx = p.x - mouse.smoothX;
          const dy = p.y - mouse.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouseRadiusSq) {
            boost = (1 - Math.sqrt(distSq) / mouseRadius) * 0.5;
          }
        }

        const finalAlpha = Math.min(0.95, p.alpha * twinkle + boost);
        ctx.fillStyle = `rgba(245, 245, 247, ${finalAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();

    const loop = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animId = requestAnimationFrame(loop);
    };

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      animId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
