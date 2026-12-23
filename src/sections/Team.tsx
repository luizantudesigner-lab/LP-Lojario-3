import { useState, type ReactNode } from 'react';
import { Check, Mic, Play } from 'lucide-react';
import { countTools, tools } from '../lib/content';

const Av = ({ who }: { who: string }) => <span className="av" data-who={who}>{who}</span>;

function Card({ time, title, text, wide, children }: { time: string; title: string; text: string; wide?: boolean; children: ReactNode }) {
  return (
    <article data-wide={wide}>
      <p className="time">{time}</p>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="ui">{children}</div>
    </article>
  );
}

const tasks: [string, string, string][] = [
  ['Repor a vitrine', 'Lucas, até 10h', 'Urgente'],
  ['Etiquetar a coleção nova', 'Camila, hoje', 'Alta'],
  ['Organizar o provador', 'Qualquer pessoa', ''],
];

function Missions() {
  const [done, setDone] = useState<number[]>([]);
  const last = done[done.length - 1];
  return (
    <>
      {tasks.map(([name, who, level], i) => (
        <button key={name} type="button" className="task" aria-pressed={done.includes(i)} onClick={() => setDone(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])}>
          <i><Check size={19} strokeWidth={3.4} /></i>
          <span>{name}<small>{who}</small></span>
          {level && <b data-level={level}>{level}</b>}
        </button>
      ))}
      <p className="notice" aria-live="polite">{last === undefined ? 'Toque em uma tarefa para concluir.' : done.length === tasks.length ? 'Aviso para você: tudo pronto na loja.' : `Aviso para você: “${tasks[last][0]}” ficou pronta.`}</p>
    </>
  );
}

const week = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const rota: [string, string, string[]][] = [
  ['LM', 'Lucas', ['Folga', '9 às 18', '9 às 18', '9 às 18', '12 às 20', '9 às 15']],
  ['CR', 'Camila', ['9 às 18', 'Folga', '12 às 20', '9 às 18', '9 às 18', '9 às 15']],
  ['PS', 'Paulo', ['12 às 20', '12 às 20', 'Férias', 'Férias', 'Férias', 'Férias']],
];
const mood: [string, number][] = [['Excelente', 9], ['Bom', 17], ['Normal', 8], ['Cansativo', 4], ['Difícil', 2]];

function Access() {
  const [on, setOn] = useState([true, true, false, false]);
  return (
    <ul className="access">
      {['Vender no caixa', 'Ver o estoque', 'Mudar preços', 'Cancelar vendas'].map((name, i) => (
        <li key={name}><button type="button" role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>{name}<i /></button></li>
      ))}
    </ul>
  );
}

export function Team({ join }: { join: () => void }) {
  const total = countTools(tools.filter((g) => g.name === 'Equipe'));
  return (
    <section className="team" id="equipe">
      <div className="wrap">
        <div className="team-head">
          <h2>Sua equipe sabe o que fazer, mesmo quando você não está.</h2>
          <p className="lead">Chega de recado perdido no grupo, vitrine por arrumar e vendedor sem saber quanto falta para a meta. Veja um dia de loja com a Equipe da Lojario.</p>
        </div>

        <div className="day-grid">
          <Card time="8h50" title="Cada um chega e vê o próprio dia" text="O funcionário entra com o acesso dele e já encontra o turno, as vendas, a meta e as tarefas.">
            <div className="who"><Av who="LM" /><div>Bom dia, Lucas<small>Turno iniciado às 8h50</small></div></div>
            <dl className="trio"><div><dt>Vendas hoje</dt><dd>4</dd></div><div><dt>Da meta</dt><dd>75%</dd></div><div><dt>Tarefas</dt><dd>3</dd></div></dl>
            <p className="notice">Comece por: repor a vitrine, até 10h.</p>
          </Card>

          <Card time="9h" title="As tarefas saem do papel" text="Para uma pessoa ou para todos, com prazo, urgência e foto de como ficou.">
            <Missions />
          </Card>

          <Card time="11h30" title="A loja conversa em um lugar só" text="Mensagem, foto, áudio e PDF, com canais de estoque e comunicados. Fora do WhatsApp pessoal.">
            <div className="talk">
              <p><Av who="CR" /><span><b>Camila</b>@Lucas, chegou a camisa de linho. Coloca na frente?</span></p>
              <p className="mine"><span>Já está na vitrine. 👏 3</span></p>
              <p><Av who="PS" /><span className="audio"><Play size={18} fill="currentColor" /><i /><Mic size={17} />0:12</span></p>
            </div>
          </Card>

          <Card time="15h" title="Todo vendedor sabe quanto falta" text="Meta e supermeta de cada um, com as medalhas de quem se destaca.">
            <ul className="race">
              <li><Av who="CR" /><div>Camila<small>Meta batida. Rumo à supermeta.</small><span><i style={{ width: '100%' }} data-win /></span></div><b>104%</b></li>
              <li><Av who="LM" /><div>Lucas<small>Faltam R$ 2.990</small><span><i style={{ width: '75%' }} /></span></div><b>75%</b></li>
            </ul>
            <p className="medals"><b>Na mosca</b><b>Cliente fiel</b><b>Clube dos 100</b></p>
          </Card>

          <Card time="18h" title="Quem sai avisa quem entra" text="A passagem de turno mostra as vendas do período e guarda o recado.">
            <div className="who"><Av who="LM" /><div>Lucas passou o turno<small>12 vendas, das 8h50 às 18h</small></div></div>
            <blockquote>A cliente do vestido azul volta amanhã às 10h. Deixei separado no provador.</blockquote>
            <p className="turn"><span>Como foi o dia?<b>Bom</b></span><span>O que dificultou?<b>Falta de estoque</b></span></p>
          </Card>

          <Card time="20h" title="Você descobre o que atrapalha as vendas" text="No fim do turno, cada um conta como foi o dia. Você vê o que se repete.">
            <div className="mood">{mood.map(([name, n]) => <p key={name}><span>{name}</span><i style={{ width: `${n * 5.5}%` }} /><b>{n}</b></p>)}</div>
            <p className="notice">O que mais dificultou: falta de estoque, 6 vezes.</p>
          </Card>

          <Card wide time="Toda semana" title="A escala à vista de todo mundo" text="Horários, folgas e férias em uma tela. Ninguém precisa perguntar quem abre a loja amanhã.">
            <div className="rota" role="table" aria-label="Escala da semana">
              <div role="row"><span role="columnheader"><span className="sr">Pessoa</span></span>{week.map((d) => <span role="columnheader" key={d}>{d}</span>)}</div>
              {rota.map(([av, name, days]) => <div role="row" key={av}><span role="rowheader"><Av who={av} />{name}</span>{days.map((d, i) => <span role="cell" key={week[i]} data-off={d === 'Folga' || d === 'Férias'}><small>{week[i]}</small>{d}</span>)}</div>)}
            </div>
          </Card>

          <Card time="Sempre" title="Você escolhe o que cada um pode fazer" text="Cada pessoa tem o próprio acesso. Saiu da loja? Você bloqueia na hora.">
            <Access />
          </Card>
        </div>

        <div className="team-end">
          <p>São {total} ferramentas para a sua equipe, em todos os planos.</p>
          <button type="button" className="btn white" onClick={join}>Entrar na lista de espera</button>
        </div>
      </div>
    </section>
  );
}
