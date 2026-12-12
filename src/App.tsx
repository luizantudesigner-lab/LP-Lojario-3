import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { AskLojarioSection } from './sections/AskLojarioSection';
import { CompleteManagementSection } from './sections/CompleteManagementSection';
import { SavingsSection } from './sections/SavingsSection';
import { Pricing } from './sections/Pricing';
import { allowance, contact } from './lib/store';
import { track } from './lib/analytics';

const POS = lazy(() => import('./sections/POSSection'));
function Deferred({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '700px' },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="deferred">
      {load && <Suspense fallback={<p>Carregando o caixa…</p>}>{children}</Suspense>}
    </div>
  );
}

const steps = [
  [
    'Escolha um plano',
    'Defina a frequência de uso da IA e confirme as condições com a equipe da Lojario.',
  ],
  [
    'Traga seus produtos',
    'Importe produtos e clientes por planilha. Confira os dados antes de concluir a migração.',
  ],
  [
    'Registre suas vendas',
    'Acompanhe o giro de cada peça, o histórico dos clientes e as metas dos vendedores.',
  ],
];
const faq = [
  [
    'Posso usar pelo celular?',
    'Sim. A Lojario funciona pelo navegador do celular, do tablet e do computador.',
  ],
  [
    'Já tenho outro sistema. Vou precisar recadastrar tudo?',
    'Você pode trazer produtos e clientes por planilha. Para produtos, também é possível importar o XML da nota de compra.',
  ],
  [
    'Qual é o limite de IA do Essencial?',
    allowance +
      ' A franquia vale para perguntas e análises, sem limitar as vendas, os clientes ou os produtos.',
  ],
  [
    'A IA envia mensagens ou faz compras sozinha?',
    'Você decide o que fazer com as sugestões. Compras e mensagens a clientes dependem da sua aprovação.',
  ],
  [
    'Consigo definir permissões para os vendedores?',
    'Sim. Cada pessoa pode ter seu próprio acesso. Você define as permissões e acompanha as metas individuais.',
  ],
  [
    'O primeiro mês é gratuito?',
    'O primeiro mês tem desconto. A partir do segundo mês vale a mensalidade indicada no plano. Você pode explorar as demonstrações desta página sem criar uma conta.',
  ],
  [
    'Posso cancelar quando quiser?',
    'Sim. Não há fidelidade nem multa de cancelamento. O acesso continua até o fim do período pago.',
  ],
];
const legacy: Record<string, string> = {
  'seu-time': 'inteligencia',
  'resumo-do-dia': 'inteligencia',
  'como-funciona': 'frente-de-caixa',
  recursos: 'sistema',
  diferencial: 'como-comeca',
  supervisao: 'sistema',
  estoque: 'inteligencia',
  clientes: 'inteligencia',
  financeiro: 'inteligencia',
  compras: 'inteligencia',
};

export default function App() {
  const [question, setQuestion] = useState('estoque');
  function select(id: string) {
    setQuestion(id);
    track('open_demo', id);
  }
  useEffect(() => {
    function navigate() {
      const hash = location.hash.slice(1);
      if (['estoque', 'clientes', 'financeiro', 'compras'].includes(hash)) setQuestion(hash);
      const target = Object.hasOwn(legacy, hash) ? legacy[hash] : hash;
      if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'instant' });
    }
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  return (
    <div id="inicio">
      <a className="skip" href="#conteudo">
        Ir ao conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero select={select} />
        <AskLojarioSection active={question} select={select} />
        <section id="frente-de-caixa" className="block wrap">
          <div className="eyebrow">Frente de caixa</div>
          <h2>Faça uma venda de teste.</h2>
          <p className="sub">
            Escolha peças, aplique um desconto e veja o total mudar. Você pode testar sem cadastro ou
            cobrança.
          </p>
          <Deferred>
            <POS />
          </Deferred>
        </section>
        <CompleteManagementSection />
        <SavingsSection />
        <section className="block tinted" id="como-comeca">
          <div className="wrap">
            <div className="eyebrow">Como começar</div>
            <h2>Da sua planilha para a Lojario.</h2>
            <ol className="steps">
              {steps.map(([title, body], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <Pricing />
        <section className="block tinted" id="faq">
          <div className="wrap faq">
            <div>
              <div className="eyebrow">Dúvidas frequentes</div>
              <h2>Ficou com alguma dúvida?</h2>
              <a className="text-link" href={'mailto:' + contact}>
                Fale com a equipe <ArrowRight />
              </a>
            </div>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="block closing">
          <div className="wrap">
            <h2>Qual vai ser a próxima compra da sua loja?</h2>
            <p>Use o que você já vendeu para decidir o que vai para a prateleira.</p>
            <a className="btn primary" href="#preco" onClick={() => track('view_plans', 'footer')}>
              Comparar planos <ArrowRight />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
