import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  sway: number;
  phase: number;
  vPhase: number;
  rot: number;
  vRot: number;
  alpha: number;
  kind: 'gold-dust' | 'bodhi-leaf' | 'lotus-petal';
  color: string;
  burst: boolean;
}

const PETAL_COLORS = ['#D8B568', '#8DBCE5', '#FFFFFF', '#EAF3FA', '#C79F4B'];

export const GoldenParticleCanvas: React.FC<{
  active: boolean;
  burstKey: number;
  enableParticles: boolean;
  enableLeaves: boolean;
}> = ({ active, burstKey, enableParticles, enableLeaves }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  const makeParticle = (w: number, h: number, burst: boolean): Particle => {
    const roll = Math.random();
    const kind: Particle['kind'] =
      enableLeaves && roll > 0.65
        ? 'bodhi-leaf'
        : roll > 0.38
          ? 'lotus-petal'
          : 'gold-dust';
    return {
      x: burst ? w * (0.2 + Math.random() * 0.6) : Math.random() * w,
      y: burst ? -16 - Math.random() * 60 : Math.random() * h,
      size: kind === 'gold-dust' ? 1.5 + Math.random() * 2.2 : 5 + Math.random() * 4.5,
      vy: (kind === 'gold-dust' ? 0.35 + Math.random() * 0.45 : 0.55 + Math.random() * 0.65) * (burst ? 1.8 : 1),
      vx: (Math.random() - 0.5) * 0.35,
      sway: 10 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      vPhase: 0.01 + Math.random() * 0.014,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.028,
      alpha: kind === 'gold-dust' ? 0.35 + Math.random() * 0.45 : 0.28 + Math.random() * 0.25,
      kind,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      burst,
    };
  };

  useEffect(() => {
    if (!active || burstKey === 0 || !enableParticles) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 18; i++) {
      particlesRef.current.push(makeParticle(w, h, true));
    }
  }, [burstKey, active, enableParticles]);

  useEffect(() => {
    if (!active || (!enableParticles && !enableLeaves)) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 640 ? 12 : 20;
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < count; i++) {
        particlesRef.current.push(makeParticle(window.innerWidth, window.innerHeight, false));
      }
    }

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.y += p.vy;
        p.x += p.vx;
        p.phase += p.vPhase;
        p.rot += p.vRot;

        const drawX = p.x + Math.sin(p.phase) * p.sway;
        ctx.save();
        ctx.translate(drawX, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * (0.75 + 0.25 * Math.sin(p.phase * 1.5));

        if (p.kind === 'gold-dust') {
          ctx.fillStyle = '#F0D58A';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'bodhi-leaf') {
          ctx.fillStyle = '#D8B568';
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 1.2);
          ctx.bezierCurveTo(p.size, -p.size * 0.4, p.size * 0.85, p.size * 0.85, 0, p.size * 1.15);
          ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.85, -p.size, -p.size * 0.4, 0, -p.size * 1.2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        if (p.y > h + 30) {
          if (p.burst) {
            particlesRef.current.splice(i, 1);
          } else {
            p.y = -20;
            p.x = Math.random() * w;
            p.phase = Math.random() * Math.PI * 2;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [active, enableParticles, enableLeaves]);

  if (!enableParticles && !enableLeaves) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
