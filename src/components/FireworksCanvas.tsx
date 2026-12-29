import { useEffect, useRef } from 'react';

interface FireworksCanvasProps {
  active: boolean;
  mode: 'normal' | 'heart';
  burstTrigger?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
}

const COLORS = ['#F2B766', '#E8896B', '#D81E5B', '#FFF8F0', '#F7A1C4', '#C9C4D4'];

export default function FireworksCanvas({
  active,
  mode,
  burstTrigger = 0,
  className = '',
}: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const spawnBurstRef = useRef<((heartMode: boolean, cx?: number, cy?: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (heartMode: boolean, cx?: number, cy?: number) => {
      const x = cx ?? width * (0.2 + Math.random() * 0.6);
      const y = cy ?? height * (0.16 + Math.random() * 0.36);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondary = COLORS[Math.floor(Math.random() * COLORS.length)];

      // Cap active particles for smooth mid-range mobile playback
      if (particlesRef.current.length > 260) {
        particlesRef.current.splice(0, 70);
      }

      if (heartMode) {
        const count = 42;
        const speedScale = Math.min(width, height) < 520 ? 0.14 : 0.21;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const jitter = 0.92 + Math.random() * 0.16;
          particlesRef.current.push({
            x,
            y,
            vx: hx * speedScale * jitter,
            vy: hy * speedScale * jitter,
            life: 0,
            maxLife: 88 + Math.random() * 28,
            color: i % 3 === 0 ? '#FFF8F0' : i % 2 === 0 ? '#D81E5B' : '#E8896B',
            size: 2.1 + Math.random() * 1.3,
            gravity: 0.018,
          });
        }
      } else {
        const count = 34;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
          const speed = 1.4 + Math.random() * 2.6;
          particlesRef.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 70 + Math.random() * 26,
            color: i % 2 === 0 ? color : secondary,
            size: 1.8 + Math.random() * 1.4,
            gravity: 0.032,
          });
        }
      }
    };

    spawnBurstRef.current = spawnBurst;

    let lastSpawn = 0;
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (active && time - lastSpawn > (mode === 'heart' ? 1150 : 950)) {
        spawnBurst(mode === 'heart');
        lastSpawn = time;
      }

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + p.gravity;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.65 + alpha * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      spawnBurstRef.current = null;
    };
  }, [active, mode]);

  useEffect(() => {
    if (burstTrigger > 0 && spawnBurstRef.current) {
      spawnBurstRef.current(mode === 'heart', undefined, undefined);
      const t1 = window.setTimeout(() => spawnBurstRef.current?.(mode === 'heart'), 220);
      const t2 = window.setTimeout(() => spawnBurstRef.current?.(mode === 'heart'), 460);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [burstTrigger, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
