export const PANEL = 'https://painel.lojario.com/';
export const CONTACT = 'contato@lojario.com.br';

export type PlanName = 'Essencial' | 'Pro' | 'Intelligence' | 'Ainda não sei';

/** O que cada plano libera confere com a seção "Planos e piloto" do README do painel. */
export const plans: { name: PlanName; line: string; first: string; regular: string; has: string[]; featured?: boolean }[] = [
  {
    name: 'Essencial', line: 'Para pôr a loja em ordem.', first: '49,90', regular: '89,90',
    has: ['Caixa, estoque, clientes, vendas, metas e fechamento', 'Equipe com tarefas, horários e recados', 'Avisos do que está acabando e de quem parou de comprar'],
  },
  {
    name: 'Pro', line: 'Para decidir com a ajuda da IA.', first: '79,90', regular: '149,90', featured: true,
    has: ['Tudo do Essencial', 'A IA analisa a loja quando você pede', 'Mostra até três prioridades do dia e explica o porquê'],
  },
  {
    name: 'Intelligence', line: 'Para vender mais com um plano pronto.', first: '189,90', regular: '299,90',
    has: ['Tudo do Pro', 'Conversa com o Lio, a IA da Lojario', 'Oferta, roteiro de vídeo e mensagem de WhatsApp prontos para usar'],
  },
];

export const faqs: [string, string][] = [
  ['Tenho dificuldade com computador. Vou conseguir usar?', 'A Lojario foi feita para o dia a dia da loja, com telas simples e em português claro. Se você travar em uma tela, o Lio explica para que ela serve. Ele também ensina, passo a passo, a cadastrar produtos e clientes.'],
  ['Preciso comprar algum equipamento?', 'Não. A Lojario abre no computador, no tablet ou no celular que você já tem. Também dá para deixar o ícone dela na tela, como um aplicativo.'],
  ['Já uso caderno ou planilha. Vou ter que começar do zero?', 'Se você tem planilha, a Lojario lê os produtos e os clientes, e você só confere. Os produtos também entram pelo arquivo XML da nota do fornecedor. Quem usa caderno cadastra aos poucos, enquanto vende.'],
  ['Serve para o meu tipo de loja?', 'Serve para lojas físicas que vendem produtos prontos, como roupas, calçados, acessórios, presentes, papelaria e cosméticos.'],
  ['A IA pode mexer na loja sem eu saber?', 'Não. Ela avisa e sugere. Não muda preço, não mexe no estoque, não manda mensagem e não publica nada. Quem decide é sempre você.'],
  ['Meus funcionários vão ver o faturamento?', 'Só o que você permitir. Cada um entra com o próprio acesso e você escolhe se ele pode vender, ver o estoque, cadastrar clientes ou consultar o histórico de vendas.'],
  ['Posso usar a IA à vontade?', 'Os avisos aparecem sempre que você abre o sistema, sem limite. Já a análise e a conversa com o Lio têm um número de pedidos por dia, que aparece no painel.'],
  ['E se a internet cair?', 'Na conta da loja, a venda fica guardada no aparelho e é enviada quando a conexão volta. No acesso do funcionário, é preciso ter internet para registrar a venda.'],
  ['Pago alguma coisa para entrar na lista?', 'Não. Você só paga quando a Lojario lançar, em janeiro de 2027, e você decidir ativar a sua loja. Não há fidelidade.'],
];
