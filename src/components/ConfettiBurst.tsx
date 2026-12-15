import { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  /** Incrementing counter or trigger token to launch a celebratory burst */
  triggerKey: number;
  /** Vertical origin ratio (0 = top, 1 = bottom) */
  originY?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  shape: 'rect' | 'circle' | 'ribbon';
  tilt: number;
  tiltSpeed: number;
}

const CONFETTI_COLORS = [
  '#8DA16D', // sage green
  '#EC9AA1', // dusty rose
  '#F8E7AE', // buttercream yellow
  '#8EB6D6', // sky blue
  '#6E1B1B', // burgundy maroon
  '#D7BE88', // warm gold
  '#E3977C', // terracotta coral
];

export function ConfettiBurst({ triggerKey, originY = 0.42 }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const centerX = w / 2;
    const startY = h * originY;

    const spawnBurst = (cx: number, cy: number, count: number, spreadSpeed: number) => {
      const shapes: Particle['shape'][] = ['rect', 'circle', 'ribbon'];
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
        const speed = spreadSpeed * (0.45 + Math.random() * 0.85);
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * 40,
          y: cy + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 3,
          size: 6 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.22,
          opacity: 1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.06 + Math.random() * 0.08,
        });
      }
    };

    // Primary center burst + two festive side cannons
    spawnBurst(centerX, startY, 85, 11.5);
    spawnBurst(centerX - Math.min(140, w * 0.22), startY + 20, 35, 9.5);
    spawnBurst(centerX + Math.min(140, w * 0.22), startY + 20, 35, 9.5);

    const render = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      particlesRef.current = particlesRef.current.filter((p) => {
        p.vy += 0.24; // gravity
        p.vx *= 0.985; // air resistance
        p.vy *= 0.992;
        p.x += p.vx + Math.sin(p.tilt) * 0.55;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        if (p.y > vh * 0.78) {
          p.opacity -= 0.025;
        }

        if (p.opacity <= 0 || p.y > vh + 40) {
          return false;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size * 0.25, -p.size * 0.9, p.size * 0.5, p.size * 1.8);
        } else {
          ctx.fillRect(-p.size * 0.55, -p.size * 0.38, p.size * 1.1, p.size * 0.76);
        }

        ctx.restore();
        return true;
      });

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(render);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, vw, vh);
      }
    };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(render);
    }

    const handleResize = () => updateCanvasSize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [triggerKey, originY]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
