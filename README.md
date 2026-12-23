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

A abertura leva aos planos ou ao filme de 33 segundos. A Central do Lio mostra como priorizar reposição, recuperar clientes, conferir o lucro e acompanhar a meta. O exemplo de Intelligence permite variar a quantidade de bonés vendidos junto com uma camiseta. A conta mostra faturamento adicional antes dos custos. A seção Equipe simula uma passagem de turno com uma missão até a conclusão.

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
- `style.css` define a identidade e o layout responsivo. A marca, as imagens de demonstração em duas larguras, a fonte e o desenho do Lio aproveitam materiais da Lojario disponíveis no [PR #10](https://github.com/luizantudesigner-lab/LP-Lojario-3/pull/10). As licenças da Plus Jakarta Sans e dos ícones Lucide estão em `assets/`.
- O Netlify serve os vídeos sob demanda a partir de `videos/`. Os filmes têm trilhas instrumentais e todo o conteúdo explicativo está em tela. As versões para a web usam AVC/AAC, 1280 × 720, 30 quadros por segundo e início rápido.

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
for filme in loja lio
do
  ffmpeg -n -i "videos/$filme.mp4" -vn "motion/tmp/$filme.wav"
  node motion/render.cjs "$filme" sample
  node motion/render.cjs "$filme"
  ffmpeg -n -i "motion/tmp/$filme.mp4" -vf scale=1280:720:flags=lanczos -pix_fmt yuv420p -c:v libx264 -crf 21 -movflags +faststart -c:a aac -b:a 112k "motion/tmp/$filme-web.mp4"
done
```

Revise a versão Full HD e a cópia compacta em `motion/tmp/` antes de substituir os dois MP4 em `videos/`. Se mudar a história ou a duração, atualize as capas, os textos de `page.js` e as durações em `index.html` e `tools/ui.cjs`.
