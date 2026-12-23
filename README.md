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

A página explica o que muda na rotina de uma loja de bairro. A capa e as seções sobre o Lio, o Intelligence e a Equipe tratam das situações vividas no balcão. As capturas do sistema ficam na seção opcional **Por dentro**. A imagem da equipe é ilustrativa.

**Sua loja em ordem** (1min26s) acompanha as preocupações de quem acabou de fechar a loja. O filme liga a venda à atualização do estoque, à data de pagamento e à passagem de tarefas para o próximo turno. Mostra também como consultar o lucro e como pedir ajuda ao Lio.

**Um motivo para a cliente voltar** (56s) acompanha uma cliente que sai sem provar uma roupa porque o intervalo de almoço está acabando. O Lio sugere um atendimento com hora marcada e ajuda a escrever o convite. A pessoa que atende escolhe as peças, confirma a disponibilidade e envia a mensagem.

Os vídeos começam sem som quando chegam à área visível. A página escolhe o formato na primeira reprodução e preserva a posição ao sair da tela ou da aba. Os controles permitem pausar e ouvir a trilha. Cada vídeo tem uma versão em texto e uma alternativa se o navegador bloquear a reprodução automática.

A galeria abre sob demanda e usa capturas da interface com uma loja fictícia. O visitante escolhe uma área por vez e pode ampliar a imagem. A página não faz consultas à IA, envia mensagens ou inicia cobranças. A área de planos envia apenas o identificador do plano ao domínio do painel.

| Plano | Primeiro mês | Renovação mensal | Link direto |
| --- | ---: | ---: | --- |
| Essencial | R$ 49,90 | R$ 89,90 | [Escolher Essencial](https://painel.lojario.com/checkout?plano=essencial) |
| Pro | R$ 79,90 | R$ 149,90 | [Escolher Pro](https://painel.lojario.com/checkout?plano=pro) |
| Intelligence | R$ 189,90 | R$ 299,90 | [Escolher Intelligence](https://painel.lojario.com/checkout?plano=intelligence) |

O checkout controla a disponibilidade, o valor efetivo, o pagamento e a ativação. O Essencial tem os alertas e tutoriais do Lio. A análise com IA começa no Pro e o chat está no Intelligence, ambos para o titular.

**Antes de abrir as vendas**, validar compra e ativação por e-mail no ambiente do painel. Na liberação, revisar o aviso `.availability` e as menções a janeiro de 2027 em `index.html`, a resposta sobre ativação em `tools/copy.mjs`, os limites de uso e o endereço de contato. A página usa o aviso de poucas vagas sem inventar contador ou prazo.

## Arquivos

- `index.html` contém a estrutura, as chamadas, as seções e os metadados. O build substitui os marcadores de ícones e conteúdo.
- `tools/copy.mjs` concentra planos, telas e perguntas. `tools/build.mjs` inclui esse conteúdo no HTML e copia os arquivos públicos.
- `page.js` controla a galeria, o menu, os vídeos com descrição textual e as ampliações. `lio.js` desenha as expressões, os movimentos e os acessórios do Lio. O site respeita a preferência por movimento reduzido e pausa os desenhos fora da tela.
- `style.css` define a identidade e o layout responsivo. A marca, a fonte e o desenho do Lio aproveitam materiais da Lojario disponíveis no [PR #10](https://github.com/luizantudesigner-lab/LP-Lojario-3/pull/10). As licenças da Plus Jakarta Sans e dos ícones Lucide estão em `assets/`.
- O Netlify serve os vídeos sob demanda a partir de `videos/`. Os filmes têm trilhas instrumentais e todo o conteúdo explicativo está em tela. Os cortes para web usam AVC/AAC a 24 quadros por segundo com início rápido em 1280 × 720 e 720 × 900.
- As 24 telas da galeria usam capturas de computador em `motion/shots/` e de celular em `assets/celular/`. Só as imagens usadas na página vão para a publicação.
- `motion/story.mjs` orienta a montagem e as transcrições. Os arquivos de criação ficam fora da pasta pública.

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
ffmpeg -y -i videos/sua-loja-em-ordem.mp4 -vn -ar 48000 motion/tmp/loja.wav
ffmpeg -y -i videos/um-motivo-para-voltar.mp4 -vn -ar 48000 motion/tmp/lio.wav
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

Ao alterar a duração ou as cenas, revise a trilha, os destaques em `motion/filmes.mjs`, as durações em `motion/story.mjs` e os testes. Depois rode o build e verifique os quatro cortes.
