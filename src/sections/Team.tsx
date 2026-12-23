import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Check, ListChecks, MessageCircle, Send, Target } from 'lucide-react';
import { Lio } from '../components/Lio';
import { useInView, useReducedMotion } from '../lib/hooks';

const tasks = ['Repor a vitrine', 'Etiquetar a coleção nova', 'Organizar o provador'];
const replies = ['Chegou a camisa de linho', 'Cliente pediu o 42', 'Vitrine pronta'];
const views = [
  { id: 'missoes', label: 'Tarefas', icon: ListChecks },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'escala', label: 'Escala', icon: CalendarDays },
  { id: 'meta', label: 'Meta', icon: Target },
] as const;
type View = (typeof views)[number]['id'];

const abilities: [string, string][] = [
  ['Tarefas', 'Para uma pessoa ou para todos, com prazo e foto quando ficar pronto.'],
  ['Conversa da loja', 'Recados, fotos e áudios separados do WhatsApp pessoal.'],
  ['Horários e folgas', 'A escala da semana à vista de todo mundo.'],
  ['Metas', 'Cada vendedor vê quanto já vendeu e quanto falta.'],
  ['Troca de turno', 'Quem sai deixa anotado o que quem entra precisa saber.'],
  ['Acesso separado', 'Você escolhe quem vende, quem mexe no estoque e quem pode cancelar.'],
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
          <h2>A loja anda mesmo quando você não está.</h2>
          <p className="lead">O funcionário abre o celular e vê as tarefas, o horário e a meta dele. Quando termina, aparece no seu painel, sem você precisar ligar para perguntar.</p>
        </div>

        <div className="team-demo" ref={ref}>
          <div className="team-side">
            <h3>No celular do funcionário</h3>
            <p>Experimente: toque em uma tarefa e veja o aviso chegar para você.</p>
          </div>
          <div className="phone" onPointerDown={() => { touched.current = true; }}>
            <div className="phone-screen">
              <div className="phone-top"><span className="av">LM</span><div><strong>Oi, Lucas</strong><small>Em turno desde 09:02</small></div></div>
              <div className="phone-body" key={view}>
                {view === 'missoes' && (
                  <>
                    <p className="phone-title">{done.length === tasks.length ? 'Tudo pronto por hoje' : `${tasks.length - done.length} ${tasks.length - done.length === 1 ? 'tarefa' : 'tarefas'} para hoje`}</p>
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
            <h3>No seu celular ou computador</h3>
            <div className="owner-count"><b>{done.length}</b><span>de {tasks.length} tarefas prontas hoje</span></div>
            <div className="bar"><i style={{ width: `${(done.length / tasks.length) * 100}%` }} /></div>
            <ul aria-live="polite">{feed.map((e) => <li key={e.id}><span className="av">LM</span>{e.text}<small>agora</small></li>)}</ul>
          </div>
        </div>

        <dl className="abilities">{abilities.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        <div className="team-end">
          <p>A Equipe vem nos três planos.</p>
          <button type="button" className="btn white" onClick={join}>Entrar na lista de espera</button>
        </div>
      </div>
    </section>
  );
}
