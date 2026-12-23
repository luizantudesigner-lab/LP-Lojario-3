import { useEffect, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

/** Vimeo com início automático sem som quando entra na tela. "Ativar o som" recomeça o vídeo com áudio. */
export function Vimeo({ id, title }: { id: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || started || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setStarted(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [started]);
  const src = `https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0&color=1467ff&playsinline=1&autoplay=1&muted=${sound ? 0 : 1}&controls=${sound ? 1 : 0}`;
  return (
    <div className="vimeo" ref={ref}>
      {started ? (
        <iframe key={String(sound)} src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" className="vimeo-play" aria-label={`Assistir: ${title}`} onClick={() => { setSound(true); setStarted(true); }}><Play size={30} fill="currentColor" /></button>
      )}
      {started && !sound && <button type="button" className="btn small vimeo-sound" onClick={() => setSound(true)}><Volume2 size={17} /> Ativar o som</button>}
    </div>
  );
}
