import React, { useEffect, useRef } from 'react';

export default function SmokeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse tracking for subtle ambient spotlight
    let mouse = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35 };
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Generate flowing wave curves
    let time = 0;
    const waves = [
      { amplitude: 90, frequency: 0.0018, speed: 0.004, opacity: 0.07, yOffset: 0.28 },
      { amplitude: 140, frequency: 0.0012, speed: 0.003, opacity: 0.05, yOffset: 0.38 },
      { amplitude: 70, frequency: 0.0025, speed: 0.006, opacity: 0.04, yOffset: 0.48 },
      { amplitude: 180, frequency: 0.0009, speed: 0.002, opacity: 0.03, yOffset: 0.60 }
    ];

    // Minimal floating particulate
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.2,
      speedY: -Math.random() * 0.3 - 0.1,
      alpha: Math.random() * 0.4 + 0.1
    }));

    const render = () => {
      time += 1;
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle radial glow tracking cursor
      const gradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        10,
        mouse.x,
        mouse.y,
        Math.max(width * 0.45, 450)
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.055)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.018)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw flowing silk/smoke curves
      waves.forEach((w) => {
        ctx.beginPath();
        const baseCy = height * w.yOffset;
        ctx.moveTo(0, baseCy);

        for (let x = 0; x <= width; x += 15) {
          const cy =
            baseCy +
            Math.sin(x * w.frequency + time * w.speed) * w.amplitude +
            Math.cos(x * w.frequency * 0.5 - time * w.speed * 0.7) * (w.amplitude * 0.5);
          ctx.lineTo(x, cy);
        }

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(0, baseCy - w.amplitude, 0, baseCy + w.amplitude * 2);
        waveGrad.addColorStop(0, `rgba(255, 255, 255, ${w.opacity})`);
        waveGrad.addColorStop(0.5, `rgba(255, 255, 255, ${w.opacity * 0.5})`);
        waveGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = waveGrad;
        ctx.fill();
      });

      // Particulate simulation
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-90 transition-opacity duration-1000"
    />
  );
}
