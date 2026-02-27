# Regras para Assistentes de IA

## Contexto do Projeto
Infra GC - Landing page para empresa de painéis estratégicos em PPPs e Concessões.

## Regras Obrigatórias

### 1. Segurança (OWASP Top 10)
- SEMPRE validar inputs com Zod.
- NUNCA expor chaves ou dados sensíveis em logs ou cliente.
- SANITIZAR outputs para prevenir XSS.
- EVITAR bibliotecas vulneráveis.

### 2. Padrões de Código
- USE TypeScript strict mode.
- SIGA convenções de nomenclatura (PascalCase para componentes, kebab-case para arquivos).
- USE Shadcn/ui para componentes de UI.
- USE Tailwind CSS para estilização customizada.
- MANTENHA componentes pequenos e focados.
- USE Server Components por padrão, "use client" apenas quando necessário.

### 3. Performance
- IMPLEMENTE lazy loading para imagens (Next/Image).
- OTIMIZE bundle size.
- EVITE re-renders desnecessários.

### 4. Documentação
- COMENTE lógica complexa.
- MANTENHA README atualizado.

### 5. Git e Versionamento
- Commits atômicos e descritivos.
- Mensagens claras.
