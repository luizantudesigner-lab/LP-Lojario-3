export const PANEL = 'https://painel.lojario.com/';
export const CONTACT = 'contato@lojario.com.br';

export type PlanName = 'Essencial' | 'Pro' | 'Intelligence' | 'Ainda não sei';

export const plans: { name: PlanName; line: string; first: string; regular: string; featured?: boolean }[] = [
  { name: 'Essencial', line: 'O sistema da loja, a Equipe e os avisos do Lio.', first: '49,90', regular: '89,90' },
  { name: 'Pro', line: 'O Essencial, com a IA analisando os números da loja.', first: '79,90', regular: '149,90', featured: true },
  { name: 'Intelligence', line: 'O Pro, com o chat que monta campanhas para você.', first: '189,90', regular: '299,90' },
];

/** O que cada plano libera, na ordem Essencial, Pro e Intelligence. Confere com o README do painel. */
export const compare: [string, string, [boolean, boolean, boolean]][] = [
  ['Sistema completo', 'Caixa, estoque, clientes, vendas, crediário, metas, relatórios e fechamento', [true, true, true]],
  ['Equipe', 'Acesso individual, missões, chat, turnos, escala e metas', [true, true, true]],
  ['Avisos do Lio', 'Estoque acabando, clientes que sumiram, aniversários e ritmo da meta', [true, true, true]],
  ['Ajuda e tutoriais', 'O Lio ensina a preencher cada tela', [true, true, true]],
  ['Análise com IA', 'Até três prioridades do dia, com os números que as explicam', [false, true, true]],
  ['Chat Intelligence', 'Oferta, roteiro de Reels, textos, clientes e anúncios', [false, false, true]],
];

export const faqs: [string, string][] = [
  ['O que quer dizer instalar IA na loja?', 'Quer dizer usar a Lojario como o sistema da sua loja. A IA já vem dentro dele: ela lê as vendas, o estoque e os clientes que você registra e mostra o que precisa de atenção. Não há equipamento para comprar nem conta de IA para configurar.'],
  ['Serve para qualquer tipo de loja?', 'Serve para lojas físicas que vendem produtos prontos, como roupas, calçados, acessórios, presentes, papelaria e cosméticos.'],
  ['Qual plano escolher?', 'O Essencial organiza a loja e a equipe, com os avisos do Lio. O Pro inclui a análise com IA, que aponta até três prioridades do dia. O Intelligence inclui o chat, que monta a oferta, o roteiro de Reels e os textos da campanha.'],
  ['A IA faz alguma coisa sozinha?', 'Ela analisa e sugere. Não altera preços nem estoque, não envia mensagens, não publica campanhas e não compra anúncios. Toda ação depende de você.'],
  ['Existe limite de uso da IA?', 'Existe. A análise e o chat têm um limite diário de pedidos por loja, mostrado no painel. Os avisos do Lio, a ajuda e os tutoriais não gastam pedidos.'],
  ['Meus funcionários veem tudo?', 'Não. Cada um entra com o próprio acesso e você define o que ele pode fazer: vender, consultar o estoque, cadastrar clientes ou cancelar vendas. O faturamento da loja, a análise com IA e o chat Intelligence ficam com o dono.'],
  ['Vou ter que cadastrar tudo de novo?', 'Não. Você importa produtos e clientes por planilha e confere tudo antes de salvar. Os produtos também podem entrar pelo XML da nota fiscal de compra.'],
  ['Onde a Lojario funciona?', 'No navegador do computador, do tablet e do celular. Você também pode instalar como aplicativo pelo Chrome, no iPhone e no Android.'],
  ['E se a internet cair no meio do dia?', 'Na conta da loja, as vendas ficam guardadas no aparelho e sincronizam quando a conexão volta. No acesso individual do funcionário, registrar uma venda exige internet.'],
  ['Pago alguma coisa para entrar na lista?', 'Não. A lista guarda o seu lugar e o desconto do primeiro mês. A cobrança só começa quando a Lojario lançar e você ativar a sua loja. Não há fidelidade.'],
];
