# 🔍 IntelliSearch

<div align="center">

**Recrutamento Inteligente com IA**

Uma plataforma moderna de busca de talentos que utiliza linguagem natural para encontrar os profissionais perfeitos para sua equipe.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## ✨ Características

- 🤖 **Busca Inteligente por IA**: Descreva o profissional em linguagem natural
- 🎯 **Match Score**: Algoritmo de correspondência preciso entre requisitos e talentos
- 📊 **Perfis Detalhados**: Visualização completa de experiência, habilidades e conquistas
- ✅ **Verificação de Habilidades**: Sistema de validação de competências
- 🎨 **Design Moderno**: Interface dark mode com gradientes personalizados
- 📱 **Totalmente Responsivo**: Experiência perfeita em desktop e mobile
- ⚡ **Performance Otimizada**: Carregamento rápido com Next.js 15 e Turbopack

## 🚀 Demo

```bash
# Acesse a aplicação em desenvolvimento
http://localhost:3000
```

### Páginas Disponíveis

- **Dashboard** (`/dashboard`) - Busca principal e histórico de pesquisas
- **Resultados** (`/results`) - Lista de talentos encontrados com match score
- **Perfil** (`/profile/[id]`) - Visualização detalhada do profissional
- **Configurações** (`/settings`) - Preferências do usuário
- **Autenticação** (`/auth`) - Login e cadastro

## 🛠️ Tecnologias

### Core
- **[Next.js 15](https://nextjs.org/)** - Framework React com App Router
- **[React 19](https://reactjs.org/)** - Biblioteca UI
- **[TypeScript](https://www.typescriptlang.org/)** - Tipagem estática
- **[Tailwind CSS 3](https://tailwindcss.com/)** - Framework CSS utility-first

### UI Components
- **[Radix UI](https://www.radix-ui.com/)** - Componentes acessíveis e não estilizados
- **[Lucide Icons](https://lucide.dev/)** - Ícones modernos
- **[Sonner](https://sonner.emilkowal.ski/)** - Notificações toast elegantes
- **[CVA](https://cva.style/)** - Variantes de componentes

### Estado e Dados
- **[TanStack Query](https://tanstack.com/query)** - Gerenciamento de estado servidor
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Gerenciamento de temas

## 📦 Instalação

### Pré-requisitos

- Node.js 20+ 
- npm, yarn, pnpm ou bun

### Passos

1. **Clone o repositório**

```bash
git clone https://github.com/leonardomsehn/IntelliSearch.git
cd IntelliSearch
```

2. **Instale as dependências**

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Execute o servidor de desenvolvimento**

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. **Acesse a aplicação**

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏗️ Estrutura do Projeto

```
IntelliSearch/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout raiz com <html> e <body>
│   │   ├── page.tsx                # Página inicial (redireciona)
│   │   ├── globals.css             # Estilos globais + Design System
│   │   ├── providers.tsx           # Providers React (Query, Theme)
│   │   │
│   │   ├── dashboard/              # 🏠 Busca principal
│   │   │   ├── layout.tsx          # Layout com sidebar
│   │   │   └── page.tsx
│   │   │
│   │   ├── results/                # 📋 Resultados da busca
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── profile/                # 👤 Perfil do talento
│   │   │   ├── layout.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── settings/               # ⚙️ Configurações
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── auth/                   # 🔐 Autenticação (sem sidebar)
│   │   │   └── page.tsx
│   │   │
│   │   ├── components/             # Componentes reutilizáveis
│   │   │   ├── AppSidebar.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── TalentCard.tsx
│   │   │   ├── SkillBadge.tsx
│   │   │   └── ui/                 # Componentes base (Radix UI)
│   │   │
│   │   └── hooks/                  # Custom hooks
│   │       ├── use-toast.ts
│   │       └── use-mobile.tsx
│   │
│   └── lib/
│       └── utils.ts                # Funções utilitárias (cn)
│
├── public/                         # Arquivos estáticos
├── tailwind.config.ts              # Configuração Tailwind
├── next.config.ts                  # Configuração Next.js
├── tsconfig.json                   # Configuração TypeScript
└── package.json
```

## 🎨 Design System

O projeto utiliza um design system customizado com:

### Cores
- **Primary**: Rosa vibrante (#F94687)
- **Background**: Azul escuro (#0D1117)
- **Card**: Cinza escuro com gradiente
- **Success**: Verde (#34D399)
- **Destructive**: Vermelho (#EF4444)

### Gradientes
```css
--gradient-combined: linear-gradient(135deg, #2D3748 0%, #0D1117 40%, #0D1117 50%, #7C1436 100%);
--gradient-blue: linear-gradient(135deg, #2D3748 0%, #0D1117 100%);
--gradient-primary: linear-gradient(135deg, #F94687 0%, #C4366C 100%);
```

### Componentes
- 30+ componentes UI base (Buttons, Cards, Inputs, etc.)
- Sistema de temas dark/light
- Animações suaves com `transition-smooth` e `transition-fast`

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento com Turbopack
npm run dev

# Build de produção
npm run build

# Iniciar produção
npm start

# Linting
npm run lint
```

## 🔄 Fluxo de Uso

1. **Buscar Talentos**: Digite uma descrição em linguagem natural no dashboard
2. **Ver Resultados**: Visualize os profissionais com maior match score
3. **Analisar Perfil**: Clique em um card para ver detalhes completos
4. **Avaliar Match**: Veja por que o talento é um bom fit para sua busca
5. **Entrar em Contato**: Acesse LinkedIn, email ou GitHub do profissional

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga estas etapas:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Convenções de Código

- Use TypeScript para type safety
- Siga as convenções do ESLint configurado
- Componentes client-side devem ter `'use client'` no topo
- Use `cn()` do utils para combinar classes Tailwind

## 🗺️ Roadmap

### Fase 1 - MVP ✅
- [x] Estrutura base Next.js
- [x] Design system e componentes UI
- [x] Páginas principais (Dashboard, Results, Profile, Settings, Auth)
- [x] Navegação com sidebar
- [x] Mock data para desenvolvimento

### Fase 2 - Backend Integration
- [ ] Integração com API de busca real
- [ ] Autenticação com NextAuth.js
- [ ] Banco de dados (PostgreSQL + Prisma)
- [ ] Upload de avatares

### Fase 3 - IA e ML
- [ ] Implementar modelo de IA para matching
- [ ] Processamento de linguagem natural (NLP)
- [ ] Sistema de recomendações
- [ ] Análise semântica de perfis

### Fase 4 - Features Avançadas
- [ ] Chat em tempo real
- [ ] Notificações push
- [ ] Sistema de favoritos
- [ ] Exportação de relatórios
- [ ] Dashboard de analytics

### Fase 5 - Deploy e Otimização
- [ ] Deploy na Vercel
- [ ] Otimização de imagens com next/image
- [ ] SEO avançado
- [ ] Testes E2E (Playwright)
- [ ] CI/CD com GitHub Actions

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Leonardo Sehn**

- GitHub: [@leonardomsehn](https://github.com/leonardomsehn)

## 🙏 Agradecimentos

- [Next.js Team](https://nextjs.org/) pelo incrível framework
- [Vercel](https://vercel.com/) por fornecer hospedagem e ferramentas
- [Radix UI](https://www.radix-ui.com/) pelos componentes acessíveis
- [Shadcn/ui](https://ui.shadcn.com/) pela inspiração no design system

---

<div align="center">

**Feito com ❤️ e ☕ por Leonardo Sehn**

⭐ Se este projeto te ajudou, considere dar uma estrela!

</div>
