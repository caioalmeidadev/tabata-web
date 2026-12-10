# TabataPro — Tabata & HIIT Web Timer

Cronômetro web responsivo de treino intervalado (Tabata / HIIT), projetado com visual esportivo de alto contraste, motor de tempo de alta precisão sem drift e síntese sonora via Web Audio API.

## ✨ Funcionalidades

- **Início Rápido e Presets Prontos:** Protocolos **Classic Tabata** (20s Work / 10s Rest × 8) e **HIIT** (40s Work / 20s Rest × 10) prontos para iniciar com 1 clique.
- **Criador e Editor de Treinos Personalizados:**
  - Configuração de tempo de preparação inicial (`Prepare`).
  - Múltiplos **Rounds** com número de repetições (`Repeats`) independente.
  - Múltiplos **Intervalos** por round (`Work`, `Rest`, `Prepare`, `Cooldown`) com nomes e durações customizáveis.
  - Configuração de **Ciclos (`Cycles`)** e descanso entre ciclos.
  - Seletor de cores de destaque e cálculo em tempo real da duração total.
- **Execução do Treino (Timer de Alta Precisão):**
  - Mudança dinâmica de cores de fundo em tela cheia de acordo com a etapa:
    - 🟨 **PREPARE** (`#FFFF2E`)
    - 🟩 **WORK** (`#83FF36`)
    - 🟥 **REST** (`#FF3B30`)
  - Exibição da próxima etapa, barra de progresso do intervalo/treino e contadores de `Repeats` e `Cycles` restantes.
  - Controles completos: **Pausar**, **Continuar**, **Avançar etapa**, **Voltar etapa**, **Parar** e **Modo Tela Cheia**.
  - Suporte a **Screen Wake Lock API** (mantém a tela acesa durante o treino).
- **Alertas Sonoros, Personalização & Vibração:**
  - Personalizador completo de sons da academia (**Sino de Boxe**, apitos, buzina, anilha olímpica, sirene e beeps digitais) com escolha independente para início (`Work`), fim/descanso (`Rest` / conclusão), controle de volume e preview ao vivo.
  - Beeps regressivos nos últimos 3 segundos (`3, 2, 1`) gerados via **Web Audio API** (zero latência e funcionamento 100% offline).
  - Feedback háptico via **Vibration API** em dispositivos móveis compatíveis.
- **Cronômetro com Voltas (`/stopwatch`) & Timer Regressivo (`/timer`):**
  - Cronômetro progressivo de alta precisão em centésimos de segundo com registro de voltas/parciais, destaque automático para volta mais rápida e mais lenta e som dedicado por volta.
  - Timer regressivo simples com ajuste rápido de minutos/segundos, presets rápidos (`30s` a `30m`), acréscimos em tempo real (`+15s`, `+30s`, `+1m`) e alarme final.
- **PWA Instalável e 100% Offline:**
  - Manifesto PWA (`public/manifest.json`) com atalhos rápidos para treinos, Cronômetro e Timer Simples, além de banner inteligente de instalação para Android/Desktop e guia para iOS Safari.
  - Service Worker (`public/sw.js`) com cache offline das rotas principais e ativos de áudio.
- **Persistência Local:** Todos os treinos personalizados, preferências de áudio/tela cheia e último treino executado ficam salvos no `LocalStorage`.

---

## 🛠️ Stack Técnica

- **[Next.js 16](https://nextjs.org/)** (App Router + Turbopack)
- **[React 19](https://react.dev/)** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com/)**
- **[Zustand](https://zustand-demo.pmnd.rs/)** (Gerenciamento de estado)
- **[Lucide React](https://lucide.dev/)** (Ícones)
- **Web APIs:** Web Audio API, Vibration API, Fullscreen API, Screen Wake Lock API, LocalStorage

---

## 🚀 Como Executar Localmente

1. **Instale as dependências:**

```bash
pnpm install
```

2. **Inicie o servidor de desenvolvimento:**

```bash
pnpm dev
```

3. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000).

4. **Validação e build de produção:**

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm start
```

---

## 📂 Estrutura do Projeto

```text
src/
├── app/
│   ├── page.tsx                    # Dashboard inicial (Quick Start, Modos Extras, Meus Treinos, Presets)
│   ├── stopwatch/page.tsx          # Cronômetro progressivo com registro de voltas
│   ├── timer/page.tsx              # Timer regressivo direto com presets e ajustes ao vivo
│   └── workout/
│       ├── new/page.tsx            # Criação de novo treino
│       └── [id]/
│           ├── page.tsx            # Edição / personalização de treino
│           └── play/page.tsx       # Tela principal de execução do cronômetro
├── components/
│   ├── layout/                     # AppHeader, PageContainer, BottomActions
│   ├── pwa/                        # InstallPwaBanner, SwRegister
│   ├── settings/                   # SoundSettingsModal
│   ├── timer/                      # TimerDisplay, TimerHeader, TimerControls, TimerNext, TimerStats, TimerProgress
│   ├── workout/                    # WorkoutCard, WorkoutEditor, RoundEditor, IntervalEditor, Inputs
│   └── ui/                         # Button, Card, Input
├── constants/                      # Presets oficiais e tokens do tema esportivo
├── engine/                         # Timer Engine (baseado em Date.now()) e Workout Runner
├── hooks/                          # Hook de instalação PWA (use-pwa-install)
├── lib/                            # Utilitários de formatação de tempo e classes CSS
├── services/                       # Serviços de Web Audio/Vibração e LocalStorage
├── stores/                         # Stores Zustand (timer, workout, settings, stopwatch, countdown)
└── types/                          # Interfaces TypeScript (Workout, TimerState)
```

---

## 📄 Especificação

Para mais detalhes sobre requisitos funcionais, modelo de dados e roadmap futuro (PWA, autenticação e estatísticas), consulte o arquivo [SPEC-tabata-web.md](./SPEC-tabata-web.md).
