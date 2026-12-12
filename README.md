# Lojario

Landing page em React, TypeScript e Vite. Use Node 24 e npm.

## Desenvolvimento

- `npm ci` instala as versões do lockfile.
- `npm run dev` inicia a aplicação local.
- `npm test` verifica preços, links e cálculos.
- `npm run build` checa os tipos e gera a pasta `dist`.
- `npx playwright install chromium` prepara o navegador. Depois, `npm run test:e2e` compila e testa o site localmente. Para usar uma instalação existente, defina `CHROMIUM_PATH`. A suíte cobre a configuração padrão, sem variáveis de checkout ou medição.

## Contratação

O acesso ao painel é para clientes existentes. Por padrão, o visitante escolhe o plano e abre uma mensagem para o endereço comercial que já constava no site. Ele precisa enviar o e-mail. A landing page não cria contas, não recebe pagamentos e não registra um clique como uma venda.

Cada variável abaixo é opcional. Configure os valores no ambiente de build e gere uma nova versão. As variáveis com prefixo `VITE_` ficam disponíveis no navegador. Nunca inclua segredos.

| Variável | Uso |
| --- | --- |
| `VITE_CHECKOUT_ESSENCIAL` | URL HTTPS do checkout do Essencial, já com o plano e valores corretos |
| `VITE_CHECKOUT_ILIMITADO` | URL HTTPS do checkout do Ilimitado |
| `VITE_ESSENCIAL_IA` | Texto aprovado com a franquia mensal e o que ocorre ao atingir o limite |
| `VITE_GA_ID` | ID de medição do GA4 iniciado por G- |
| `VITE_META_PIXEL_ID` | ID numérico do Meta Pixel |

Sem um checkout HTTPS válido, o respectivo plano mantém a opção por e-mail. Confira o destino de cada plano e o recebimento na caixa comercial antes de iniciar campanhas. Os valores e o contato ficam em `src/lib/store.ts`.

## Demonstrações e medição

As perguntas são exemplos guiados, a venda é simulada e os cálculos são locais. O simulador estima o valor do tempo poupado com 52 semanas divididas por 12 meses e desconta o preço integral do plano.

A medição opcional depende de um identificador válido e da aceitação do visitante. A escolha pode ser alterada em Privacidade. Os eventos personalizados são `view_plans`, `open_demo`, `demo_sale`, `select_plan`, `contact_click` e `checkout_click`. O parâmetro `item` identifica origem, pergunta ou plano. O envio do e-mail e a compra efetiva acontecem fora da página.

O compartilhamento social usa `public/lojario.jpg` (1200 × 630). O domínio canônico está definido em `index.html`.
