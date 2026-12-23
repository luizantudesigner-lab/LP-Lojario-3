/**
 * Exemplos do Intelligence. Os dados são fictícios, mas cada parte existe na resposta real:
 * oferta, motivo, passos, fala de balcão, roteiro, WhatsApp, legenda, clientes e anúncio.
 * O primeiro é o mesmo exemplo da prévia do painel (IntelligencePreview.jsx).
 */
export type Piece = 'camisa' | 'bermuda' | 'tenis' | 'meia' | 'calca' | 'blusa' | 'bolsa' | 'lenco';
type Item = { name: string; price: number; stock: number; piece: Piece; color: string };
export type Campaign = {
  id: string;
  button: string;
  ask: string;
  answer: string;
  items: [Item, Item];
  discount?: number;
  why: string;
  steps: string[];
  counter: string;
  scenes: { sec: string; film: string; screen: string; say: string }[];
  whats: string;
  post: string;
  clients: [string, string][];
  ad: string;
};

export const reais = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Mesma conta do servidor: em centavos e limitada pela peça que acaba primeiro. */
export function quote({ items, discount = 0 }: Campaign) {
  const full = items.reduce((sum, i) => sum + Math.round(i.price * 100), 0);
  const total = Math.round((full * (100 - discount)) / 100);
  const times = Math.min(...items.map((i) => i.stock));
  return { full: full / 100, total: total / 100, times, revenue: (total * times) / 100 };
}

