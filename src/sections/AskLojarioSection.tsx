import {
  Boxes,
  Users,
  ChartNoAxesCombined,
  ClipboardList,
  Target,
  Wallet,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

const questions = [
  {
    id: 'estoque',
    icon: Boxes,
    question: 'O que vai acabar primeiro?',
    role: 'Estoque',
    headline: 'Só restam 4 dias de camisetas.',
    answer:
      'Você vende duas camisetas Essential por dia e tem oito em estoque. Seu fornecedor leva cinco dias para entregar.',
    detail:
      'Antecipe o pedido ou negocie uma entrega mais rápida. A calça Slim e o boné Classic também precisam de reposição.',
  },
  {
    id: 'clientes',
    icon: Users,
    question: 'Quais clientes estão sumindo?',
    role: 'Relacionamento',
    headline: '12 clientes frequentes não voltam há pelo menos 60 dias.',
    answer:
      'Beatriz comprou 11 vezes e está há 64 dias sem voltar. Carlos fez seis compras e a última foi há 72 dias.',
    detail:
      'Comece por quem costumava comprar todo mês. Revise a mensagem e envie só para quem autorizou o contato.',
  },
  {
    id: 'margem',
    icon: ChartNoAxesCombined,
    question: 'Por que vendi mais e lucrei menos?',
    role: 'Margem',
    headline: 'Os descontos passaram de 4% para 11%.',
    answer:
      'O faturamento subiu 14,2%, mas peças com margem menor já representam 54% das vendas. A combinação reduziu o lucro do período.',
    detail:
      'Revise o desconto médio por vendedor e os preços dos seis produtos com maior queda de margem.',
  },
  {
    id: 'financeiro',
    icon: Wallet,
    question: 'Quanto lucrei neste mês?',
    role: 'Financeiro',
    headline: 'Lucro estimado de R$ 14.820,00.',
    answer:
      'Dos R$ 38.450,00 vendidos, R$ 17.680,00 foram gastos nas mercadorias e R$ 5.950,00 em outras despesas. A margem estimada ficou em 38,5%.',
    detail: 'Confira se todas as despesas do mês já foram lançadas antes de fechar o resultado.',
  },
  {
    id: 'compras',
    icon: ClipboardList,
    question: 'O que comprar com R$ 3.000?',
    role: 'Compras',
    headline: 'Uma reposição de R$ 2.940,00.',
    answer:
      '20 camisetas Essential por R$ 760, 10 calças Slim por R$ 850, 15 bonés Classic por R$ 630 e 10 bermudas por R$ 700. Sobram R$ 60.',
    detail: 'Priorize as camisetas e confirme a grade de tamanhos das calças antes de enviar o pedido.',
  },
  {
    id: 'meta',
    icon: Target,
    question: 'Vou bater a meta do mês?',
    role: 'Metas',
    headline: 'Faltam R$ 11.550,00 para a meta.',
    answer:
      'Você já vendeu R$ 38.450,00 de uma meta de R$ 50.000,00. Com sete dias de vendas pela frente, precisa faturar R$ 1.650,00 por dia.',
    detail:
      'Divida a meta diária entre os vendedores de acordo com os turnos e acompanhe o resultado no fechamento.',
  },
];

export function AskLojarioSection({ active, select }: { active: string; select: (id: string) => void }) {
  const item = questions.find((q) => q.id === active) ?? questions[0];
  return (
    <section id="inteligencia" className="block tinted">
      <div className="wrap">
        <div className="eyebrow">Demonstração interativa</div>
        <h2>O que merece sua atenção hoje?</h2>
        <p className="sub">
          Escolha uma pergunta para ver como a IA usa os dados de uma loja de exemplo.
        </p>
        <div className="grid ask">
          <div className="questions" role="group" aria-label="Perguntas de exemplo">
            {questions.map(({ id, icon: Icon, question }) => (
              <button key={id} aria-pressed={active === id} onClick={() => select(id)}>
                <Icon />
                {question}
                <ChevronRight />
              </button>
            ))}
          </div>
          <article className="surface answer" aria-live="polite" aria-atomic="true">
            <div className="eyebrow">
              <Sparkles /> Lojario IA · {item.role}
            </div>
            <div key={active} className="fade">
              <h3>{item.headline}</h3>
              <p>{item.answer}</p>
              <div className="suggestion">
                <strong>Próximo passo</strong>
                {item.detail}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
