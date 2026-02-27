# Documentação Técnica - Infra GC

## Arquitetura

### Frontend
- **Framework**: Next.js 15 com App Router (React Server Components).
- **Estilização**: Tailwind CSS v4 + Shadcn/ui.
- **Estado**: React Context (se necessário para menu/modal).
- **Validação**: Zod + React Hook Form (para formulário de contato).
- **Ícones**: Lucide React.

### Backend (Next.js API Routes)
- **API Routes**: Next.js Route Handlers para processar contato (se necessário).
- **Validação**: Zod no servidor.
- **Segurança**: Headers configurados no middleware.
- **Rate Limiting**: Implementação básica se houver API pública.

### Segurança
- CSP Headers configurados.
- CORS restrito (se houver API).
- Input sanitization com Zod.
- Proteção XSS via React e headers.

## Padrões de Código

### Estrutura de Pastas
src/
├── app/              # Rotas e páginas (App Router)
├── components/       # Componentes React
│   ├── ui/           # Shadcn components (Button, Dialog, etc)
│   ├── layout/       # Header, Footer
│   ├── sections/     # Seções da Landing Page (Hero, Services, Contact)
├── lib/              # Utilitários
│   ├── utils.ts      # Shadcn utils
│   ├── mock-data/    # Dados estáticos/mock
├── types/            # Definições TypeScript

### Convenções
- Componentes: PascalCase (e.g., `HeroSection.tsx`)
- Funções utilitárias: camelCase
- Constantes: UPPER_SNAKE_CASE
- Arquivos: kebab-case (e.g., `hero-section.tsx`)

## Mock Data Strategy
- Dados de serviços, clientes e textos serão armazenados em objetos TypeScript em `src/lib/mock-data/` para fácil edição.
- Simulação de envio de formulário com delay.

## Segurança - Headers HTTP
Configurados em `middleware.ts`:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- Strict-Transport-Security (HSTS) em produção
- Content-Security-Policy (CSP) básico
