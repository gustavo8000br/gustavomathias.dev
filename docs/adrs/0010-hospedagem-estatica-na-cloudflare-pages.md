# ADR-0010: Hospedagem estática na Cloudflare Pages

- **Status:** Proposta
- **Data:** 2026-12-22
- **Decisores:** Gustavo Mathias Rocha (product owner)

## Contexto

O site é hospedado na Vercel no plano Hobby, num time compartilhado com outros
projetos pessoais. Em 2026-12-13 o time passou do limite gratuito de invocações
de função (1.000.000), e a Vercel pausou a conta inteira em 2026-12-14. O
portfólio ficou fora do ar mesmo sendo 100% estático: a página não gasta
invocação, mas o limite é do time, não do projeto. No Hobby a conta só volta
depois de cerca de 30 dias, e upgrade para Pro custa US$ 20/mês.

O DNS de `gustavomathias.dev` já está na Cloudflare (plano Free), e o site gera
só rotas estáticas (`/`, `/_not-found`, `/icon.svg`).

## Decisão

Vamos publicar o site como **export estático** do Next.js na **Cloudflare
Pages**, fora do time da Vercel que divide limite com os outros projetos.

- `next.config.ts` passa a usar `output: "export"`; o build gera `out/`.
- `images.unoptimized: true`, porque a otimização sob demanda do `next/image`
  precisa de servidor. As imagens atuais são locais e pequenas.
- Pages: build `npm run build`, diretório de saída `out`, variável
  `NODE_VERSION=24` (alinhada ao `.nvmrc`).
- Domínios `gustavomathias.dev` e `www.gustavomathias.dev` apontam para o
  projeto da Pages; os outros registros da zona não mudam.

## Consequências

### Positivas

- Site estático na CDN da Cloudflare, sem cobrança por acesso e sem depender
  do limite de uso compartilhado da Vercel.
- O DNS e a hospedagem ficam no mesmo painel.

### Negativas / trade-offs

- Sem `next/image` otimizado, route handlers, Server Actions, ISR ou Draft Mode.
- O plano do [ADR-0007](./0007-sanity-cms-para-conteudo.md) (ISR com
  `/api/revalidate`) não cabe aqui. Quando o Sanity entrar, a revalidação vira
  **rebuild**: o webhook do Sanity chama um *deploy hook* da Pages. Isso deve
  virar uma nota no ADR-0007 quando for implementado.
- Os deploys de preview por PR passam a ser os da Pages, não os da Vercel
  (afeta o fluxo descrito no [ADR-0005](./0005-esquema-de-versionamento.md)).

### Neutras / de acompanhamento

- O projeto na Vercel pode continuar existindo até a troca de DNS ser
  confirmada; depois, tirar os domínios dele para não haver conflito.

## Alternativas consideradas

- **Esperar a Vercel liberar (~30 dias)** — sem custo, mas o site fica fora e
  pode cair de novo se outro projeto do time estourar o limite.
- **Vercel Pro** — resolve, mas custa US$ 20/mês sem necessidade técnica.
- **VPS própria** — já paga, mas exige manter servidor web, TLS e deploy, e a
  máquina também roda e-mail e outros projetos.
