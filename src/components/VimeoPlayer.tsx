import React, { useEffect, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

interface VimeoPlayerProps {
  videoId: string;
  title: string;
  className?: string;
}

/**
 * Player do Vimeo com autoplay mudo ao entrar na viewport (regra dos
 * navegadores: autoplay só sem som). O botão "Ativar o som" recarrega o
 * embed do zero com áudio e controles, para ninguém perder a narração.
 * Antes de entrar na tela, mostra um botão de play (fallback gracioso).
 */
export const VimeoPlayer: React.FC<VimeoPlayerProps> = ({ videoId, title, className = '' }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || started) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  const base = `https://player.vimeo.com/video/${videoId}?title=0&byline=0&portrait=0&color=087cff&playsinline=1`;
  const src = soundOn
    ? `${base}&autoplay=1&muted=0&controls=1`
    : `${base}&autoplay=1&muted=1&controls=0`;

  return (
    <div ref={wrapRef} className={`relative bg-black ${className}`}>
      {started ? (
        <iframe
          key={soundOn ? 'sound' : 'muted'}
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            setSoundOn(true);
          }}
          aria-label={`Assistir: ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(8,124,255,0.25),transparent_65%)] bg-[#0F1115]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#087CFF] text-white shadow-[0_12px_32px_-6px_rgba(8,124,255,0.65)] transition-transform hover:scale-105">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        </button>
      )}

      {started && !soundOn && (
        <button
          type="button"
          onClick={() => setSoundOn(true)}
          className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#087CFF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(8,124,255,0.65)] transition-all hover:bg-[#2B92FF] active:scale-[0.98]"
        >
          <Volume2 className="h-4 w-4" />
          Ativar o som
        </button>
      )}
    </div>
  );
};
