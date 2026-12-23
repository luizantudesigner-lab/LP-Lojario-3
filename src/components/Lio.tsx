import { useEffect, useRef } from 'react';
import sprite from '../assets/lio.webp';
import { lioDraw } from '../lib/lioDraw';

export type LioScene =
  | 'wave' | 'point' | 'search' | 'empty' | 'low' | 'box' | 'book' | 'people' | 'money'
  | 'chart' | 'write' | 'receipt' | 'clock' | 'shield' | 'trophy' | 'star' | 'win';

let shared: HTMLImageElement | null = null;
const loadSprite = () => {
  if (!shared) {
    shared = new Image();
    shared.src = sprite;
  }
  return shared;
};

/** Mascote animado. Só desenha enquanto está na tela e para com movimento reduzido. */
export function Lio({ scene = 'wave', size, look = 0, className = '' }: { scene?: LioScene; size?: number; look?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext('2d');
    if (!canvas || !c) return;
    const image = loadSprite();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let start = 0;
    let visible = false;
    const draw = (now: number) => {
      if (!start) start = now;
      c.setTransform(canvas.width / 320, 0, 0, canvas.height / 320, 0, 0);
      lioDraw(c, image, scene, still ? 1.2 : (now - start) / 1000, { x: look, y: 0.1 }, still);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (image.complete && image.naturalWidth) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
      else cancelAnimationFrame(frame);
    });
    io.observe(canvas);
    image.addEventListener('load', run);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      image.removeEventListener('load', run);
    };
  }, [scene, look]);
  return <canvas ref={ref} width={560} height={560} aria-hidden="true" className={`lio ${className}`} style={size ? { width: size, height: size } : undefined} />;
}
