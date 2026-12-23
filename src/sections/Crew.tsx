import { Lio, type LioScene } from '../components/Lio';

const crew: [LioScene, string, string][] = [
  ['box', 'Cuida do estoque', 'Avisa o que vai acabar, em quantos dias, e o que está parado há dois meses.'],
  ['write', 'Faz o marketing', 'Cria a campanha, o roteiro do vídeo, a legenda e a mensagem de WhatsApp, no plano Intelligence.'],
  ['people', 'Cuida dos clientes', 'Mostra quem sumiu, quem faz aniversário hoje e quem mais comprou no mês.'],
  ['chart', 'Acompanha as vendas', 'Compara com o mês passado e diz quanto falta para a meta, enquanto dá tempo.'],
  ['money', 'Fecha as contas', 'Desconta o custo, a taxa da maquininha e as despesas. Você vê quanto sobrou de verdade.'],
  ['book', 'Treina a equipe', 'Explica cada tela e ensina a cadastrar e a vender, passo a passo.'],
];

export function Crew() {
  return (
    <section className="wrap crew">
      <h2>A grande rede tem um time inteiro cuidando da loja. Agora você também tem.</h2>
      <p className="lead">Marketing, estoque, financeiro, atendimento. Esse time sempre custou caro demais para a loja de bairro. Com a Lojario, o Lio, nossa inteligência artificial, faz esse trabalho com você todos os dias.</p>
      <ul>{crew.map(([scene, title, text]) => <li key={title}><Lio scene={scene} size={148} /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
    </section>
  );
}
