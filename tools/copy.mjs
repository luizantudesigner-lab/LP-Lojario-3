// The last field links the marketing copy to the right desktop and mobile captures.
export const screens = [
  ['resumo','Visão geral','LayoutDashboard','Você abriu a loja. O que pede atenção?', 'Compare as vendas de hoje com o mês, veja quanto cada cliente gasta em média e abra o alerta do Lio que merece sua primeira ligação.','dashboard'],
  ['caixa','Caixa','ScanLine','A última M está na loja?', 'Busque a peça no caixa, confira o saldo e adicione ao carrinho. Escolha o vendedor, identifique a cliente e confirme o Pix. A venda baixa o estoque e gera um recibo que você pode compartilhar.','cart'],
  ['taxas','Taxas','CreditCard','Quanto a maquininha vai depositar?', 'Cadastre o percentual de cada meio de pagamento. Nesta loja, o crédito custa 2,99%. Se a cliente pagar R$ 100, você já vê que vai receber R$ 97,01. O valor cobrado dela continua o mesmo.','taxas'],
  ['estoque','Estoque','Package','O total de peças esconde uma falta.', 'A loja tem 30 camisetas, mas só 3 são M. Cadastre cada tamanho separadamente, defina o mínimo e filtre os produtos críticos para montar a reposição.','inventory'],
  ['clientes','Clientes','Users','A Marina voltaria por qual peça?', 'A ficha mostra quatro compras, os pontos acumulados e uma preferência pelo tamanho M. Antes de mandar uma promoção para todo mundo, avise a Marina quando a peça que ela usa chegar.','marina'],
  ['crediario','Crediário','ReceiptText','A cliente levou hoje e vai pagar no fim do mês.', 'No pagamento, escolha o recibo a prazo, informe quem comprou e a data combinada. A mercadoria sai na hora. A venda continua pendente até você confirmar o recebimento.','crediario'],
  ['vendas','Vendas','CalendarDays','O dinheiro já entrou?', 'Abra o dia no calendário de vendas, confira cliente, itens e vencimento no recibo. Quando receber, dê baixa. Assim uma promessa de pagamento não entra na conta como dinheiro recebido.','history'],
  ['lio','Central do Lio','Sparkles','Qual problema vem primeiro?', 'Abra o Lio no cabeçalho e filtre os avisos por área. Aqui, um recibo de R$ 350 venceu. Confira o histórico antes de cobrar. A análise com IA está disponível para o dono a partir do Pro.','central'],
  ['intelligence','Intelligence','MessagesSquare','Vale aceitar o preço do fornecedor?', 'No plano Intelligence, o dono pode trazer uma cotação ao chat, pedir a conta por tamanho e mudar o cenário. Revise as quantidades e confirme as condições com o fornecedor.','pergunta'],
  ['equipe','Equipe','UsersRound','Quem ficou de conferir a entrega?', 'Atribua uma missão a alguém ou ao time, escolha a prioridade e a data. Veja as pendências e as conclusões. Se algo ficou de fora, quem tem permissão pode reabrir a missão.','missoes'],
  ['metas','Metas','Target','A equipe vendeu bem. E a margem?', 'A meta da loja mede o lucro operacional antes das despesas do mês. Já o vendedor acompanha o valor vendido. Aqui faltam R$ 530 de lucro para a loja e R$ 650 em vendas para Lucas.','goals'],
  ['relatorios','Relatórios','BarChart3','Mais vendas ou compras maiores?', 'Compare o faturamento e o ticket médio com o período anterior. Veja os dias mais fortes, os produtos mais vendidos, custos e taxas. Use esses dados para decidir a escala e o próximo pedido.','reports'],
  ['fechamento','Fechamento','Wallet','Quanto ficou depois de pagar as contas?', 'Defina o ciclo, confira os gastos fixos e lance os variáveis. Dos R$ 14.470 de lucro operacional, saem R$ 5.850 em despesas. Confira o resultado de R$ 8.620 e exporte o fechamento em PDF.','closing'],
  ['importar','Importação','Archive','A lista de produtos já existe?', 'Importe a planilha ou o XML da nota do fornecedor e confira os campos na prévia antes de confirmar. Para trazer clientes, use a planilha de cadastros.','import'],
  ['tutorial','Tutoriais','CircleHelp','Quem ensina o primeiro cadastro?', 'Abra o tutorial e faça o cadastro no próprio sistema. O Lio destaca o campo da vez e guia você por cada etapa. Depois, use a ajuda da tela para tirar uma dúvida sem recomeçar.','guide']
]

