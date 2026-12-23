export const PANEL = 'https://painel.lojario.com/';
export const CONTACT = 'contato@lojario.com.br';

export type PlanName = 'Essencial' | 'Pro' | 'Intelligence' | 'Ainda não sei';

/**
 * Tudo o que existe no painel hoje, em todos os planos.
 * Só entra aqui o que já funciona. Confira o README do painel antes de incluir um item.
 */
export const tools: { name: string; items: string[] }[] = [
  { name: 'Caixa e vendas', items: ['Venda em poucos toques', 'Uso no computador, tablet e celular', 'Pix, cartão, dinheiro e venda a prazo', 'Desconto e frete na venda', 'Abertura e fechamento do caixa', 'Recibo com o logotipo da loja', 'Recibo pelo WhatsApp', 'Controle do que falta receber', 'Calendário de vendas'] },
  { name: 'Estoque', items: ['Baixa automática a cada venda', 'Aviso de produto acabando', 'Previsão de quantos dias o estoque dura', 'Valor parado na prateleira', 'Entrada pelo XML da nota', 'Importação de planilha', 'Inventário em PDF'] },
  { name: 'Clientes', items: ['Histórico de compras', 'Produtos favoritos de cada um', 'Pontos de fidelidade', 'Aniversariantes do dia', 'Lista de quem parou de comprar', 'Atalho para o WhatsApp'] },
  { name: 'Dinheiro', items: ['Fechamento do mês com o lucro real', 'Despesas fixas da loja', 'Taxas da maquininha', 'Meta de lucro', 'Comparação com o mês passado', 'Relatório por produto, vendedor e pagamento', 'Relatórios em PDF'] },
  { name: 'Equipe', items: ['Acesso individual por convite', 'Permissões por pessoa', 'Tela do dia de cada funcionário', 'Tarefas com prazo, urgência e foto', 'Chat com foto, áudio e PDF', 'Comunicados da gestão', 'Escala, folgas e férias', 'Início e passagem de turno', 'Metas e supermetas', 'Desempenho por vendedor', 'Medalhas e mural de conquistas', 'Clima da equipe', 'Conversa particular com código', 'Perfil com foto'] },
  { name: 'Ajuda do Lio', items: ['Resumo da loja ao abrir', 'Avisos do que é mais urgente', 'Explicação de cada tela', 'Aulas passo a passo'] },
];
export const countTools = (groups: typeof tools) => groups.reduce((n, g) => n + g.items.length, 0);

/** O que cada plano libera confere com a seção "Planos e piloto" do README do painel. */
export const plans: { name: PlanName; line: string; first: string; regular: string; day: string; plus: string; has: string[]; featured?: boolean }[] = [
  {
    name: 'Essencial', line: 'O sistema completo para organizar a loja e a equipe.', first: '49,90', regular: '89,90', day: 'R$ 3',
    plus: `${countTools(tools)} ferramentas:`,
    has: ['Caixa, recibos e venda a prazo', 'Estoque com aviso do que vai acabar', 'Clientes, pontos e aniversários', 'Lucro real no fim do mês', 'Equipe completa: tarefas, chat, escala, metas e turnos', 'Avisos e aulas do Lio'],
  },
  {
    name: 'Pro', line: 'A IA analisa a loja e diz por onde começar o dia.', first: '79,90', regular: '149,90', day: 'R$ 5',
    plus: 'Tudo do Essencial, mais:',
    has: ['Análise da loja feita pela IA', 'Até três prioridades do dia, da mais importante para a menos', 'O motivo de cada uma, com os seus números', 'O que fazer agora para resolver', 'Leitura de vendas, estoque, clientes e metas juntos'],
  },
  {
    name: 'Intelligence', line: 'A IA cria as campanhas para a sua loja vender mais.', first: '189,90', regular: '299,90', day: 'R$ 10', featured: true,
    plus: 'Tudo do Pro, mais:',
    has: ['Conversa com o Lio sobre a sua loja', 'Campanhas completas', 'Ofertas com a conta pronta', 'Simulação de desconto', 'Roteiro de vídeo cena por cena', 'Falas e textos do vídeo', 'Mensagens de WhatsApp', 'Legendas para o Instagram', 'Lista de clientes para chamar', 'Quanto gastar em anúncio', 'O que dizer no balcão', 'Passo a passo para a equipe', 'Ideias de marketing para a semana', 'Plano para mercadoria parada'],
  },
];

export const faqs: [string, string][] = [
  ['Tenho dificuldade com computador. Vou conseguir usar?', 'A Lojario foi feita para o dia a dia da loja, com telas simples e em português claro. Se você travar em uma tela, o Lio explica para que ela serve. Ele também ensina, passo a passo, a cadastrar produtos e clientes.'],
  ['Preciso comprar algum equipamento?', 'Não. A Lojario abre no computador, no tablet ou no celular que você já tem. Também dá para deixar o ícone dela na tela, como um aplicativo.'],
  ['Já uso caderno ou planilha. Vou ter que começar do zero?', 'Se você tem planilha, a Lojario lê os produtos e os clientes, e você só confere. Os produtos também entram pelo arquivo XML da nota do fornecedor. Quem usa caderno cadastra aos poucos, enquanto vende.'],
  ['Serve para o meu tipo de loja?', 'Serve para lojas físicas que vendem produtos prontos, como roupas, calçados, acessórios, presentes, papelaria e cosméticos.'],
  ['A IA pode mexer na loja sem eu saber?', 'Não. Ela avisa e sugere. Não muda preço, não mexe no estoque, não manda mensagem e não publica nada. Quem decide é sempre você.'],
  ['O Intelligence garante que eu vou vender mais?', 'Ninguém pode garantir venda. O que ele entrega é um plano feito com o seu estoque e os seus preços, com a oferta, o vídeo, as mensagens e o passo a passo. Colocar em prática é com você e a sua equipe.'],
  ['Meus funcionários vão ver o faturamento?', 'Só o que você permitir. Cada um entra com o próprio acesso e você escolhe se ele pode vender, ver o estoque, cadastrar clientes ou consultar o histórico de vendas.'],
  ['Posso usar a IA à vontade?', 'Os avisos aparecem sempre que você abre o sistema, sem limite. Já a análise e a conversa com o Lio têm um número de pedidos por dia, que aparece no painel.'],
  ['E se a internet cair?', 'Na conta da loja, a venda fica guardada no aparelho e é enviada quando a conexão volta. No acesso do funcionário, é preciso ter internet para registrar a venda.'],
  ['Pago alguma coisa para entrar na lista?', 'Não. Você só paga quando a Lojario lançar, em janeiro de 2027, e você decidir ativar a sua loja. Não há fidelidade.'],
];
