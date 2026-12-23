# Lojario — landing page

Site público da Lojario, em [lojario.com](https://lojario.com/). O painel fica em outro repositório: [mercadopro_newft](https://github.com/luizantudesigner-lab/mercadopro_newft).

**Mensagem central:** instalar IA na loja física. Os botões levam à lista de espera do lançamento, em janeiro de 2027.

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # confere os tipos
npm run build   # gera dist/
```

React 19, Vite e CSS próprio, sem biblioteca de animação. O Netlify publica `dist/`.

## Para quem é a página

Donos de loja física, muitos com pouca prática em tecnologia. Isso decide o resto:

- Nada se move com a rolagem. A única animação de entrada é a loja acendendo, uma vez.
- Letra de 19 px ou mais no texto corrido, botões altos e um caminho por vez.
- Frases curtas, com as palavras do lojista: "tarefa" em vez de "missão", "quem parou de comprar" em vez de "reativação".
- No celular nenhuma opção fica escondida para o lado. As partes do sistema aparecem em uma grade e há um botão **Próxima**.

## Página, na ordem

| Seção | Arquivo | O que mostra |
| --- | --- | --- |
| Abertura | [Hero.tsx](src/sections/Hero.tsx) | O que é a Lojario e a loja que acende. |
| Telas do sistema | [Screens.tsx](src/sections/Screens.tsx) | Oito telas reais, com imagens próprias para celular. |
| O time inteiro | [Crew.tsx](src/sections/Crew.tsx) | Seis trabalhos que a Lojario faz pela loja. |
| O que a loja perde | [Losses.tsx](src/sections/Losses.tsx) | Três perdas comuns e uma conta com os números do lojista. |
| Intelligence | [Intelligence.tsx](src/sections/Intelligence.tsx) | Quatro apertos da loja. Cada um abre uma campanha completa. |
| Equipe | [Team.tsx](src/sections/Team.tsx) | Um dia de loja, da abertura ao fim do expediente, com tarefas e permissões que respondem ao toque. |
| Vídeo | [Video.tsx](src/sections/Video.tsx) | Vídeo de 1 minuto no Vimeo. |
| Começar | [Start.tsx](src/sections/Start.tsx) | Os três primeiros passos. |
| Preços | [Plans.tsx](src/sections/Plans.tsx) | Os três planos e a lista de tudo o que vem em todos eles. |
| Perguntas, fim e rodapé | [End.tsx](src/sections/End.tsx) | Dúvidas, chamada final e contatos. |

### Onde mudar o conteúdo

- **Preços, ferramentas, planos e perguntas** ficam em [content.ts](src/lib/content.ts). O número de ferramentas é contado a partir da lista. Inclua só o que já funciona e confira a seção **Planos e piloto** do README do painel.
- **Campanhas do Intelligence** ficam em [campaigns.ts](src/lib/campaigns.ts). O total e o faturamento são calculados pelo preço, pelo desconto e pelo menor estoque. Se mudar um preço, atualize também o valor escrito nos textos da mesma campanha.
- **Limites da promessa.** A IA escreve o plano, o roteiro e os textos. Ela não gera artes, não publica, não envia mensagens e não garante vendas.

## Lista de espera

[Waitlist.tsx](src/components/Waitlist.tsx) envia para o Netlify Forms. O [index.html](index.html) guarda uma cópia estática do formulário, que o Netlify usa para detectá-lo. **Os nomes dos campos precisam ser iguais nos dois arquivos.**

Configuração única no Netlify: **Forms → Enable form detection**, novo deploy e, em **lista-espera**, a notificação por e-mail. Os contatos podem ser exportados em CSV.

## Regras visuais

- **Uma ideia forte:** a loja desenhada em [Shop.tsx](src/components/Shop.tsx). O resto da página fica calmo. A luz amarela só existe nela.
- **Vidro só no que flutua** sobre a imagem: menu e avisos.
- **Sem borda em botão ou card.** Linha fina só entre itens de lista.
- **Azul `#1467FF`** para ação e para a seção da Equipe. As partes que pedem leitura têm fundo claro.
- O Lio usa o mesmo desenho do painel, em [lioDraw.ts](src/lib/lioDraw.ts).
- Quem pede menos movimento no sistema vê tudo parado e completo.

## Atualizar as telas do sistema

As imagens ficam em `src/telas/`: `nome.webp` (1800 × 1110) e `nome-m.webp` (780 × 1400, celular). Use somente dados fictícios.
