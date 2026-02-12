# Painel de Pedidos — Logística

Tela de acompanhamento dos pedidos do dia para a equipe de logística. Permite visualizar, filtrar e atualizar o status dos pedidos de forma rápida.

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev

# 3. Acessar no navegador
# http://localhost:5173
```

> **Pré-requisitos:** Node.js 18+ e npm 9+.

---

## Estrutura do projeto

```
src/
├── types/Order.ts           # Interface e tipos do pedido
├── data/orders.json         # Dados mockados (10 pedidos)
├── composables/useOrders.ts # Lógica reativa: filtro, busca, atualização de status
├── components/
│   ├── FilterBar.vue        # Busca por nome + filtro por status
│   ├── OrderTable.vue       # Tabela com cabeçalho e estado vazio
│   └── OrderRow.vue         # Linha individual com badge e botão de ação
└── App.vue                  # Layout principal
```

---

## Decisões técnicas e justificativas

### Vue 3 + Composition API

Escolhi Vue 3 com Composition API (`<script setup>`) por ser o padrão moderno do framework. A Composition API permite organizar a lógica por domínio (filtros, ações) em vez de por opção (data, methods, computed), o que facilita extrair e reutilizar lógica via composables.

### Vite como bundler

Vite oferece HMR instantâneo e setup zero-config para Vue + TypeScript. Em um desafio com foco em velocidade de entrega, isso elimina tempo gasto com configuração de build.

### TailwindCSS para estilização

Optei por Tailwind em vez de CSS manual ou bibliotecas de componentes (Vuetify, PrimeVue) porque:

- Classes utilitárias direto no template eliminam a necessidade de criar e nomear arquivos CSS.
- Resultado visual consistente e profissional sem overhead de design system completo.
- Trade-off aceito: templates ficam mais "carregados" de classes, mas em uma aplicação pequena como esta o ganho de produtividade compensa.

### Dados mockados em JSON separado

Coloquei os dados em `src/data/orders.json` ao invés de inline no componente. Motivo: quando o back-end estiver pronto, basta substituir a importação do JSON por uma chamada HTTP (ex: `fetch` ou `axios`) no composable, sem precisar alterar nenhum componente.

### State local (`ref`/`computed`) em vez de Pinia

A aplicação tem um único domínio (pedidos) e uma única tela. Introduzir Pinia ou Vuex aqui seria over-engineering. O composable `useOrders` centraliza toda a lógica reativa e pode ser migrado facilmente para uma store se a aplicação crescer.

### Sem Vue Router

Não há necessidade de rotas — a aplicação é uma tela única. Adicionar roteamento só aumentaria complexidade sem benefício.

### Sem testes unitários

Decisão consciente para priorizar entrega. Em um cenário de produção, adicionaria testes com **Vitest** + **Vue Testing Library** cobrindo:

- Filtragem por nome e status
- Transição de status (`markAsSent`)
- Renderização condicional do botão "Enviar"

### `order.id` como key no `v-for`

Usei o `id` do pedido como `:key` em vez de `index`. Mesmo sendo uma lista pequena, o `id` é estável e único, evitando bugs de re-render caso a lista seja reordenada ou filtrada.

### Transição de status unidirecional

Apenas `Pendente → Enviado` é permitida via interface. Não implementei reversão (Enviado → Pendente) nem cancelamento por botão, pois o requisito especifica apenas a ação rápida de envio.

---

## Funcionalidades

- **Listagem** — Tabela com ID, Cliente, Valor Total (R$), Status e Ação.
- **Filtro combinado** — Busca por nome do cliente (parcial, case-insensitive) + filtro por status via botões. Ambos atuam simultaneamente (AND lógico).
- **Ação rápida** — Botão "Enviar" muda o status de Pendente para Enviado instantaneamente, sem reload ou loading.
- **Estado vazio** — Mensagem clara quando nenhum pedido corresponde ao filtro.
- **Badges coloridos** — Amarelo (Pendente), Verde (Enviado), Vermelho (Cancelado).

---

## Possíveis evoluções

- Integração com API REST real (substituir JSON por `fetch`/`axios`).
- Pinia para state management se surgirem mais domínios.
- Testes unitários com Vitest + Vue Testing Library.
- Paginação para listas grandes.
- Dark mode via Tailwind (`dark:` variants).
