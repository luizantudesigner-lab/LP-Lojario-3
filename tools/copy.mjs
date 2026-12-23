export const screens = [
  ['resumo','Visão geral','LayoutDashboard','Veja o dia e o mês lado a lado.','Compare períodos, confira o ticket médio e veja os alertas do Lio logo ao entrar.'],
  ['caixa','Caixa','ScanLine','A fila anda e o estoque acompanha.','Escolha os itens, registre a forma de pagamento e finalize. A baixa já aparece no estoque e você pode compartilhar o recibo.'],
  ['estoque','Estoque','Package','Descubra a falta antes do cliente.','Confira os produtos abaixo do mínimo e veja quais estão zerados antes de fazer o próximo pedido.'],
  ['clientes','Clientes','Users','Quem comprava sempre e sumiu?','Consulte a última compra, o histórico e os pontos do cliente. Abra o WhatsApp para continuar a conversa.'],
  ['vendas','Vendas','CalendarDays','Encontre os dias mais fortes.','Veja as vendas no calendário e abra um dia para conferir o que entrou e o que ainda falta receber.'],
  ['equipe','Equipe','MessagesSquare','Quem ficou com a reposição?','Cada missão tem um responsável e um prazo. Veja o que está em aberto e o que a equipe já concluiu.'],
  ['metas','Metas','Target','Acompanhe a meta antes de fechar o mês.','Veja quanto ainda falta para a meta de lucro da loja e acompanhe o resultado de cada vendedor.'],
  ['fechamento','Fechamento','Wallet','Quanto sobrou das vendas?','Desconte o custo dos produtos, as taxas e as despesas cadastradas. Guarde o fechamento do mês em PDF.'],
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
   items:['Tudo do Pro','Chat com o Lio sobre a sua loja','Combinações com o estoque atual','Simulação de preços e descontos','Sugestões para abordar clientes','Textos de WhatsApp e roteiros de vídeo']},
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
