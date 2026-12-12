import { useState } from 'react';
import {
  Boxes,
  ChartNoAxesCombined,
  CreditCard,
  Receipt,
  Target,
  Users,
  UserRoundCheck,
} from 'lucide-react';

const areas = [
  {
    label: 'Relatórios',
    icon: ChartNoAxesCombined,
    title: 'Fechamento do mês',
    stats: [
      ['Faturamento', 'R$ 38.450'],
      ['Custo das peças', 'R$ 17.680'],
      ['Outras despesas', 'R$ 5.950'],
      ['Lucro estimado', 'R$ 14.820'],
    ],
  },
  {
    label: 'Vendas',
    icon: Receipt,
    title: 'Últimas vendas',
    stats: [
      ['15h42 · Pix', 'R$ 400'],
      ['15h18 · Débito', 'R$ 189'],
      ['14h50 · Crédito', 'R$ 678'],
      ['14h12 · Pix', 'R$ 149'],
    ],
  },
  {
    label: 'Estoque',
    icon: Boxes,
    title: 'Estoque físico',
    note: 'Além das peças com estoque baixo, há R$ 4.820 em produtos sem saída há mais de 60 dias. Revise esses itens antes de fazer um novo pedido.',
    stats: [
      ['Camiseta Essential', '8 un.'],
      ['Calça Slim', '5 un.'],
      ['Boné Classic', '3 un.'],
      ['Bermuda Sarja', '24 un.'],
    ],
  },
  {
    label: 'Clientes',
    icon: Users,
    title: 'Clientes e fidelidade',
    stats: [
      ['Cadastrados', '482'],
      ['Ticket médio', 'R$ 214'],
      ['Taxa de retorno', '68%'],
      ['Resgates no mês', '24'],
    ],
  },
  {
    label: 'Caixa',
    icon: CreditCard,
    title: 'Movimento do caixa',
    note: 'Alerta de supervisão · Um vendedor aplicou 25% de desconto na venda #1038. O limite definido para a equipe era 10%.',
    stats: [
      ['Troco inicial', 'R$ 200'],
      ['Entradas em dinheiro', 'R$ 248'],
      ['Sangrias', 'R$ 100'],
      ['Saldo em dinheiro', 'R$ 348'],
    ],
  },
  {
    label: 'Metas',
    icon: Target,
    title: 'Meta de faturamento',
    stats: [
      ['Meta do mês', 'R$ 50.000'],
      ['Vendas', 'R$ 38.450'],
      ['Atingido', '76,9%'],
      ['Faltam', 'R$ 11.550'],
    ],
  },
  {
    label: 'Equipe',
    icon: UserRoundCheck,
    title: 'Desempenho da equipe',
    stats: [
      ['Lucas · Vendas', 'R$ 21.300'],
      ['Lucas · Meta', '85,2%'],
      ['Camila · Vendas', 'R$ 17.150'],
      ['Camila · Meta', '68,6%'],
    ],
  },
];

export function CompleteManagementSection() {
  const [area, setArea] = useState(areas[0]);
  return (
    <section className="block tinted" id="sistema">
      <div className="wrap">
        <div className="eyebrow">Por dentro do sistema</div>
        <h2>Da primeira venda ao fechamento.</h2>
        <p className="sub">Explore cada área da loja de exemplo.</p>
        <div className="tabs" role="group" aria-label="Áreas do sistema">
          {areas.map((item) => (
            <button key={item.label} onClick={() => setArea(item)} aria-pressed={area === item}>
              <item.icon />
              {item.label}
            </button>
          ))}
        </div>
        <div className="surface stats" aria-live="polite" aria-atomic="true">
          <h3>{area.title}</h3>
          <dl className="fade" key={area.label}>
            {area.stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {area.note && <p className="suggestion">{area.note}</p>}
        </div>
      </div>
    </section>
  );
}
