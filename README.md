# Justi Tratores | Site Institucional Premium

Projeto institucional completo em **Next.js + TypeScript**, com visual premium/cinematográfico, foco comercial e estrutura pronta para produção.

## Visão Geral

Este projeto foi construído para a **Justi Tratores**, concessionária New Holland no Brasil, com foco em:

- autoridade de marca
- geração de leads
- SEO local
- apresentação de produtos, serviços, peças e assistência técnica
- experiência premium em mobile e desktop
- gestão de conteúdo simples para time não técnico

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS (v4)
- Framer Motion
- Sanity CMS (headless + Studio em `/studio`)
- SEO técnico com metadata, sitemap, robots e JSON-LD

## CMS Escolhido (e motivo)

**Opção escolhida: Sanity**.

Motivos:

- painel profissional e amigável para equipe não técnica
- flexível para modelar home, páginas institucionais, produtos, serviços, peças, posts e CTAs
- escalável para crescimento do site sem refatorações estruturais
- experiência editorial superior para manutenção contínua

O projeto também possui **fallback local de conteúdo** (`lib/content/fallback-data.ts`), permitindo rodar mesmo sem credenciais do Sanity.

## Estrutura de Pastas

- `app/` rotas, layouts, APIs, metadata e SEO
- `components/` layout, UI, seções e blocos animados
- `features/` funcionalidades específicas (ex.: formulário)
- `lib/` utilitários, repositório de conteúdo, SEO e integração CMS
- `types/` tipagem central de domínio
- `cms/sanity/` schemas e estrutura do CMS
- `public/` assets estáticos

## Páginas Implementadas

- `/` Home
- `/sobre`
- `/produtos`
- `/produtos/categorias/[slug]`
- `/produtos/[slug]`
- `/servicos`
- `/assistencia-tecnica`
- `/pecas`
- `/blog`
- `/blog/[slug]`
- `/contato`
- `not-found` personalizada
- `/studio` (painel Sanity)

## Conteúdo Dinâmico via CMS

Modelos no Sanity já preparados para:

- hero da home
- seções institucionais
- categorias de produtos
- produtos
- serviços
- categorias de peças
- posts de blog
- contatos (telefone, e-mail, endereço, horário, mapa)
- CTAs
- imagens

Schemas em `cms/sanity/schemas/`.

## Como Rodar Localmente

1. Instale dependências:

```bash
npm install
```

2. Crie seu `.env.local` a partir de `.env.example`:

```bash
cp .env.example .env.local
```

3. Rode em desenvolvimento:

```bash
npm run dev
```

4. Build de produção:

```bash
npm run build
npm run start
```

## Configuração de Variáveis de Ambiente

Arquivo `.env.local`:

- `NEXT_PUBLIC_SITE_URL`: URL canônica do domínio
- `NEXT_PUBLIC_SANITY_PROJECT_ID`: ID do projeto Sanity
- `NEXT_PUBLIC_SANITY_DATASET`: dataset (ex.: `production`)
- `NEXT_PUBLIC_SANITY_API_VERSION`: versão da API Sanity
- `CONTACT_WEBHOOK_URL`: endpoint opcional para receber leads do formulário

## Como Gerenciar Conteúdo

### Opção A: Via Sanity Studio (recomendado)

- Acesse `/studio`
- Edite documentos: `Configurações do Site`, `Home`, `Sobre`, `Contato`, `Categorias`, `Produtos`, `Serviços`, `Categorias de Peça`, `Posts`
- Publique alterações no Studio

### Opção B: Sem Sanity configurado (fallback)

- Edite `lib/content/fallback-data.ts`
- Ideal para início rápido, prototipação e seed de conteúdo

## Formulário e Captação

- Endpoint: `POST /api/contact`
- Validação com `zod`
- Honeypot anti-spam (`website`)
- Rate limit básico em memória
- Envio para webhook configurável (`CONTACT_WEBHOOK_URL`)
- Sem webhook, mantém log server-side (modo seguro de fallback)

## WhatsApp

- botão flutuante global
- CTAs distribuídos em home e páginas internas
- número configurável em:
  - Sanity (`siteSettings.whatsapp` e `contactPage.whatsapp`)
  - fallback local (`lib/content/fallback-data.ts`)

## SEO Implementado

- metadata por página
- `generateMetadata` para páginas dinâmicas
- canonical
- Open Graph
- Twitter Card
- `robots.ts`
- `sitemap.ts` com URLs estáticas e dinâmicas
- JSON-LD (`AutoDealer`, `Product`, `BlogPosting`)
- headings e semântica estruturadas
- base de palavras-chave locais do agro

## Performance e Boas Práticas

- App Router + Server Components por padrão
- Client Components somente onde necessário (animação/interação)
- `next/image` com otimização e lazy-loading
- componentes reutilizáveis
- tipagem forte e separação por domínio
- headers de segurança básicos no `next.config.ts`

## Deploy na Vercel

1. Suba o repositório no GitHub.
2. Importe o projeto na Vercel.
3. Configure variáveis de ambiente da seção acima.
4. Execute deploy de produção.
5. Aponte o domínio em `Settings > Domains`.
6. Atualize `NEXT_PUBLIC_SITE_URL` com o domínio final.

## Como Trocar Dados da Empresa Rapidamente

Você pode alterar por Sanity ou fallback:

- WhatsApp, telefone, e-mail, endereço e horário
- textos da home e páginas institucionais
- produtos e categorias
- serviços
- peças
- posts
- CTAs
- imagens

## Evolução Recomendada

- conectar envio de e-mail transacional (Resend/SMTP)
- ativar analytics e eventos de conversão
- criar fluxo de revisão editorial no Sanity
- adicionar páginas regionais para SEO local expandido
- integrar CRM para leads

---

Projeto pronto para produção com base visual premium, arquitetura escalável e operação editorial simplificada.
