// The explorer is the only place that displays data from the demo store.
// Each option uses the same screen in the desktop and mobile captures.
export const groups = {
  cart: "Atendimento", central: "Ajuda do Lio", dashboard: "Contas e vendas",
  turnos: "Equipe", import: "Primeiros passos"
}
export const screens = [
  ['cart','Caixa','Confira o que a pessoa vai levar, escolha como ela vai pagar e registre a venda. O estoque já fica em dia.'],
  ['inventory','Estoque','Encontre um produto e veja se ainda tem na loja antes de prometer a peça ao cliente.'],
  ['marina','Clientes','Consulte as compras anteriores e os pontos do cliente pra oferecer algo que combine com ele.'],
  ['crediario','Vendas a prazo','Anote quem vai pagar e o dia combinado. Quando receber, marque a conta como paga.'],
  ['history','Histórico de vendas','Volte ao dia da venda e encontre o recibo se alguém vier trocar uma peça.'],
  ['central','Avisos do Lio','Veja o que merece atenção primeiro, como um produto acabando ou uma conta que passou do prazo.'],
  ['intelligence','Conversar com o Lio','No plano Intelligence, conte sua dúvida como se estivesse conversando no balcão. Peça ajuda com uma oferta ou um convite para o cliente voltar.'],
  ['dashboard','Resumo da loja','Confira como estão as vendas do dia e do mês quando quiser, mesmo longe do balcão.'],
  ['closing','Fechamento do mês','Registre as despesas da loja e confira quanto sobrou depois de pagar as contas.'],
  ['taxas','Taxas da maquininha','Cadastre o que a maquininha cobra pra saber quanto vai entrar de cada venda no cartão.'],
  ['reports','Relatórios','Veja quais produtos saem mais e em que dias a loja vende melhor. Isso ajuda na hora de fazer o próximo pedido.'],
  ['goals','Metas','Combine uma meta com a equipe e acompanhe o progresso ao longo do mês.'],
  ['turnos','Troca de turno','Quem está saindo deixa um recado sobre o que faltou fazer. Quem chega já sabe por onde começar.'],
  ['missoes','Tarefas da equipe','Escolha quem vai cuidar de uma tarefa e até quando. Veja o que já foi feito sem precisar perguntar no grupo.'],
  ['jornada','Meu dia na loja','Ao entrar, cada funcionário encontra as tarefas e os recados que precisa conferir.'],
  ['escala','Horários e folgas','Consulte quem trabalha amanhã antes de combinar uma entrega com o fornecedor.'],
  ['chat','Conversas da equipe','Mande um recado e mostre uma peça com uma foto, sem misturar as conversas da loja com as pessoais.'],
  ['pessoas','Pessoas da equipe','Veja quem trabalha com você e conheça o perfil de cada colega.'],
  ['perfis','Acesso dos funcionários','Escolha quais áreas cada pessoa pode usar para fazer o trabalho dela.'],
  ['dia','Fim do turno','Quem terminou o dia pode contar como foi e deixar os recados para o próximo turno.'],
  ['clima','Como foi o dia','Veja o que a equipe contou sobre o trabalho e entenda onde alguém precisa de ajuda.'],
  ['desempenho','Vendas por pessoa','Veja o que cada pessoa vendeu e descubra quem precisa de uma mão para chegar à meta.'],
  ['import','Trazer meus produtos','Comece com a lista que você já tem. Confira os produtos da planilha antes de salvar.'],
  ['guide','Ajuda passo a passo','O Lio mostra o campo que você precisa preencher. Você aprende enquanto faz o cadastro.']
]

export const plans = [
  {id:'essencial',name:'Essencial',icon:'Store',first:'49,90',regular:'89,90',
   purpose:'Pra organizar sua loja e deixar o caderno de lado.',
   items:['Caixa e estoque sempre juntos','Clientes e vendas a prazo','Despesas e lucro do mês']},
  {id:'pro',name:'Pro',icon:'Sparkles',first:'79,90',regular:'149,90',
   purpose:'Pra saber por onde começar quando tudo parece urgente.',
   items:['Tudo do Essencial','O Lio usa IA pra analisar sua loja','Ele sugere o que fazer primeiro e explica o motivo']},
  {id:'intelligence',name:'Intelligence',icon:'MessagesSquare',first:'189,90',regular:'299,90',
   purpose:'Pra conversar com o Lio e ter ideias de venda sob medida.',
   items:['Tudo do Pro','Ideias de ofertas com o que você tem em estoque','Convites, textos para WhatsApp e roteiros de vídeo']}
]

export const faq = [
  ['Hoje eu uso um caderno. Por onde começo?', 'Comece pelos produtos que mais vende. O Lio mostra onde colocar o nome, o preço e a quantidade. Depois é só escolher o produto no caixa e registrar a venda. Você pode abrir a ajuda de cada tela quando precisar.'],
  ['Preciso comprar outro computador?', 'A Lojario abre no navegador do celular, do tablet ou do computador. Para a equipe usar os acessos individuais e para conversar com o Lio, você precisa de internet.'],
  ['Já tenho uma planilha. Vou ter que cadastrar tudo de novo?', 'Você pode trazer a lista de produtos ou clientes da planilha e conferir antes de salvar. Para cadastrar mercadorias, também pode usar o arquivo XML da nota do fornecedor.'],
  ['O que cada funcionário pode ver?', 'Você convida cada pessoa por e-mail e escolhe quem pode usar o caixa, consultar clientes, ver as vendas e acessar o estoque. Só o dono da loja pode usar a análise com inteligência artificial ou conversar com o Lio no Intelligence.', 'acessos'],
  ['Preciso contratar a inteligência artificial?', 'Só se quiser. No Essencial, o Lio já avisa o que merece atenção e ensina a usar o sistema. No Pro, ele também analisa a loja e sugere o que resolver primeiro. No Intelligence, você pode conversar com ele sobre a sua situação e pedir ideias e textos.'],
  ['O Lio manda mensagens por mim?', 'Você escolhe se quer usar a sugestão. O Lio ajuda a escrever, mas quem revisa e envia é você. Ele também não altera preços nem publica anúncios sozinho.'],
  ['Quantas vezes posso usar a inteligência artificial?', 'No Pro e no Intelligence, cada loja pode fazer até 6 pedidos por dia, somando as análises e as perguntas ao Lio. Nesta fase, todas as lojas juntas têm um limite de 60 pedidos por dia. Se o limite for atingido, você pode tentar de novo no dia seguinte.', 'limites'],
  ['Quando recebo meu acesso?', 'As assinaturas vão abrir em breve. Quando a contratação estiver disponível, escolha o plano e informe seu e-mail. Depois que o pagamento for confirmado, você recebe um link válido por 48 horas para criar a conta ou entrar com a sua.'],
  ['Como funcionam o desconto e o cancelamento?', 'O desconto vale no primeiro mês da primeira assinatura da loja. Depois, o cartão é cobrado todo mês pelo valor normal do plano. Para cancelar a renovação, abra Configurações e selecione Plano. Você pode continuar usando a Lojario até o fim do período pago.']
]