// Labels, owners and times are illustrative. A mission has a due date.
// The specific hour is part of the task title written by the manager.
export const shift = [
  ['turnos','17h de ontem','Passagem de turno','Joana fecha o turno e deixa um recado.','“Chegaram as camisetas. A caixa está lacrada no balcão. Uma cliente volta amanhã às 11h para provar a M.”','Ao passar o turno, Joana registra o que ficou pendente. Quem abre a loja encontra a mensagem na própria jornada, junto das tarefas.'],
  ['escala','Antes de abrir','Escala','Camila descobre quem pode receber a entrega.','Lucas entra às 8h. Joana chega às 9h. Se os dois esperarem um pelo outro, a caixa pode ficar fechada até a cliente chegar.','Na escala, a dona consulta os horários, as folgas e as férias. Ela escolhe Lucas para a conferência e Joana para o atendimento.'],
  ['missoes','8h','Missões','Duas pessoas, duas entregas claras.','Camila cria uma missão urgente para Lucas conferir 15 peças e repor a arara até as 10h. Para Joana, pede que separe uma M para a prova das 11h.','Cada um recebe o aviso na Lojario. A equipe enxerga quem assumiu cada tarefa, o que precisa ser feito hoje e o que já foi concluído.'],
  ['jornada','8h05','Minha jornada','Lucas entra e já sabe o que fazer.','Com o próprio login, ele vê o recado de ontem e a missão urgente no topo da jornada. Pode começar sem esperar uma ligação da dona.','Ele também acompanha suas 31 vendas no mês. Faltam R$ 650 para a meta pessoal. O chat de IA e os dados financeiros da dona ficam fora desse perfil.'],
  ['chat','9h48','Chat de estoque','“Entrega conferida. A Joana já pode separar uma M para a prova das 11h.”','Lucas avisa no canal de estoque. Joana pode preparar o provador antes que a cliente chegue, mesmo estando em outra parte da loja.','Ao concluir a missão, Lucas pode anexar uma foto. Camila acompanha as conclusões e pode reabrir a tarefa se a conferência estiver incompleta.'],
  ['clima','Na reunião','Clima da equipe','A meta ficou para trás. Foi falta de esforço?','Três dos últimos cinco turnos apontaram falta de estoque. Antes de cobrar a equipe, Camila confere o que faltou na arara e em quais dias.','Ela compara os relatos com as vendas por pessoa em Desempenho. Agora pode testar uma reposição mais cedo e acompanhar se o problema volta.']
]


export const plans = [
  {id:'essencial',name:'Essencial',icon:'Store',first:'49,90',regular:'89,90',
   purpose:'Para organizar a operação da loja e da equipe.',
   items:['Caixa, recibos e crediário','Estoque com baixa automática','Clientes, pontos e histórico','Relatórios e fechamento mensal','Equipe, metas e permissões','Alertas e tutoriais do Lio']},
  {id:'pro',name:'Pro',icon:'Sparkles',first:'79,90',regular:'149,90',
   purpose:'Para usar IA e decidir onde agir primeiro.',
   items:['Tudo do Essencial','Análise da loja com IA','Até três prioridades por análise','O motivo de cada recomendação','Próximos passos para o dono']},
  {id:'intelligence',name:'Intelligence',icon:'MessagesSquare',first:'189,90',regular:'299,90',
   purpose:'Para conversar com a IA e planejar suas próximas vendas.',
   items:['Tudo do Pro','Chat com o Lio sobre a sua loja','Cenários de compra e reposição','Simulação de preços e descontos','Sugestões para abordar clientes','Textos de WhatsApp e roteiros de vídeo']},
]

export const faq = [
  ['Como começo a usar a Lojario?', 'Assim que a contratação estiver disponível, escolha um plano e informe seu e-mail no checkout. Depois da confirmação do pagamento, você recebe um link de ativação válido por 48 horas. Crie sua conta ou entre com o acesso que já tem.'],
  ['Consigo trazer meus produtos e clientes?', 'Sim. Importe uma planilha de produtos ou clientes. Para os produtos, você também pode usar o XML da nota do fornecedor. Se estiver começando do zero, o Lio ensina o cadastro passo a passo dentro da tela.'],
  ['O que muda entre os alertas do Lio e a IA?', 'Os alertas e tutoriais fazem parte de todos os planos. O Pro acrescenta uma análise com IA que cruza os indicadores e recomenda prioridades. O Intelligence também permite perguntar sobre a loja e receber sugestões de venda, cálculos e textos.'],
  ['O Lio pode mudar os preços ou falar com clientes sozinho?', 'Não. Você revisa as sugestões e decide o que colocar em prática. O Lio não altera os preços, não dispara mensagens e não publica anúncios.'],
  ['Quem da equipe pode ver meus dados?', 'Você convida cada funcionário e define se ele pode usar o caixa, ver o estoque, consultar as vendas e acessar o cadastro de clientes. A análise com IA e o chat do Intelligence ficam com o dono.'],
  ['Preciso comprar outro computador?', 'A Lojario abre no navegador do computador, tablet ou celular. Para usar a IA e trabalhar com os acessos individuais da equipe, mantenha a conexão com a internet.'],
  ['Como funcionam o desconto e o cancelamento?', 'O desconto vale para o primeiro mês da primeira assinatura da loja. Depois, a cobrança mensal no cartão segue o valor indicado no seu plano. Em Configurações → Plano, o titular pode cancelar a renovação e usar o sistema até o fim do período pago.'],
]
