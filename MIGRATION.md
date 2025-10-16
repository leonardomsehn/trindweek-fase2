# IntelliSearch - Next.js

Plataforma de recrutamento inteligente com IA, desenvolvida com Next.js 15, React 19 e TypeScript.

## 🚀 Migração Concluída

Este projeto foi migrado de React (com React Router) para Next.js App Router. Principais mudanças:

### ✅ Estrutura de Páginas
- `/` → Redireciona para `/dashboard`
- `/dashboard` → Página principal de busca
- `/results` → Resultados da busca
- `/profile/[id]` → Perfil do talento (dinâmico)
- `/settings` → Configurações do usuário
- `/auth` → Autenticação (sem sidebar)

### ✅ Componentes Atualizados
- `SearchBar` → Usa `useRouter` do Next.js
- `TalentCard` → Usa `useRouter` do Next.js
- `AppSidebar` → Usa `Link` e `usePathname` do Next.js
- Todos os componentes client-side marcados com `'use client'`

### ✅ Providers Globais
- React Query configurado em `providers.tsx`
- Toasters (Sonner e Radix UI)
- TooltipProvider

## 🛠️ Tecnologias

- **Next.js 15** - Framework React com App Router
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones
- **TanStack Query** - Gerenciamento de estado servidor
- **Sonner** - Notificações toast

## 📦 Instalação

```bash
npm install
```

## 🏃 Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🏗️ Build

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── (app)/                    # Grupo de rotas com layout sidebar
│   │   ├── layout.tsx            # Layout com sidebar
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── results/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   ├── auth/                     # Rota sem sidebar
│   │   └── page.tsx
│   ├── components/               # Componentes reutilizáveis
│   │   ├── ui/                   # Componentes UI base
│   │   ├── AppSidebar.tsx
│   │   ├── SearchBar.tsx
│   │   ├── TalentCard.tsx
│   │   └── SkillBadge.tsx
│   ├── globals.css               # Estilos globais
│   ├── layout.tsx                # Layout raiz
│   ├── page.tsx                  # Página inicial (redirect)
│   └── providers.tsx             # Providers globais
```

## 🎨 Design System

O projeto utiliza um design system customizado com:
- **Cores**: Sistema de cores dark mode com accent em vermelho-rosa
- **Gradientes**: Combinações de azul escuro e rosa
- **Componentes**: Biblioteca completa de componentes UI
- **Tipografia**: Fonte system com fallbacks otimizados

## 🔄 Diferenças do React Router

| React Router | Next.js |
|--------------|---------|
| `useNavigate()` | `useRouter()` (next/navigation) |
| `<NavLink>` | `<Link>` + `usePathname()` |
| `<BrowserRouter>` | Não necessário (built-in) |
| `<Routes>` | Estrutura de pastas em `app/` |
| Client-side routing | Server & Client components |

## 📝 Próximos Passos

- [ ] Integrar API real de busca
- [ ] Implementar autenticação real
- [ ] Adicionar testes (Jest/Vitest + Testing Library)
- [ ] Otimizar imagens com next/image
- [ ] Adicionar meta tags e SEO
- [ ] Implementar middleware para rotas protegidas
- [ ] Deploy na Vercel

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.
