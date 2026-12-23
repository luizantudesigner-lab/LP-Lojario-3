# Lojario · Gestão e IA para lojas físicas

Página pública de [lojario.com](https://lojario.com/). O painel, a autenticação e o checkout ficam em [mercadopro_newft](https://github.com/luizantudesigner-lab/mercadopro_newft).

## Publicação

Use Node.js 20 ou mais recente. O site usa HTML estático, CSS e módulos JavaScript nativos. O build do Netlify executa `npm run build` e publica somente `dist/`. Não é preciso configurar chaves de API, banco ou credenciais neste repositório.

```sh
npm ci
npm run lint
npm test
npm run dev
```

O servidor local abre em http://127.0.0.1:3000. Para ver alterações nos arquivos de origem, rode o comando novamente. Para servir um build pronto com suporte à reprodução parcial de MP4, use `npm run preview`.

## Da primeira visita à assinatura

**Da venda ao lucro (3min28s)** acompanha uma camiseta de R$ 100 no PDV até o fechamento. A loja de demonstração tem 92 vendas concluídas. Dos R$ 32.450 faturados, saem R$ 17.300 em custos, R$ 680 em taxas e R$ 5.850 em despesas. O resultado estimado é R$ 8.620. A meta de R$ 15 mil usa o lucro operacional de R$ 14.470 antes das despesas. Os R$ 350 vencidos ficam separados.

**Intelligence (1min36s)** compara um pacote fixo de R$ 1.080 com a compra avulsa. A loja registrou P, M e G separadamente. O dono informa o preço e o prazo ao chat. A demonstração usa 6, 36 e 18 vendas nos últimos 30 dias e saldos de 18, 3 e 9. O exemplo calcula cada necessidade para 15 dias, arredonda a demanda para cima por tamanho e desconta o estoque. No ritmo atual, o pedido de 15 M custa R$ 600. Com alta de 20%, o pedido de 19 M e 2 G custa R$ 840. A diferença é orçamento preservado antes do frete. O texto para negociar só vai para a área de transferência quando o visitante pede.

**Edição e reprodução.** Os dois vídeos começam sem som ao chegar à tela. O arquivo é solicitado na primeira interseção visível. Ao sair da tela ou da aba o player pausa, guarda a posição e respeita a pausa manual. Os controles nativos permitem ouvir a trilha. Há capítulos, transcrição e um botão de reprodução se o navegador impedir o início automático. A largura ao chegar ao vídeo determina qual corte será baixado. Os nomes novos evitam reaproveitar filmes antigos no cache.

**Equipe** mostra a prova das 11h em seis etapas. Joana deixa o recado, Camila verifica a escala e distribui as missões, Lucas as recebe no próprio perfil e confirma o recebimento no chat. No fim a dona compara o clima com o desempenho. As telas usam a interface do sistema rodando localmente com uma loja fictícia. As respostas do chat foram roteirizadas.

As demonstrações usam dados fictícios locais. Nenhuma ação da página chama a IA, dispara uma mensagem, cadastra uma loja ou inicia uma cobrança. A área de planos envia apenas o identificador do plano ao domínio do painel.

| Plano | Primeiro mês | Renovação mensal | Link direto |
| --- | ---: | ---: | --- |
| Essencial | R$ 49,90 | R$ 89,90 | [Escolher Essencial](https://painel.lojario.com/checkout?plano=essencial) |
| Pro | R$ 79,90 | R$ 149,90 | [Escolher Pro](https://painel.lojario.com/checkout?plano=pro) |
| Intelligence | R$ 189,90 | R$ 299,90 | [Escolher Intelligence](https://painel.lojario.com/checkout?plano=intelligence) |

O checkout controla a disponibilidade, o valor efetivo, o pagamento e a ativação. O Essencial tem os alertas e tutoriais do Lio. A análise com IA começa no Pro e o chat está no Intelligence, ambos para o titular.

**Antes de abrir as vendas**, validar compra e ativação por e-mail no ambiente do painel. Na liberação, revisar o aviso `.availability` e as menções a janeiro de 2027 em `index.html`, a primeira resposta em `tools/copy.mjs`, os limites de uso e o endereço de contato. A página usa o aviso de poucas vagas sem inventar contador ou prazo.

## Arquivos

- `index.html` contém a estrutura, as chamadas, as seções e os metadados. O build substitui os marcadores de ícones e conteúdo.
- `tools/copy.mjs` concentra planos, telas e perguntas. `tools/build.mjs` inclui esse conteúdo no HTML e copia os arquivos públicos.
- `page.js` controla os exemplos, o menu, os vídeos com descrição textual e as ampliações. `lio.js` desenha as expressões, os movimentos e os acessórios do Lio. O site respeita a preferência por movimento reduzido e pausa os desenhos fora da tela.
- `style.css` define a identidade e o layout responsivo. A marca, a fonte e o desenho do Lio aproveitam materiais da Lojario disponíveis no [PR #10](https://github.com/luizantudesigner-lab/LP-Lojario-3/pull/10). As licenças da Plus Jakarta Sans e dos ícones Lucide estão em `assets/`.
- O Netlify serve os vídeos sob demanda a partir de `videos/`. Os filmes têm trilhas instrumentais e todo o conteúdo explicativo está em tela. Os cortes para web usam AVC/AAC a 24 quadros por segundo com início rápido em 1280 × 720 e 720 × 900.
- As 15 áreas da galeria e os exemplos do Equipe usam capturas de computador em `motion/shots/` e de celular em `assets/celular/`. Só as imagens usadas na página vão para a publicação.
- `motion/story.mjs` orienta a montagem, as transcrições e os capítulos. Os arquivos de criação ficam fora da pasta pública.

## Testes

`npm test` gera a publicação e confere âncoras, preços, destinos, versões das telas, arquivos e carregamento dos vídeos. Para repetir a validação visual e funcional com o servidor em execução, use o Playwright em um ambiente de desenvolvimento com os navegadores instalados.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium firefox webkit
node tools/ui.cjs chromium
node tools/ui.cjs firefox
node tools/ui.cjs webkit
```

Os testes verificam as URLs e não avançam para o pagamento. `SITE` seleciona a origem de teste e `BROWSER_PATH` permite usar o executável de um navegador local. Faça as verificações de reprodução com suporte a H.264.

## Recriar os filmes

O renderizador é opcional e fica fora da publicação. Use FFmpeg com libx264, Python com FontTools e Brotli e Node com `@napi-rs/canvas`. Edite as cenas de `motion/filmes.mjs`. A sequência abaixo reaproveita o áudio das versões publicadas. Para preservar a qualidade, prefira os WAV originais quando disponíveis.

```sh
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
python3 motion/fonts.py
ffmpeg -y -i videos/da-venda-ao-lucro.mp4 -vn -ar 48000 motion/tmp/loja.wav
ffmpeg -y -i videos/a-compra-certa.mp4 -vn -ar 48000 motion/tmp/lio.wav
for filme in loja lio
do
  node motion/render.cjs "$filme" sample
  node motion/render.cjs "$filme" phone sample
done
```

Confira os quadros em `motion/tmp/`. Os comandos abaixo geram o master em `motion/tmp/` e substituem os MP4 e as capas da página.

```sh
for filme in loja lio
do
  bash motion/encode.sh "$filme" wide
  bash motion/encode.sh "$filme" phone
done
```

Ao alterar a duração ou as cenas, revise a trilha, os destaques em `motion/filmes.mjs`, as durações em `motion/story.mjs` e na chamada da página, os capítulos e os testes. Depois rode o build e verifique os quatro cortes.
