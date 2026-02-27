# PRD - Infra GC

## Visão Geral
Landing page de página única para a Infra GC, empresa especialista em desenvolver painéis estratégicos para contratos de concessão e Parcerias Público Privadas (PPPs). O objetivo é apresentar os serviços, importância, benefícios para contratantes e meios de contato.

## Objetivos
- Objetivo principal: Apresentar a empresa e seus serviços de forma clara e profissional para atrair novos clientes (governos e empresas privadas).
- Objetivos secundários: 
  - Demonstrar expertise através de hall de clientes.
  - Facilitar o contato com potenciais clientes.
  - Explicar a importância dos painéis estratégicos para gestão de contratos.

## Público-Alvo
- Governos (Estados e Municípios) interessados em gestão eficiente de contratos.
- Empresas privadas que prestam serviços ao poder público (Concessionárias, Verificadores Independentes).

## Funcionalidades Core
- Seção "Sobre Nós": Apresentação da Infra GC e sua missão.
- Seção "Serviços": Detalhamento dos painéis estratégicos e consultoria para PPPs/Concessões.
- Seção "Hall de Clientes/Cases": Apresentação de clientes e projetos realizados.
- Seção "Contato": Formulário de contato e informações (email, telefone, etc).
- Seção "Benefícios": Como os contratantes ganham com os serviços.

## Requisitos Técnicos
- Framework: Next.js 15.x com App Router
- UI: Shadcn/ui + Tailwind CSS
- Linguagem: TypeScript
- Autenticação: Nenhuma (Landing Page pública).
- Dados: Conteúdo estático ou Mock data inicialmente.
- Deploy: A definir (Vercel recomendado).

## Requisitos de Segurança (OWASP Top 10)
1. **Broken Access Control**: N/A (Site público), mas garantir que rotas administrativas não existam ou sejam protegidas se criadas.
2. **Cryptographic Failures**: HTTPS obrigatório.
3. **Injection**: Validação e sanitização de inputs no formulário de contato (Zod).
4. **Insecure Design**: Princípio do menor privilégio.
5. **Security Misconfiguration**: Headers de segurança, CORS configurado.
6. **Vulnerable Components**: Auditoria regular de dependências.
7. **Authentication Failures**: N/A.
8. **Data Integrity Failures**: Validação de serialização, CSRF tokens (se houver form).
9. **Security Logging**: Logs de erros no servidor.
10. **SSRF**: Validação de URLs se houver fetch externo.

## Métricas de Sucesso
- Performance: LCP < 2.5s, FID < 100ms
- Segurança: 0 vulnerabilidades críticas
- UX: Design responsivo e acessível.
