import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  CirclePlay,
  Layers3,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { money, plans } from '../lib/store';
import { track } from '../lib/analytics';

const periods = [
  {
    label: '7 dias',
    revenue: 9640,
    change: '8,2%',
    ticks: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    path: 'M0 104 C36 105 50 55 83 68 S145 98 166 79 S210 28 249 46 S300 94 332 66 S380 18 415 33 S470 49 498 14',
  },
  {
    label: '30 dias',
    revenue: 38450,
    change: '14,2%',
    ticks: ['01', '05', '10', '15', '20', '25', '30'],
    path: 'M0 112 C16 109 22 89 37 91 S58 109 74 91 S99 61 115 67 S141 93 158 81 S174 60 191 65 S211 77 227 62 S247 35 264 43 S287 77 309 69 S335 44 352 49 S375 65 396 43 S419 19 434 24 S449 45 468 30 L498 9',
  },
];

const alerts = [
  { id: 'estoque', icon: Layers3, text: '3 produtos precisam de reposição' },
  { id: 'clientes', icon: Users, text: '12 clientes ausentes há 60 dias ou mais' },
];

export function Hero({ select }: { select: (id: string) => void }) {
  const [index, setIndex] = useState(1);
  const { path, ticks, revenue, change } = periods[index];
  return (
    <section className="hero" aria-labelledby="headline">
      <div className="wrap hero-layout">
        <div className="intro">
          <div className="eyebrow">
            <span className="signal" />
            Gestão para o varejo
          </div>
          <h1 id="headline">
            Sua loja com uma <span>equipe de IA.</span>
          </h1>
          <p>
            Controle vendas, estoque e clientes em um só lugar. A Lojario mostra o que repor, quem deixou
            de comprar e onde seu dinheiro está parado.
          </p>
          <div className="actions">
            <a className="btn primary" href="#preco" onClick={() => track('view_plans', 'hero')}>
              Ver planos <ArrowRight />
            </a>
            <a className="btn secondary" href="#inteligencia" onClick={() => track('open_demo', 'hero')}>
              <CirclePlay /> Ver demonstração
            </a>
          </div>
          <p className="terms">
            A partir de <strong>{money(plans[0].first)}</strong> no primeiro mês.
            <br />
            Depois, {money(plans[0].regular)}/mês. Sem fidelidade.
          </p>
        </div>

        <div className="preview">
          <div className="screen">
            <div className="window-bar">
              <div className="traffic" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span>Visão geral</span>
              <span className="sample">Loja de exemplo</span>
            </div>
            <div className="chart">
              <div className="row">
                <span>Faturamento</span>
                <div className="switch" role="group" aria-label="Período de vendas">
                  {periods.map(({ label }, i) => (
                    <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="revenue" aria-live="polite">
                {money(revenue)}{' '}
                <small aria-label={'Alta de ' + change + ' sobre o período anterior'}>
                  <TrendingUp /> {change}
                </small>
              </div>
              <svg className="plot" viewBox="0 0 500 134" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#308aff" stopOpacity=".48" />
                    <stop offset="1" stopColor="#1983ff" stopOpacity=".01" />
                  </linearGradient>
                </defs>
                {[16, 51, 86, 121].map((y) => (
                  <path key={y} d={'M0 ' + y + 'h500'} stroke="#ffffff20" strokeDasharray="3 5" />
                ))}
                <g key={index} className="animate-plot">
                  <path d={path + ' V134 H0 Z'} fill="url(#fill)" />
                  <path d={path} fill="none" stroke="#459dff" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="498" cy={index ? 9 : 14} r="11" fill="#368eff44" />
                  <circle
                    cx="498"
                    cy={index ? 9 : 14}
                    r="5"
                    fill="#fff"
                    stroke="#419dff"
                    strokeWidth="3"
                  />
                </g>
              </svg>
              <div className="row ticks">
                {ticks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="alerts">
              <div className="row">
                <strong>
                  <Sparkles /> Prioridades de hoje
                </strong>
                <span>Lojario IA</span>
              </div>
              {alerts.map(({ id, icon: Icon, text }) => (
                <a key={id} href="#inteligencia" onClick={() => select(id)}>
                  <Icon />
                  {text}
                  <ChevronRight />
                </a>
              ))}
            </div>
          </div>
          <div className="float-note">
            <span>
              <ArrowUpRight />
            </span>
            <div>
              Meta do mês<strong>76,9% atingidos</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