export const campaigns: Campaign[] = [
  {
    id: 'mes', button: 'O mês está fraco',
    ask: 'Preciso faturar mais R$ 8 mil até sábado. Monte uma campanha completa e me diga quem chamar.',
    answer: 'Eu montaria um look com duas peças que você já tem. Quem veio buscar a bermuda pode levar a camisa também, sem você baixar o preço.',
    items: [
      { name: 'Bermuda Elastano', price: 89.9, stock: 54, piece: 'bermuda', color: '#1467ff' },
      { name: 'Camisa Premium', price: 109.9, stock: 41, piece: 'camisa', color: '#ffc24b' },
    ],
    why: 'Saíram 18 bermudas e só 4 camisas em 30 dias. Mostrar as duas juntas no provador dá uma razão para experimentar a camisa.',
    steps: ['Pendure a bermuda e a camisa juntas, perto do provador, com o preço à vista.', 'Quem pedir a bermuda, convide para provar com a camisa.', 'Anote quantos provaram e quantos levaram as duas.'],
    counter: 'Quer ver como fica essa bermuda com uma camisa por cima? Vou deixar as duas no provador.',
    scenes: [
      { sec: '0 a 4 s', film: 'Segure a bermuda na cintura, de frente para a câmera.', screen: 'Com o que eu uso?', say: 'Qual camisa combina com essa bermuda?' },
      { sec: '4 a 10 s', film: 'Pendure as duas peças lado a lado, na mesma arara.', screen: 'Um look para o sábado', say: 'Eu usaria essa aqui, com a manga dobrada.' },
      { sec: '10 a 15 s', film: 'Ponha as duas no balcão e filme de perto.', screen: 'R$ 199,80', say: 'O look completo sai por R$ 199,80.' },
      { sec: '15 a 20 s', film: 'Volte para a câmera e aponte para o provador.', screen: 'Me chama com seu tamanho', say: 'Me manda seu tamanho que eu confiro.' },
    ],
    whats: 'Oi! Separei uma combinação de bermuda e camisa para o fim de semana. A bermuda sai por R$ 89,90 e a camisa por R$ 109,90. Quer que eu te mande uma foto das duas juntas no seu tamanho?',
    post: 'Escolheu a bermuda e ficou na dúvida sobre a parte de cima? A gente montou um look para você provar. As duas saem por R$ 199,80. Manda seu tamanho no direct.',
    clients: [['Ana Lima', '6 compras, sumiu há 65 dias'], ['Ivo Reis', '3 compras, sumiu há 72 dias'], ['Célia Prado', '5 compras, sumiu há 68 dias']],
    ad: 'Poste o vídeo de graça primeiro. Se pedirem tamanho, coloque R$ 20 por dia, por dois dias, para quem mora perto. Se não vender, pare.',
  },
  {
    id: 'parado', button: 'Mercadoria parada',
    ask: 'Tenho 26 tênis parados há dois meses. Monte uma campanha completa sem queimar o preço.',
    answer: 'Eu tiraria o tênis da prateleira e colocaria no pé de quem entra. Junte com o kit de meias, que já vende bem, e mantenha o preço dos dois.',
    items: [
      { name: 'Tênis Casual', price: 189.9, stock: 26, piece: 'tenis', color: '#ff7a59' },
      { name: 'Kit de Meias', price: 29.9, stock: 60, piece: 'meia', color: '#5fd3b0' },
    ],
    why: 'O tênis não vende há 60 dias, mas saíram 22 kits de meias no mês. Quem já parou na meia está a um passo de calçar o tênis.',
    steps: ['Coloque três numerações do tênis ao lado das meias, com o preço à vista.', 'Quem pegar uma meia, convide para calçar e dar uma volta na loja.', 'Se ninguém calçar em dois dias, mude o lugar antes de mexer no preço.'],
    counter: 'Quer sentir no pé? Calça com essa meia e dá uma volta, sem compromisso.',
    scenes: [
      { sec: '0 a 4 s', film: 'Segure o tênis na altura do peito, bem perto da lente.', screen: 'Cano curto ou alto?', say: 'Com qual meia você usaria esse tênis?' },
      { sec: '4 a 10 s', film: 'Filme o tênis ao lado das meias.', screen: 'Olha a diferença', say: 'Com a curta fica assim. Com a alta muda tudo.' },
      { sec: '10 a 15 s', film: 'Ponha o tênis e o kit no balcão, com o preço.', screen: 'R$ 219,80', say: 'O tênis e o kit saem por R$ 219,80.' },
      { sec: '15 a 20 s', film: 'Olhe para a câmera e faça o convite.', screen: 'Qual é o seu número?', say: 'Me diz seu número que eu confiro aqui.' },
    ],
    whats: 'Oi! Montei o tênis casual com um kit de meias. Os dois juntos saem por R$ 219,80. Me diz o seu número que eu vejo se tenho aqui.',
    post: 'Cano curto ou cano alto? O tênis é o mesmo e o visual muda bastante. Tênis e kit de meias por R$ 219,80. Comenta o seu número que a gente confere.',
    clients: [['Bruno Sá', '4 compras, sumiu há 61 dias'], ['Rita Moraes', '2 compras, sumiu há 80 dias'], ['Davi Nunes', '3 compras, sumiu há 74 dias']],
    ad: 'Comece sem pagar, no Status e nos Stories. Se cinco pessoas perguntarem o número, teste R$ 20 por dia, por dois dias, perto da loja.',
  },
  {
    id: 'sumiram', button: 'Os clientes sumiram',
    ask: 'Os clientes antigos pararam de vir. Quem eu chamo e o que eu ofereço? Quero a campanha completa.',
    answer: 'Comece por quem já comprou mais de uma vez. Chame uma pessoa por vez, com um motivo para voltar: a calça que mais vendeu no mês, com uma blusa que combina.',
    items: [
      { name: 'Calça Alfaiataria', price: 240, stock: 16, piece: 'calca', color: '#6b7ff0' },
      { name: 'Blusa Canelada', price: 79.9, stock: 22, piece: 'blusa', color: '#ff9db0' },
    ],
    why: 'Oito clientes que já compraram mais de uma vez não voltam há 60 dias. Falar com quem já gosta da loja não custa anúncio.',
    steps: ['Chame duas pessoas por vez, para responder na hora.', 'Escreva o nome da pessoa e mande a foto das duas peças.', 'Quem responder, combine um horário para provar.'],
    counter: 'Que bom te ver de novo! Posso te mostrar uma blusa que combina com essa calça?',
    scenes: [
      { sec: '0 a 4 s', film: 'Segure a calça na cintura, de frente para a luz.', screen: 'Uma calça, dois jeitos', say: 'Dá para usar essa calça de dois jeitos.' },
      { sec: '4 a 10 s', film: 'Pendure a calça e mostre com a blusa ao lado.', screen: 'Trabalho ou passeio?', say: 'Para trabalhar, assim. Para sair, só troco a blusa.' },
      { sec: '10 a 15 s', film: 'Ponha as duas peças no balcão, com o preço.', screen: 'R$ 319,90', say: 'A calça e a blusa saem por R$ 319,90.' },
      { sec: '15 a 20 s', film: 'Volte para a câmera e chame para provar.', screen: 'Vem provar', say: 'Qual você usaria? Vem provar com a gente.' },
    ],
    whats: 'Oi, tudo bem? Faz um tempo que você não passa aqui e eu lembrei de você. Montei uma calça com uma blusa, R$ 319,90 as duas. Quer que eu mande uma foto?',
    post: 'Uma calça, dois jeitos de usar. Com a blusa por dentro para trabalhar ou solta para sair. As duas por R$ 319,90. Qual combina mais com você?',
    clients: [['Ana Lima', '6 compras, sumiu há 65 dias'], ['Célia Prado', '5 compras, sumiu há 68 dias'], ['Joana Melo', '4 compras, sumiu há 90 dias']],
    ad: 'Guarde o dinheiro do anúncio. Fale primeiro com as oito pessoas da lista e só depois decida se vale pagar para divulgar.',
  },
  {
    id: 'data', button: 'Data especial chegando',
    ask: 'O Dia das Mães está chegando e eu não planejei nada. Quero uma campanha completa com 10% de desconto.',
    answer: 'Eu venderia o presente pronto. Quem deixa para a última hora quer entrar, escolher e sair com o pacote na mão.',
    items: [
      { name: 'Bolsa Tiracolo', price: 159.9, stock: 18, piece: 'bolsa', color: '#ff7a59' },
      { name: 'Lenço Estampado', price: 49.9, stock: 30, piece: 'lenco', color: '#ffc24b' },
    ],
    discount: 10,
    why: 'Você tem 18 bolsas e 30 lenços. Com 10%, o presente sai por R$ 188,82. Confira se esse valor cobre o custo das peças e a taxa do cartão.',
    steps: ['Monte três presentes prontos no balcão, com o preço à vista.', 'Pergunte a quem entrar se já escolheu o presente da mãe.', 'Anote o horário de retirada de quem reservar pelo WhatsApp.'],
    counter: 'Já escolheu o presente da sua mãe? Esse aqui já sai pronto, é só levar.',
    scenes: [
      { sec: '0 a 4 s', film: 'Mostre a bolsa de frente, sem falar o preço ainda.', screen: 'E o presente dela?', say: 'Ainda não comprou o presente da sua mãe?' },
      { sec: '4 a 10 s', film: 'Filme a bolsa e o lenço lado a lado.', screen: 'Já vai montado', say: 'A bolsa e o lenço vão juntos, prontos para dar.' },
      { sec: '10 a 15 s', film: 'Ponha o presente montado no balcão.', screen: 'R$ 188,82', say: 'Com 10% de desconto, sai por R$ 188,82.' },
      { sec: '15 a 20 s', film: 'Olhe para a câmera e convide a reservar.', screen: 'Reserve o seu', say: 'Me chama que eu separo e você só busca.' },
    ],
    whats: 'Oi! Já escolheu o presente do Dia das Mães? Montei uma bolsa com um lenço, os dois por R$ 188,82. Se quiser, eu separo e você só passa para buscar.',
    post: 'O presente da sua mãe já está montado. Bolsa e lenço por R$ 188,82, prontos para levar. Manda uma mensagem que a gente separa o seu.',
    clients: [['Ivo Reis', '3 compras, sumiu há 72 dias'], ['Davi Nunes', '3 compras, sumiu há 74 dias'], ['Rita Moraes', '2 compras, sumiu há 80 dias']],
    ad: 'Com 18 presentes, comece pelos seus clientes. Se sobrar metade, teste R$ 20 por dia, por dois dias, mostrando o vídeo a quem mora perto.',
  },
];

/** Outros pedidos que cabem no Intelligence. */
export const asks = [
  'O que eu devo repor primeiro?',
  'Vale a pena pagar anúncio agora?',
  'Me dê ideias de vídeo para gravar esta semana.',
  'Se eu der 15% de desconto, quanto consigo faturar?',
  'O que eu respondo para quem acha caro?',
  'Quanto preciso vender por dia para bater a meta?',
  'Escreva a legenda para a foto dessa bolsa.',
  'Qual produto eu coloco na vitrine?',
];
