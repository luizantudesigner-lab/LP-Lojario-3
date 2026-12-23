// One spoken-style thought per scene. The line breaks also direct the type animation.
// Start in seconds, illustration, light, copy. Both aspect ratios share the edit.
export const shop = [
 [0,'night','dark','Você fecha a loja.|Mas a cabeça|continua no balcão?'],
 [6,'notes','blue','“Será que eu anotei|aquela venda?”'],
 [11,'pack','ice','Na Lojario, você|registra a venda|uma vez só.'],
 [17,'rack','dark','O estoque se atualiza|na mesma hora.'],
 [22,'low','ice','O Lio, seu assistente,|avisa quando é|hora de repor.'],
 [28,'credit','blue','Vendeu a prazo?|Fica anotado quem|vai pagar e quando.'],
 [34,'book','dark','Quando a cliente volta,|você consulta o que|ela comprou antes.'],
 [41,'reserve','ice','Ela quer que você|guarde uma peça|até amanhã?'],
 [46,'pass','blue','Deixe a tarefa para|quem abre a loja.'],
 [51,'team','photo','Você vê quando|a equipe termina|a tarefa.'],
 [57,'profit','ice','E depois de pagar|as contas, quanto|sobrou?'],
 [62,'purse','dark','Anote os gastos.|A Lojario faz a conta|e mostra o lucro.'],
 [68,'learn','ice','Está começando?|O Lio ensina cada|passo na tela.'],
 [74,'keys','dark','Hoje, leve pra casa|só a chave da loja.'],
 [80,'end','blue','Sua loja em ordem.|Sua cabeça mais leve.']
]
export const intel = [
 [0,'window','dark','Ela adorou a vitrine.|Mas o intervalo do|almoço já vai acabar.'],
 [6,'clock','ice','Ela saiu sem provar.|Como trazer a|cliente de volta?'],
 [12,'chat','blue','No Lojario Intelligence,|conte ao Lio o que|aconteceu.'],
 [18,'curtain','dark','Ele pode sugerir|um provador com|hora marcada.'],
 [24,'outfit','ice','Você conta o estilo dela.|O Lio sugere opções|que a loja tem.'],
 [30,'pen','blue','E ainda ajuda|a escrever o convite.'],
 [35,'letter','ice','“Quer que eu deixe|as peças no seu tamanho|prontas pra você provar|no intervalo de amanhã?”'],
 [43,'meet','photo','Você envia o convite.|Ela ganha tempo.|Você ganha outra|chance de vender.'],
 [50,'end','dark','Uma ideia de venda|pra sua loja.']
]
export const films = {
  loja:{seconds:86,story:shop,title:'Sua loja em ordem',file:'sua-loja-em-ordem'},
  lio:{seconds:56,story:intel,title:'Um motivo para a cliente voltar',file:'um-motivo-para-voltar'}
}
