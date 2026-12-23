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

## Página, na ordem

| Seção | Arquivo | O que mostra |
| --- | --- | --- |
| Abertura | [Hero.tsx](src/sections/Hero.tsx) | A loja apagada que acende. O visitante alterna **Sem IA** e **Com IA**. |
| Na loja | [Tour.tsx](src/sections/Tour.tsx) | A rolagem move a câmera por estoque, caixa, cliente e equipe. |
| Vídeo | [Video.tsx](src/sections/Video.tsx) | Vídeo de 1 minuto no Vimeo. |
| Intelligence | [Intelligence.tsx](src/sections/Intelligence.tsx) | Conversa de exemplo com as cinco partes da campanha. |
| Equipe | [Team.tsx](src/sections/Team.tsx) | Celular interativo do funcionário e o painel do dono reagindo. |
| Sistema | [System.tsx](src/sections/System.tsx) | Telas reais do painel, com dados fictícios. |
| Instalar | [Install.tsx](src/sections/Install.tsx) | Os três passos para começar. |
| Planos | [Plans.tsx](src/sections/Plans.tsx) | Preços e tabela comparativa. |
| Dúvidas, fim e rodapé | [End.tsx](src/sections/End.tsx) | Perguntas, chamada final e contatos. |

Preços, planos e perguntas ficam em [content.ts](src/lib/content.ts). Antes de mudar uma promessa, confira a seção **Planos e piloto** do README do painel.

## Lista de espera

[Waitlist.tsx](src/components/Waitlist.tsx) envia para o Netlify Forms. O [index.html](index.html) guarda uma cópia estática do formulário, que o Netlify usa para detectá-lo. **Os nomes dos campos precisam ser iguais nos dois arquivos.**

Configuração única no Netlify: **Forms → Enable form detection**, novo deploy e, em **lista-espera**, a notificação por e-mail. Os contatos podem ser exportados em CSV.

## Regras visuais

- **Uma ideia forte:** a loja desenhada em [Shop.tsx](src/components/Shop.tsx). O resto da página fica calmo. A luz amarela só existe nela.
- **Vidro só no que flutua** sobre a imagem: menu, avisos e cartões da câmera.
- **Sem borda em botão ou card.** Linha fina só entre itens de lista.
- **Azul `#1467FF`** para ação e para a seção da Equipe. A página vai do escuro ao claro, como a loja que acende.
- O Lio usa o mesmo desenho do painel, em [lioDraw.ts](src/lib/lioDraw.ts).
- Quem pede menos movimento no sistema vê tudo parado e completo.

## Atualizar as telas do sistema

As imagens ficam em `src/telas/`: `nome.webp` (1600 × 1000) e `nome-m.webp` (780 × 1440, celular). Use somente dados fictícios.
