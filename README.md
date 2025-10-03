# SplitPay v3

App para divisão de despesas com arquitetura moderna, desenvolvido com Expo Router, TypeScript e sistema de tema automático.

## 🚀 Tecnologias

- **Expo SDK 54** com Expo Router
- **TypeScript** para tipagem estática
- **Zustand** para gerenciamento de estado
- **React Query** para cache e sincronização
- **Sistema de tema** automático (light/dark)
- **ESLint + Prettier** para qualidade de código
- **Husky + lint-staged** para pre-commit hooks

## 📱 Funcionalidades

### ✅ Implementado

- Arquitetura modular com features (friends, groups, profile)
- Sistema de tema que segue o dispositivo (light/dark)
- Providers globais (Theme, QueryClient)
- Qualidade de código configurada
- Estrutura de pastas escalável

### 🚧 Em Desenvolvimento

- Telas de autenticação
- Gerenciamento de grupos
- Divisão de despesas
- Acertos de contas
- Notificações

## 🏗️ Arquitetura

```
app/
├── _layout.tsx              # Layout raiz
├── (auth)/_layout.tsx       # Layout de autenticação
├── (tabs)/_layout.tsx       # Layout principal
└── index.tsx                # Página inicial

src/
├── features/                # Features modulares
│   ├── friends/            # Gerenciamento de amigos
│   ├── groups/             # Grupos de despesas
│   └── profile/            # Perfil do usuário
├── store/                  # Estado global
├── styles/                 # Sistema de design
└── components/             # Componentes reutilizáveis
```

## 🎨 Sistema de Design

- **Tokens de design** com suporte a light/dark mode
- **Cores adaptativas** baseadas no tema do sistema
- **Typography system** consistente
- **Spacing system** baseado em múltiplos de 4

## 🛠️ Scripts Disponíveis

```bash
npm start          # Inicia o servidor de desenvolvimento
npm run android    # Executa no Android
npm run ios        # Executa no iOS
npm run lint       # Executa ESLint
npm run format     # Formata código com Prettier
npm run typecheck  # Verifica tipos TypeScript
```

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/LeoTaschin/SplitPay-v3.git

# Instale as dependências
npm install

# Inicie o projeto
npm start
```

## 🔧 Configuração

### Tema Automático

O app detecta automaticamente o tema do dispositivo e se adapta em tempo real.

### Qualidade de Código

- **Pre-commit hooks** executam automaticamente
- **ESLint** corrige problemas de código
- **Prettier** formata o código
- **TypeScript** verifica tipos

## 📱 Como Usar

1. **Instale o Expo Go** no seu dispositivo
2. **Execute** `npm start`
3. **Escaneie o QR code** com o Expo Go
4. **Mude o tema** do seu dispositivo para testar a adaptação automática

## 🎯 Próximos Passos

- [ ] Implementar telas de autenticação
- [ ] Criar fluxo de grupos
- [ ] Adicionar gerenciamento de despesas
- [ ] Implementar notificações
- [ ] Adicionar testes automatizados

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

**Desenvolvido com ❤️ usando Expo e TypeScript**
