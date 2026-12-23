// One script drives the edit, the on-page chapters and the accessible transcripts.
// Camera coordinates refer to the 1440 × 980 logical pixels of the demo store.
export const shop = [
 [0,'Visão geral','R$ 32.450|em vendas.','Quanto desse dinheiro virou lucro?','hook','dashboard',[42,92,850,326]],
 [7,'Visão geral','R$ 14.470|no painel.','Faltam as despesas. Veja como a Lojario faz essa conta a partir de cada venda.','window','dashboard',[665,390,345,150],'Lucro estimado'],
 [15,'Frente de caixa','Comece com|uma venda.','Uma cliente quer a camiseta M. Você toca na peça e já vê quantas ainda pode vender.','window','pos>cart',[305,253,227,218],'De 4 para 3'],
 [23,'Pagamento','Quem vendeu?|Como recebeu?','Marque o vendedor, escolha Pix e confirme. A Lojario registra os R$ 100, atualiza o estoque e gera o recibo.','wide','pay',[175,450,1090,430],'Confirmar venda'],
 [31,'Taxas de pagamento','E se ela pagar|no crédito?','Cadastre a taxa da maquininha uma vez. A 2,99%, uma venda de R$ 100 deixa R$ 97,01 antes do custo da peça.','window','taxas',[448,443,778,98]],
 [39,'Estoque','Quando vai|faltar M?','Saíram 36 em 30 dias. Restam só 3. Mantido o ritmo, o Lio estima cerca de 3 dias até acabar.','window','inventory',[92,190,656,128],'Hora de repor'],
 [47,'Intelligence','Vale aceitar|10% de desconto?','Por R$ 1.080 você leva 10 de cada tamanho. Mesmo assim, em 15 dias ainda faltariam 5 M.','window','intelligence>pergunta',[476,99,773,451],'Compra para 15 dias'],
 [55,'Decisão de compra','Pague mais por|peça e gaste menos.','O Lio compara os tamanhos. Você já tem P e G. Pedir só 15 M a R$ 40 libera R$ 480 para outras compras.','window','pergunta',[525,275,695,349]],
 [63,'Clientes','Para quem|vale ligar?','Marina não compra há 68 dias. Abra a ficha. Nas quatro compras anteriores, ela levou justamente o tamanho M.','window','customers>marina',[390,91,661,407],'8 peças em 4 visitas'],
 [71,'Atendimento','Agora a conversa|é outra.','Com a reposição confirmada, use o histórico para escrever uma mensagem pessoal. Revise antes de enviar.','message','marina',[403,290,628,352]],
 [78,'Crediário','E a venda|a prazo?','Selecione a pessoa e o vencimento. A peça sai do estoque, mas o valor fica pendente até a quitação.','wide','crediario',[153,460,1127,458],'Recibo a prazo'],
 [86,'Central do Lio','R$ 350 passaram|do prazo.','A Central traz o atraso para o topo. Confira a venda antes de cobrar. No Pro, peça à IA as prioridades do dia.','window','central',[395,499,644,239],'Conferir vendas'],
 [94,'Histórico de vendas','Confira antes|de dar baixa.','Abra o dia no calendário. Confira o recibo e só marque como pago quando o dinheiro entrar.','window','history',[437,457,527,387],'Venda por venda'],
 [102,'Equipe','E quando você|sai da loja?','Convide cada pessoa pelo e-mail. Libere o caixa para quem vende e o estoque para quem confere a entrega.','window','perfis',[397,158,1010,598],'Acesso individual'],
 [110,'Escala e missões','A cliente volta|às 11h.','Lucas entra às 8h. Atribua a ele uma missão urgente para conferir as 15 peças e repor a arara até as 10h.','wide','escala>missoes',[88,239,796,210],'Urgente'],
 [119,'Jornada de Lucas','Ele sabe por|onde começar.','Ao entrar, Lucas vê o recado e a missão. Também vê suas 31 vendas e quanto falta para a meta individual.','window','jornada',[93,412,741,292]],
 [127,'Chat e turno','A caixa chegou.|E as peças?','O recado ficou na passagem de turno. Lucas confirma a entrega no chat e Joana separa a M.','window','turnos>chat',[830,267,605,554],'Conferência feita'],
 [135,'Clima e desempenho','Por que a meta|ficou para trás?','Três turnos citaram falta de estoque. Compare os relatos com as vendas antes de cobrar mais da equipe.','window','desempenho>clima',[85,265,1220,390],'3 relatos em 5 turnos'],
 [143,'Relatórios','Volte aos|R$ 32.450.','Escolha o período. Das 92 vendas concluídas, desconte o custo das peças e as taxas dos pagamentos.','ledger','reports',[73,298,1259,348]],
 [152,'Desempenho da loja','O que explica|o crescimento?','A receita subiu 68,6%. O valor médio por venda cresceu só 0,8%. Quase todo o avanço veio de mais vendas.','wide','reports',[85,488,1266,116]],
 [160,'Metas','Faltam R$ 530|para a meta.','A loja busca R$ 15 mil de lucro operacional. Cada vendedor acompanha sua própria meta de vendas.','window','goals',[520,328,850,285],'R$ 14.470 de R$ 15 mil'],
 [168,'Fechamento','E o aluguel?|E os salários?','Lance as despesas do ciclo. As contas fixas ficam para o próximo mês. Revise as variáveis antes de fechar.','wide','closing',[80,548,1285,410],'R$ 5.850 em despesas'],
 [176,'Resultado do mês','R$ 8.620|de resultado.','Dos R$ 32.450 vendidos, sobraram 26,6% pelas despesas lançadas. Salve o fechamento em PDF.','profit','closing',[989,177,395,279]],
 [184,'Primeiros passos','Já tem uma|planilha?','Importe produtos e clientes. Confira as colunas e confirme. Para produtos, também vale o XML da nota.','window','settings>import',[407,260,626,459],'Confira a prévia'],
 [192,'Ajuda e tutoriais','Primeiro dia|da equipe?','O Lio ensina o cadastro no próprio formulário. A equipe aprende sem parar você a cada campo.','window','tutorials>guide',[365,123,741,377],'Passo 1 de 13'],
 [200,'Lojario','Abra a loja sabendo|o que fazer.','O que comprar, quem chamar e quanto sobrou. Escolha o plano da sua loja.','outro']
]
export const intel = [
 [0,'Lojario Intelligence','O desconto de 10%|que custa mais.','Uma loja. R$ 1.080 para repor camisetas. Duas propostas do fornecedor.','quote'],
 [7,'A proposta','O que cobre|os próximos 15 dias?','A grade fechada vem com dez de cada tamanho. Uma peça avulsa custa mais, mas você escolhe a quantidade.','offer'],
 [15,'O pedido do dono','Leve a cotação|para o chat.','Informe preços e prazo. Identifique os três tamanhos que a loja cadastrou como produtos separados.','ask','intelligence>pergunta',[521,80,730,248]],
 [23,'O que sai da loja','Qual tamanho|gira mais?','Em 30 dias, a loja vendeu 60 camisetas. Seis de cada dez eram M. A grade traz só uma M a cada três.','mix'],
 [31,'Previsão para 15 dias','O saldo total|parece bom.','Há 30 camisetas na loja. A projeção também é de 30 vendas. Agora separe a conta por tamanho.','predict'],
 [39,'O risco da grade','Ainda faltam|5 camisetas M.','Há 3 M. Somando as 10 da grade, a loja terá 13. A previsão é vender 18. E sobram 25 P.','short'],
 [47,'Pedido avulso','Compre só o|que vai faltar.','P e G já cobrem a previsão. Para completar as 18 M, basta pedir 15. A R$ 40 cada, o pedido sai por R$ 600.','buy'],
 [55,'A diferença','R$ 480 ficam|disponíveis.','O preço por peça subiu, mas o pedido ficou menor. Essa diferença é caixa preservado na compra, antes do frete.','compare'],
 [63,'Nova pergunta','E se a procura|subir 20%?','No mesmo chat, o Lio multiplica a previsão por 1,2 e arredonda as quantidades para cima.','stress','alta'],
 [71,'Segundo cenário','Peça 19 M e 2 G.|Total de R$ 840.','A demanda passa a 22 M e 11 G. Desconte o estoque atual. Ainda restam R$ 240 do orçamento.','extra'],
 [79,'Prazo de entrega','Qual é a condição|para fechar?','No ritmo atual, as 3 M duram cerca de 2 dias e meio. Peça uma entrega antecipada e confirme o frete antes de aceitar.','send','pedido',[455,360,844,379]],
 [88,'Lojario Intelligence','A próxima compra|começa aqui.','Teste os dois cenários abaixo. Você escolhe o pedido e decide o que enviar.','end']
]
export const films = {
 loja:{seconds:208, story:shop, title:'Da venda ao lucro', chapters:[[0,'Lucro'],[15,'Caixa'],[39,'Estoque'],[63,'Clientes'],[78,'Crediário'],[102,'Equipe'],[143,'Relatórios'],[168,'Fechamento'],[184,'Começar']]},
 lio:{seconds:96, story:intel, title:'Qual pedido vale a pena?', chapters:[[0,'Cotação'],[23,'Procura'],[39,'Risco'],[47,'Pedido'],[63,'Alta de 20%'],[79,'Negociação']]}
}
