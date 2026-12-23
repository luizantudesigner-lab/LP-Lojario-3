import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { Shop } from '../components/Shop';
import { Lio, type LioScene } from '../components/Lio';

/** Cada parada aproxima a câmera de um canto da loja. x e y em unidades do desenho (1600 × 760). */
const stops: { x: number; y: number; zoom: number; title: string; text: string; scene: LioScene; card: ReactNode }[] = [
  {
    x: 560, y: 430, zoom: 1.9, scene: 'low',
    title: 'Ela avisa antes de a prateleira ficar vazia.',
    text: 'O Lio compara o que você tem com o ritmo de venda dos últimos 30 dias. Aponta o que está acabando e o que parou de sair.',
    card: <><strong>4 dias de estoque</strong><p>Bermuda Elastano: 3 unidades. Saíram 22 nos últimos 30 dias.</p><dl><div><dt>Estoque mínimo</dt><dd>8</dd></div><div><dt>Hoje</dt><dd className="warn">3</dd></div></dl></>,
  },
  {
    x: 1060, y: 420, zoom: 1.75, scene: 'receipt',
    title: 'A venda sai no caixa e o resto se atualiza.',
    text: 'Registrou, o estoque baixa na hora e os números do mês mudam junto. Ninguém precisa passar nada para a planilha depois.',
    card: <><strong>R$ 199,80</strong><p>Venda de Lucas, no Pix.</p><dl><div><dt>Bermuda Elastano</dt><dd>R$ 89,90</dd></div><div><dt>Camisa Premium</dt><dd>R$ 109,90</dd></div></dl></>,
  },
  {
    x: 770, y: 420, zoom: 1.95, scene: 'people',
    title: 'Ela percebe quem parou de comprar.',
    text: 'Quem voltava sempre e sumiu há mais de 60 dias aparece para você. O WhatsApp abre com um toque. Quem escreve e envia é você.',
    card: <><strong>Ana Lima</strong><p>6 compras. Não volta há 65 dias.</p><span className="mini-btn"><MessageCircle size={17} /> Abrir WhatsApp</span></>,
  },
  {
    x: 1330, y: 430, zoom: 1.85, scene: 'trophy',
    title: 'E a equipe sabe o que fazer.',
    text: 'A missão chega no acesso de cada funcionário, com prazo. Ele conclui, pode mandar foto, e você acompanha do painel.',
    card: <><strong>Repor a vitrine</strong><p>Missão de Camila, para hoje.</p><span className="mini-ok"><Check size={17} strokeWidth={3} /> Concluída às 14:20</span></>,
  },
];

export function Tour() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [box, setBox] = useState({ w: 1440, h: 900 });

  useEffect(() => {
    const el = root.current;
    const view = stage.current;
    if (!el || !view) return;
    const size = new ResizeObserver(() => setBox({ w: view.clientWidth, h: view.clientHeight }));
    size.observe(view);
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const done = -r.top / Math.max(1, r.height - window.innerHeight);
      setStep(Math.min(stops.length - 1, Math.max(0, Math.floor(done * stops.length))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      size.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const wide = box.w > 860;
  const stop = stops[step];
  // O desenho cobre o palco; a câmera coloca o ponto de interesse no lugar livre.
  const base = Math.max(box.w / 1600, (wide ? box.h : box.h * 0.72) / 760);
  const scale = base * (wide ? stop.zoom : stop.zoom * 0.82);
  const target = wide ? { x: box.w * 0.67, y: box.h * 0.5 } : { x: box.w * 0.5, y: box.h * 0.3 };
  const clamp = (value: number, min: number) => Math.min(0, Math.max(min, value));
  const x = clamp(target.x - stop.x * scale, box.w - 1600 * scale);
  const y = clamp(target.y - stop.y * scale, (wide ? box.h : box.h * 0.72) - 760 * scale);

  return (
    <section className="tour" id="na-loja" ref={root} aria-label="A IA em cada canto da loja">
      <div className="tour-stage" ref={stage}>
        <div className="tour-camera" style={{ transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})` }}><Shop on /></div>
        <div className="tour-shade" />
        {stops.map((s, i) => (
          <div className="tour-step" key={s.title} data-state={i === step ? 'now' : i < step ? 'past' : 'next'} aria-hidden={i !== step}>
            <div className="tour-copy">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <div className="glass tour-card">
              <Lio scene={s.scene} size={92} />
              <div>{s.card}</div>
            </div>
          </div>
        ))}
        <div className="tour-dots" aria-hidden="true">{stops.map((s, i) => <i key={s.title} data-on={i === step} />)}</div>
      </div>
    </section>
  );
}
