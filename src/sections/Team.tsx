import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ListChecks, MessageCircle, Send, Target } from 'lucide-react';
import { Lio } from '../components/Lio';
import { useInView, useReducedMotion } from '../lib/hooks';

const tasks = ['Repor a vitrine', 'Etiquetar a coleção nova', 'Organizar o provador'];
const replies = ['Chegou a camisa de linho', 'Cliente pediu o 42', 'Vitrine pronta'];
const views = [
  { id: 'missoes', label: 'Missões', icon: ListChecks },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'escala', label: 'Escala', icon: CalendarDays },
  { id: 'meta', label: 'Meta', icon: Target },
] as const;
type View = (typeof views)[number]['id'];

const abilities: [string, string][] = [
  ['Jornada', 'Cada um vê as próprias vendas, a meta do mês e as missões do dia.'],
  ['Missões', 'Para uma pessoa ou para a equipe toda, com prazo e foto na conclusão.'],
  ['Chat', 'Canais da loja com menções, fotos, áudios e PDF, sem misturar com o WhatsApp pessoal.'],
  ['Turnos e escala', 'Entrada, passagem de turno, folgas e férias em um lugar só.'],
  ['Mural', 'Comunicados e conquistas que a equipe inteira vê.'],
  ['Acessos', 'Cada pessoa com seu login. Você decide quem vende, mexe no estoque ou cancela uma venda.'],
];

type Event = { id: number; text: string };

export function Team({ join }: { join: () => void }) {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.4);
  const reduce = useReducedMotion();
  const [view, setView] = useState<View>('missoes');
  const [done, setDone] = useState<number[]>([]);
  const [sent, setSent] = useState<string[]>([]);
  const [feed, setFeed] = useState<Event[]>([{ id: 0, text: 'Lucas iniciou o turno' }]);
  const touched = useRef(false);
  const count = useRef(1);

  const report = (text: string) => setFeed((list) => [{ id: count.current++, text }, ...list].slice(0, 4));
  const toggle = (i: number) => {
    const has = done.includes(i);
    setDone(has ? done.filter((x) => x !== i) : [...done, i]);
    report(has ? `Lucas reabriu “${tasks[i]}”` : `Lucas concluiu “${tasks[i]}”`);
  };
  const say = (text: string) => {
    setSent((list) => [...list, text]);
    report(`Lucas no chat: “${text}”`);
  };

  // Um toque de exemplo, para mostrar que o celular é de verdade.
  useEffect(() => {
    if (!seen || reduce) return;
    const timer = setTimeout(() => { if (!touched.current) toggle(0); }, 1300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduce]);

  return (
    <section className="team" id="equipe">
      <div className="wrap">
        <div className="team-head">
          <h2>Uma equipe que trabalha no mesmo ritmo da loja.</h2>
          <p className="lead">Cada funcionário entra com o próprio acesso e sabe o que fazer no turno. O que acontece no balcão aparece no seu painel, mesmo quando você não está lá.</p>
        </div>

        <div className="team-demo" ref={ref}>
          <div className="team-side">
            <h3>No celular do Lucas</h3>
            <p>Toque nas missões ou mande uma mensagem. Veja o que chega para o dono.</p>
          </div>
          <div className="phone" onPointerDown={() => { touched.current = true; }}>
            <div className="phone-screen">
              <div className="phone-top"><span className="av">LM</span><div><strong>Oi, Lucas</strong><small>Em turno desde 09:02</small></div></div>
              <div className="phone-body" key={view}>
                {view === 'missoes' && (
                  <>
                    <p className="phone-title">{done.length === tasks.length ? 'Tudo pronto por hoje' : `${tasks.length - done.length} ${tasks.length - done.length === 1 ? 'missão' : 'missões'} para hoje`}</p>
                    {tasks.map((task, i) => (
                      <button key={task} type="button" className="task" aria-pressed={done.includes(i)} onClick={() => toggle(i)}>
                        <i><Check size={18} strokeWidth={3.4} /></i><span>{task}</span>
                      </button>
                    ))}
                    {done.length === tasks.length && <Lio scene="trophy" size={150} />}
                  </>
                )}
                {view === 'chat' && (
                  <>
                    <div className="bubbles">
                      <p>Bom dia! Como está a vitrine?</p>
                      {sent.map((text, i) => <p className="mine" key={i}>{text}</p>)}
                    </div>
                    <div className="quick">{replies.filter((r) => !sent.includes(r)).map((r) => <button key={r} type="button" onClick={() => say(r)}>{r}<Send size={15} /></button>)}</div>
                  </>
                )}
                {view === 'escala' && (
                  <>
                    <p className="phone-title">Sua semana</p>
                    <ul className="week">
                      {[['Seg', 'Folga'], ['Ter', '9h às 18h'], ['Qua', '9h às 18h'], ['Qui', '9h às 18h'], ['Sex', '12h às 20h'], ['Sáb', '9h às 15h']].map(([day, time]) => <li key={day} data-off={time === 'Folga'}><b>{day}</b>{time}</li>)}
                    </ul>
                  </>
                )}
                {view === 'meta' && (
                  <>
                    <p className="phone-title">Meta do mês</p>
                    <p className="goal">R$ 9.010</p>
                    <div className="bar"><i style={{ width: '75%' }} /></div>
                    <p>75% da meta de R$ 12.000. Faltam 8 dias.</p>
                    <Lio scene="chart" size={150} />
                  </>
                )}
              </div>
              <div className="phone-nav" role="tablist" aria-label="Áreas da equipe">
                {views.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setView(id)}><Icon size={21} />{label}</button>)}
              </div>
            </div>
          </div>
          <div className="owner">
            <h3>No seu painel</h3>
            <div className="owner-count"><b>{done.length}</b><span>de {tasks.length} missões concluídas hoje</span></div>
            <div className="bar"><i style={{ width: `${(done.length / tasks.length) * 100}%` }} /></div>
            <ul aria-live="polite">{feed.map((e) => <li key={e.id}><span className="av">LM</span>{e.text}<small>agora</small></li>)}</ul>
          </div>
        </div>

        <dl className="abilities">{abilities.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        <div className="team-end">
          <p>A Equipe está nos três planos.</p>
          <button type="button" className="btn white" onClick={join}>Entrar na lista de espera</button>
        </div>
      </div>
    </section>
  );
}
