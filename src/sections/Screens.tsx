import { useRef, useState } from 'react';
import { Boxes, CalendarDays, Calculator, House, ShoppingCart, Target, UserRound, UsersRound, type LucideIcon } from 'lucide-react';

const files = import.meta.glob('../telas/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const img = (name: string) => files[`../telas/${name}.webp`];

const screens: { id: string; name: string; icon: LucideIcon; title: string; text: string }[] = [
  { id: 'caixa', name: 'Caixa', icon: ShoppingCart, title: 'Venda em poucos toques.', text: 'Toque nos produtos, escolha como o cliente vai pagar e pronto. O recibo sai e o estoque desconta sozinho.' },
  { id: 'estoque', name: 'Estoque', icon: Boxes, title: 'Descubra a falta antes do cliente.', text: 'Veja quantas peças tem de cada produto. O que está acabando aparece no alto da tela, a tempo de repor.' },
  { id: 'clientes', name: 'Clientes', icon: UserRound, title: 'Saiba quem compra de você.', text: 'Quanto cada cliente já gastou e quando veio pela última vez. Um toque abre a conversa no WhatsApp.' },
  { id: 'vendas', name: 'Vendas', icon: CalendarDays, title: 'Veja os dias bons e os dias fracos.', text: 'O mês inteiro em um calendário. Quanto mais azul o dia, mais a loja vendeu.' },
  { id: 'equipe', name: 'Equipe', icon: UsersRound, title: 'Cada um sabe o que fazer.', text: 'Passe uma tarefa para o funcionário e acompanhe até ficar pronta, sem precisar perguntar toda hora.' },
  { id: 'metas', name: 'Metas', icon: Target, title: 'Saiba quanto falta para a meta.', text: 'Acompanhe o lucro da loja e as vendas de cada funcionário enquanto ainda dá tempo de correr atrás.' },
  { id: 'fechamento', name: 'Fechamento', icon: Calculator, title: 'Feche o mês sem fazer conta.', text: 'Vendas menos custos, taxas e despesas. Você vê quanto sobrou e guarda tudo em PDF.' },
  { id: 'resumo', name: 'Resumo', icon: House, title: 'Entenda a loja em um minuto.', text: 'Quanto vendeu hoje, quanto vendeu no mês e o que precisa de atenção, tudo na primeira tela.' },
];

export function Screens() {
  const [at, setAt] = useState(0);
  const info = useRef<HTMLDivElement>(null);
  const now = screens[at];
  const next = screens[(at + 1) % screens.length];
  const goNext = () => {
    setAt((at + 1) % screens.length);
    // Volta ao começo da explicação quando ela já saiu da tela.
    if (info.current && info.current.getBoundingClientRect().top < 90) info.current.scrollIntoView({ block: 'start' });
  };
  return (
    <section className="wrap screens" id="sistema">
      <h2>A loja inteira na sua mão.</h2>
      <p className="lead">Do caixa ao fechamento do mês, tudo no mesmo sistema. Toque em uma parte para ver a tela de verdade.</p>
      <div className="screen-tabs" role="tablist" aria-label="Partes do sistema">
        {screens.map(({ id, name, icon: Icon }, i) => (
          <button key={id} type="button" role="tab" id={`aba-${id}`} aria-controls="tela" aria-selected={i === at} onClick={() => setAt(i)}><Icon size={28} strokeWidth={1.9} />{name}</button>
        ))}
      </div>
      <div className="screen" id="tela" role="tabpanel" aria-labelledby={`aba-${now.id}`}>
        <div className="screen-info" ref={info}>
          <div><h3>{now.title}</h3><p>{now.text}</p></div>
          <button type="button" className="btn soft" onClick={goNext}>Próxima: {next.name}</button>
        </div>
        <picture key={now.id}>
          <source media="(max-width: 700px)" srcSet={img(`${now.id}-m`)} width="780" height="1400" />
          <img src={img(now.id)} width="1800" height="1110" alt={`Tela de ${now.name} da Lojario, com dados fictícios`} />
        </picture>
        <button type="button" className="btn screen-next" onClick={goNext}>Próxima: {next.name}</button>
      </div>
      <p className="fine">Telas reais da Lojario, com uma loja fictícia.</p>
    </section>
  );
}
