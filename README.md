# 🍏 Google Antigravity — Theme Studio & Font Center

<div align="center">

![Antigravity Theme Studio](https://img.shields.io/badge/Google-Antigravity_2.0-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Themes](https://img.shields.io/badge/45-Elite_Themes-10B981?style=for-the-badge)
![Fonts](https://img.shields.io/badge/13-Dev_Fonts_w%2F_Ligatures-8B5CF6?style=for-the-badge)
![Scheduler](https://img.shields.io/badge/Agent_Scheduler-agentapi_Native-blueviolet?style=for-the-badge)
![WebGL](https://img.shields.io/badge/WebGL_Engine-OGL.js_Shaders-00F0FF?style=for-the-badge)
![UI](https://img.shields.io/badge/Apple_Liquid_Glass-VisionOS_Design-0071E3?style=for-the-badge)
![Speed](https://img.shields.io/badge/Sub--150ms-Realtime_CDP-EC4899?style=for-the-badge)
![API](https://img.shields.io/badge/REST_API-Port_48123-F59E0B?style=for-the-badge)

**A central definitiva de customização visual, orquestração de agentes e fila de tarefas para o Google Antigravity.**  
Alterne instantaneamente entre **45 temas de elite** e **13 fontes de código com ligaduras nativas**, desfrute de **Backgrounds WebGL de alta fidelidade**, e gerencie uma **Fila de Mensagens & Agendador Autônomo com `agentapi` nativo**, anexos universais de contexto (`@file`, `@folder`, `@skill`, `@graphify`), projetos e servidores MCP.

[🚀 Início Rápido](#-início-rápido) • [⚡ Agendador & Fila](#-agendador--fila-de-mensagens-autônoma) • [🤖 Comandos do Agente](#-comandos-do-agente-theme-changer) • [🎨 Catálogo de Temas](#-catálogo-de-45-temas-de-elite) • [🔤 Catálogo de Fontes](#-catálogo-de-13-fontes-com-ligaduras) • [🏛️ Arquitetura](#️-arquitetura-técnica) • [📚 Guias & Documentação](#-guias--documentação-técnica) • [📦 Instalação](#-instalação-automatizada)

</div>

---

## 📚 Guias & Documentação Técnica

Para um mergulho profundo em cada faceta da solução, consulte nossos manuais dedicados:

- 🤖 **[Guia do Agente Autônomo (AGENT_GUIDE.md)](docs/AGENT_GUIDE.md)**: Documentação completa do agente `@theme-changer`, gramática de comandos, políticas de execução, manifesto YAML e integração com o Antigravity 2.0.
- 🎯 **[Restauração do Seletor de Agentes & Remoção do Turbo (AGENT_SELECTOR_RESTORATION.md)](docs/AGENT_SELECTOR_RESTORATION.md)**: Engenharia reversa completa da UI do Antigravity, diagnóstico da tela preta, remoção permanente do seletor Turbo e posicionamento do Seletor de Agentes nativo dentro da barra de chat.
- 🏛️ **[Arquitetura do Sistema (ARCHITECTURE.md)](docs/ARCHITECTURE.md)**: Detalhamento do motor Tri-Sync, protocolo CDP WebSocket, subsistema de Scheduler com `agentapi`, motor WebGL com OGL.js e doutrina de design Apple Liquid Glass.
- 📡 **[Referência da API REST (API_REFERENCE.md)](docs/API_REFERENCE.md)**: Especificação completa de todas as rotas HTTP locais da porta 48123 (Temas, Fontes, Scheduler, Projetos, Agentes e MCPs) com exemplos em cURL e JS.
- 💻 **[Catálogo de Utilitários Shell macOS (SHELL_UTILITIES.md)](docs/SHELL_UTILITIES.md)**: Guia completo dos 10 utilitários de terminal e screensavers estéticos para macOS, 70+ presets e exemplos de comandos pesquisados na comunidade, atalhos em tempo real e setups multi-painel para iTerm2 e Tmux.

---

## ✨ Destaques & Diferenciais

- **⚡ Agendador & Fila Autônoma (`agentapi` Nativo)**:
  - Disparo de mensagens e tarefas programadas diretamente no núcleo de IA do Antigravity.
  - Seleção flexível de alvo: conversa ativa existente ou criação de novo chat com modelos de raciocínio (`inherit`, `flash_lite`, `flash`, `pro`).
  - Gatilhos inteligentes: `Ao liberar o agente (Idle)`, temporizador regressivo (`Delay`), horário específico e tarefas periódicas (`Cron`).
  - Anexos universais de contexto: injeção atômica de `@file`, `@folder`, `@skill`, mapas de arquitetura `@graphify`, `@artifact` e `@conversation`.
  - Upload direto de anexos do macOS com drag-and-drop.
  - Gerenciamento de Projetos Nativos em `~/.gemini/config/projects/` com detecção de mapas Graphify por projeto.
- **💎 Engine de Backgrounds Procedurais WebGL (OGL.js)**:
  - Shaders animados interativos de alta fidelidade visual integrados ao Theme Studio.
  - DPR Clamping inteligente (`1.15x`) reduzindo em >60% o custo de renderização em telas Retina.
  - Descarte total de VRAM (`WEBGL_lose_context`) e pausa de renderização em segundo plano via Page Visibility API.
- **🤖 Hub de Agentes e Servidores MCP**:
  - Leitura, criação e edição de personas de agentes (`~/.gemini/config/agents/*.md`).
  - Ativação, desativação e configuração de servidores MCP em tempo real.
- **⚡ 45 Temas de Elite em 3 Categorias**:
  - **Full Monocromáticos (9)**: Alto contraste, saturação vibrante e estética Cyberpunk/CRT (inclui Hyper Plasma Orange, Quantum Neon Violet e Biohazard Acid Lime).
  - **Dark Velvet Tinted (15)**: Bases escuras aveludadas (`#041114` a `#181311`) com filtros de cor refinados (Deep Abyssal Teal, Obsidian Champagne Gold, Velvet Neon Orchid, Deep Cobalt Electric, Matcha Obsidian, Basalt Copper, Ultraviolet, Tokyo Coral, Cappuccino, etc.).
  - **Light Luminary (21)**: Bases claras luminosas e saturadas com calibração perceptual uniforme e cores secundárias intensificadas (inclui Electric Cyan, Neon Fuchsia, Cyber Citrus Lime, Solar Gold, Neon Mint, Hyper Orchid, Hyper Cobalt, Pistachio Gelato, Tuscan Terracotta, Alpine Azure, etc.).
- **🔤 13 Fontes de Programação com Ligaduras Nativas**:
  - JetBrains Mono, Fira Code, Cascadia Code, Victor Mono (itálico cursivo), Source Code Pro, Hack, Inconsolata, Geist Mono, IBM Plex Mono, Space Mono, Ubuntu Mono, DM Mono e SF Pro Apple.
  - Suporte a dois modos: **Total** (aplica na interface completa, chat e prompts) e **Código & Terminal** (mantém a interface sans-serif).
- **🍏 Interface Web Apple Liquid Glass**:
  - Design ultra minimalista inspirado no visionOS e macOS Tahoe.
  - Superfícies translúcidas com `backdrop-filter: blur(36px)`, bordas com realce especular de refração e orbes fluidos em background.
- **⚡ Injeção Sub-150ms em Tempo Real**:
  - Sem necessidade de recarregar a janela do Antigravity.
  - Conexão direta via Chrome DevTools Protocol (CDP) com sincronização bidirecional em `config.json` e `antigravity_state.pbtxt`.
- **🌐 Servidor Dual-Stack & Persistente (macOS LaunchAgent)**:
  - Suporte simultâneo a IPv6 (`::1`) e IPv4 (`127.0.0.1`) com cabeçalhos PNA para navegadores Brave e Chrome.
  - Inicialização contínua em segundo plano via comando `service install`.
- **🚀 Ativação em 1 Comando (`init`)**:
  - Inicializa o servidor interno multithread e abre a página no navegador com apenas uma instrução.

---

## 🚀 Início Rápido

### 1. Inicialização Integrada em 1 Clique
Para iniciar o servidor local e abrir a interface web instantaneamente:

```bash
python3 scripts/theme_changer.py init
```

Ou diretamente no chat do Antigravity com o agente:
```text
@theme-changer init
```

O servidor será ativado na porta `48123` e o painel será aberto automaticamente no seu navegador:
👉 **[http://localhost:48123/theme_changer_app.html](http://localhost:48123/theme_changer_app.html)**

---

## ⚡ Agendador & Fila de Mensagens Autônoma

O Theme Studio agora conta com um poderoso centro de controle e agendamento de mensagens para o Google Antigravity, integrando-se diretamente ao CLI `agentapi` nativo e executando despachos automatizados mesmo sem intervenção manual contínua:

### 🎯 1. Modos de Destino Flexíveis
- **Conversa Ativa (`existing_chat`)**: Envia instruções de continuidade diretamente para o chat atual ou qualquer outra sessão do histórico.
- **Novo Chat Dedicado (`new_chat`)**: Abre uma nova thread limpa no Antigravity com título customizado e seleção de modelo de raciocínio:
  - `inherit`: Herda o modelo configurado no momento.
  - `flash_lite`: Modelo ultraleve para triagens e verificações rápidas.
  - `flash`: Modelo ágil ideal para buscas e inspeções de código.
  - `pro`: Modelo avançado para raciocínio profundo e refatorações complexas.

### ⏱️ 2. Gatilhos de Execução Inteligentes
- **Ao liberar o agente (`on_idle`)**: A mensagem permanece em espera na fila e é disparada automaticamente no instante exato em que o agente conclui suas tarefas correntes.
- **Temporizador Regressivo (`delayed`)**: Disparo após contagem regressiva definida pelo usuário (segundos ou minutos).
- **Data e Hora Fixa (`exact_time`)**: Programação precisa para início de tarefas noturnas ou agendadas.
- **Recorrência Periódica (`cron`)**: Disparos contínuos em intervalos configuráveis com cálculo automático do próximo ciclo.

### 📎 3. Anexos Universais de Contexto
Permite associar insumos fundamentais à mensagem que são injetados sob a tag estruturada `<CONTEXT_ATTACHMENTS>`:
- `@file`: Vincula arquivos específicos do sistema ou projeto.
- `@folder`: Fornece caminhos de diretórios e escopos de trabalho.
- `@skill`: Direciona o agente para executar procedimentos de uma skill instalada.
- `@graphify`: Anexa o mapa estrutural e grafo de dependências do projeto para navegação econômica de tokens.
- `@artifact`: Conecta relatórios e arquivos gerados em sessões anteriores.
- `@conversation`: Referencia transcrições de conversas passadas.
- **Upload Direto macOS**: Interface drag-and-drop para envio imediato de arquivos do Mac para anexo automático.

---

## 💎 Engine de Backgrounds Procedurais WebGL (OGL.js)

O painel visual do Theme Studio foi equipado com um motor gráfico acelerado por hardware:
- **Shaders Otimizados**: Efeitos dinâmicos fluidos renderizados via WebGL com a biblioteca OGL.js.
- **DPR Clamping (1.15x)**: Garante máxima fidelidade visual enquanto poupa mais de 60% do consumo de fragment shaders em telas Retina de alta densidade.
- **Gerenciamento Ativo de Memória**: Liberação imediata de VRAM via `WEBGL_lose_context` e suspensão completa de animações quando a aba fica em background (Page Visibility API).

---

## 🤖 Comandos do Agente Theme Changer

Você pode invocar o agente autônomo `@theme-changer` no chat do Antigravity para executar comandos rápidos:

| Comando | Descrição | Exemplo |
| :--- | :--- | :--- |
| `@theme-changer init` | Inicia o servidor interno e abre o painel web | `@theme-changer init` |
| `@theme-changer status` | Exibe tema ativo, fonte ativa, modo e status do servidor | `@theme-changer status` |
| `@theme-changer list` | Lista todos os 45 temas e 13 fontes disponíveis | `@theme-changer list` |
| `@theme-changer service status` | Consulta o status do LaunchAgent persistente | `@theme-changer service status` |
| `@theme-changer theme -[FLAG]` | Altera o tema instantaneamente em tempo real | `@theme-changer theme -matcha` |
| `@theme-changer font -[FLAG]` | Altera a tipografia globalmente com ligaduras | `@theme-changer font -victor` |
| `@theme-changer font -[FLAG] -code-only` | Aplica a fonte apenas no editor e terminais | `@theme-changer font -fira -code-only` |
| `@theme-changer queue` | Consulta a fila de mensagens e histórico do Scheduler | `@theme-changer queue` |
| `@theme-changer schedule [MENSAGEM]` | Agenda mensagem/tarefa para execução em idle ou delay | `@theme-changer schedule "Rodar testes"` |
| `@theme-changer mcps` | Exibe o catálogo e status de servidores MCP configurados | `@theme-changer mcps` |

---

## 📦 Instalação Automatizada

Para instalar a skill e o agente em qualquer máquina com Google Antigravity:

```bash
git clone https://github.com/MateusCelestinoProX/antigravity-theme-changer.git
cd antigravity-theme-changer
chmod +x install.sh
./install.sh
```

O instalador universal configura:
- Scripts em `~/.gemini/config/skills/theme-changer/scripts/`
- Skill em `~/.gemini/config/skills/theme-changer/SKILL.md`
- Agente autônomo em `~/.gemini/config/agents/theme-changer.md`

---

## 🎨 Catálogo de 45 Temas de Elite

### ⚡ 1. Temas Full Monocromáticos (9 Opções)
| Flag | Nome | Background | Primary | Destaque |
| :--- | :--- | :--- | :--- | :--- |
| `-green` | **Matrix Phosphor Green** | `#050B05` | `#00FF41` | Terminal hacker clássico CRT |
| `-red` | **Glowing Cyberpunk Red** | `#0A0002` | `#FF003C` | Laser neon vermelho puro |
| `-cyan` | **Full Tron Electric Cyan** | `#020B0E` | `#00F0FF` | Neon azul elétrico de alta energia |
| `-yellow` | **Full Acid Cyber Yellow** | `#0D0C02` | `#FFE600` | Amarelo ácido vibrante cyberpunk |
| `-magenta` | **Full Synthwave Magenta** | `#0F020B` | `#FF007F` | Laser sintetizador anos 80 |
| `-monochrome`| **Full OLED Pure Mono** | `#000000` | `#FFFFFF` | Preto absoluto OLED com branco glacial |
| `-orange` | **Full Hyper Plasma Orange** | `#0E0500` | `#FF5E00` | Laranja plasma vulcânico de alto impacto |
| `-violet` | **Full Quantum Neon Violet** | `#080210` | `#B026FF` | Violeta quântico fluorescente puro |
| `-lime` | **Full Biohazard Acid Lime** | `#060B00` | `#B4FF00` | Verde-limão radioativo estilo biohazard |

### 🌙 2. Temas Dark Velvet Tinted (15 Opções)
| Flag | Nome | Background | Primary | Destaque |
| :--- | :--- | :--- | :--- | :--- |
| `-cappuccino` | **Dark Cappuccino** | `#181311` | `#D4A373` | Café expresso torrado e caramelo latte |
| `-wine` | **Dark Avermelhado Velvet** | `#120608` | `#E63946` | Vinho tinto carmim aveludado |
| `-midnight` | **Midnight Sapphire Blue** | `#090D16` | `#38BDF8` | Azul safira marinho estelar |
| `-dracula` | **Cyber Amethyst Twilight** | `#120D1C` | `#BD93F9` | Violeta profundo e ametista neon |
| `-amber` | **Amber Warm Dusk** | `#14110A` | `#F59E0B` | Âmbar crepuscular dourado |
| `-dark-emerald`| **Forest Emerald Night** | `#06120B` | `#10B981` | Verde floresta profunda e esmeralda |
| `-nordic` | **Nordic Arctic Slate** | `#0B1117` | `#38BDF8` | Ardósia polar e ciano glacial |
| `-tokyo` | **Tokyo Sunset Coral** | `#130D14` | `#FB7185` | Crepúsculo metropolitano e coral |
| `-matcha` / `-dark-matcha` | **Dark Matcha Obsidian** | `#0C100B` | `#84CC16` | Chá-verde matcha e obsidiana |
| `-copper` / `-dark-copper` | **Dark Basalt Copper** | `#120E0A` | `#FB923C` | Basalto vulcânico e cobre metálico |
| `-ultraviolet` / `-dark-ultraviolet` | **Dark Cosmic Ultraviolet**| `#080616` | `#818CF8` | Espaço cósmico e luz ultravioleta |
| `-deep-teal` / `-dark-teal` | **Deep Abyssal Teal** | `#041114` | `#00E5CC` | Oceano abissal e turquesa bioluminescente |
| `-royal-gold` / `-dark-gold` | **Obsidian Champagne Gold** | `#0D0C10` | `#FFD166` | Ébano neutro e ouro champagne luminoso |
| `-velvet-orchid` / `-dark-magenta` | **Velvet Neon Orchid** | `#140916` | `#F43F9E` | Ameixa aveludada e orquídea neon |
| `-cobalt` / `-dark-cobalt` | **Deep Cobalt Electric** | `#060A18` | `#4D8BFF` | Azul-noite profundo e cobalto elétrico |

### ☀️ 3. Temas Light Luminary Ultra-Saturados (21 Opções)
| Flag | Nome | Background | Primary | Destaque |
| :--- | :--- | :--- | :--- | :--- |
| `-white` | **Pure Clean White** | `#FFFFFF` | `#0F172A` | Branco minimalista puro e nítido |
| `-emerald` / `-light-emerald` | **Light Emerald** | `#DAFFEB` | `#00D678` | Menta cristalina e esmeralda neon |
| `-sapphire` / `-light-sapphire` | **Light Sapphire** | `#DFF1FF` | `#009EFF` | Base radiante e azul safira elétrico |
| `-ruby` / `-light-ruby` | **Light Ruby** | `#FFE4E8` | `#FF1748` | Energizante com rubi laser vibrante |
| `-lavender` / `-light-lavender` | **Light Lavender** | `#F1E5FF` | `#994DFF` | Lavanda luminosa e ametista elétrico |
| `-sunburst` / `-light-amber` | **Light Amber Sunburst** | `#FFF3D8` | `#FF9D00` | Luz solar âmbar brilhante |
| `-latte` / `-light-latte` | **Light Coffee Latte** | `#FDEDDE` | `#F06414` | Creme luminoso e caramelo expresso |
| `-rose` / `-light-rose` | **Light Rosé Wine** | `#FFE4EF` | `#FF1F75` | Rosé berry brilhante saturado |
| `-teal` / `-light-teal` | **Light Ocean Teal** | `#D9FFFA` | `#00CFBD` | Azul turquesa oceânico saturado |
| `-coral` / `-light-coral` | **Light Coral Peach** | `#FFE9E0` | `#FF5924` | Coral fluorescente ensolarado |
| `-indigo` / `-light-indigo` | **Light Electric Indigo** | `#E5E7FF` | `#5959FF` | Índigo elétrico ultra saturado |
| `-pistachio` / `-light-pistachio` | **Light Pistachio Gelato** | `#EFFFD9` | `#7DE600` | Base cítrica e pistache saturado |
| `-terracotta` / `-light-terracotta` | **Light Tuscan Terracotta** | `#FEE9DF` | `#FF571A` | Toscana brilhante e terracota solar |
| `-azure` / `-light-azure` | **Light Alpine Sky Azure** | `#DDF4FF` | `#00B5FF` | Gelo alpino e azul cerúleo neon |
| `-light-cyan` | **Light Electric Cyan** | `#D9FCFF` | `#00DDF9` | Ciano elétrico cristalino puro |
| `-fuchsia` / `-light-magenta` | **Light Neon Fuchsia** | `#FFE3F7` | `#FF00A2` | Magenta fúcsia 100% saturado |
| `-citrus` / `-light-lime` | **Light Cyber Citrus Lime** | `#E8FFD9` | `#6EEF00` | Verde-limão cítrico de brilho máximo |
| `-solar-gold` / `-light-gold` | **Light Solar Gold** | `#FFF7D6` | `#FFC800` | Ouro solar radiante e luminoso |
| `-mint` / `-light-mint` | **Light Neon Mint** | `#D9FFF1` | `#00EB9F` | Menta fluorescente refrescante |
| `-orchid` / `-light-violet` | **Light Hyper Orchid** | `#F8E4FF` | `#C733FF` | Roxo orquídea elétrico luminoso |
| `-hyper-cobalt` / `-light-cobalt` | **Light Hyper Cobalt** | `#E3ECFF` | `#2970FF` | Azul cobalto puro de máxima nitidez |

---

## 🔤 Catálogo de 13 Fontes com Ligaduras

| Flag | Fonte | Autor / Fundição | Ligaduras | Badge |
| :--- | :--- | :--- | :---: | :--- |
| `-jetbrains` | **JetBrains Mono** | JetBrains | Sim | `LIGADURAS PRO` |
| `-fira` | **Fira Code** | Nikita Prokopov | Sim | `CLÁSSICA` |
| `-cascadia` | **Cascadia Code** | Microsoft | Sim | `MODERNA` |
| `-victor` | **Victor Mono** | Ruben L. Blom | Sim (Cursiva) | `CURSIVA & LIGS` |
| `-source` | **Source Code Pro** | Adobe | Não | `ALTA CLAREZA` |
| `-inconsolata`| **Inconsolata** | Raph Levien | Não | `CONDENSADA` |
| `-hack` | **Hack Font** | Source Foundry | Não | `DEV WORKHORSE` |
| `-ubuntu` | **Ubuntu Mono** | Canonical | Não | `LINUX VIBE` |
| `-space` | **Space Mono** | Colophon / Google | Não | `CYBERPUNK` |
| `-geist` | **Geist Mono** | Vercel | Sim | `MINIMAL` |
| `-ibm` | **IBM Plex Mono** | IBM Design | Não | `RETRO INDUSTRIAL` |
| `-dm` | **DM Mono** | Colophon / Google | Não | `GEOMÉTRICA` |
| `-system` | **System Default** | Apple macOS (SF Pro) | Não | `NATIVO` |

---

## 🖥️ Uso via Linha de Comando (CLI)

```bash
# 🚀 Inicialização do Servidor & Dashboard
python3 scripts/theme_changer.py init

# 📊 Diagnóstico e Status
python3 scripts/theme_changer.py status

# 📋 Catálogo Geral
python3 scripts/theme_changer.py list

# 🎨 Troca de Temas
python3 scripts/theme_changer.py theme -matcha
python3 scripts/theme_changer.py theme -copper
python3 scripts/theme_changer.py theme -emerald

# 🔤 Troca de Fontes
python3 scripts/theme_changer.py font -jetbrains
python3 scripts/theme_changer.py font -victor
python3 scripts/theme_changer.py font -fira -code-only
```

---

## 🏛️ Arquitetura Técnica

O Theme Changer opera através de uma pipeline de tripla sincronização:

```
┌─────────────────────────────────────────────────────────────┐
│                 Theme Changer Controller                     │
│                   (theme_changer.py)                         │
└──────┬───────────────────────┬────────────────────────┬─────┘
       │                       │                        │
       ▼                       ▼                        ▼
┌───────────────┐     ┌──────────────────┐     ┌─────────────────┐
│ config.json   │     │ antigravity_     │     │ Chrome DevTools │
│               │     │ state.pbtxt      │     │ Protocol (CDP)  │
│ Define sementes     │ Sincroniza blocos│     │ Injeta estilos  │
│ customizadas  │     │ protobuf para o  │     │ CSS e fontes    │
│ de tema       │     │ language server  │     │ em < 150ms      │
└───────────────┘     └──────────────────┘     └─────────────────┘
```

Para detalhes aprofundados sobre a injeção via WebSocket, consulte a documentação em **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

---

## 💻 Central de Documentação Shell macOS Integrada

A interface frontend do **Theme Studio** integra uma seção dedicada no padrão **Apple Minimalist**, com layout de dois painéis (índice lateral navegável e painel central de conteúdo isolado), contendo guias de comandos, variações visuais e links oficiais dos utilitários de terminal instalados no macOS:

| Utilitário | Categoria | Repositório Oficial | Invocação Base |
| :--- | :--- | :--- | :--- |
| **bottom** | Monitor Gráfico em Rust | [ClementTsang/bottom](https://github.com/ClementTsang/bottom) | `btm` |
| **weathr** | Clima Procedural em ASCII | [veirt/weathr](https://github.com/veirt/weathr) | `weathr` |
| **lavat** | Simulador de Lâmpada de Lava | [AngelJumbo/lavat](https://github.com/AngelJumbo/lavat) | `lavat` |
| **pipes.sh** | Tubulações Animadas 3D | [pipeseroni/pipes.sh](https://github.com/pipeseroni/pipes.sh) | `pipes.sh` |
| **tty-clock** | Relógio Digital ncurses | [xorg62/tty-clock](https://github.com/xorg62/tty-clock) | `tty-clock` |
| **donut.c** | Toroide 3D Matemático | [a1k0n/donut](https://github.com/a1k0n/donut) | `donut` |
| **tarts** | Suíte de Screensavers em Rust | [levirs565/tarts](https://github.com/levirs565/tarts) | `tarts <efeito>` |
| **terminal-fireworks** | Física Balística de Partículas | [faeb/terminal-fireworks](https://github.com/faeb/terminal-fireworks) | `fireworks` |
| **nyancat** | Animação ANSI em Loop Cósmico | [klange/nyancat](https://github.com/klange/nyancat) | `nyancat` |
| **fastfetch** | Telemetria de Sistema em C | [fastfetch-cli/fastfetch](https://github.com/fastfetch-cli/fastfetch) | `fastfetch` |
| **Combos Shell** | Setups Multi-Painel | [antigravity-theme-changer](https://github.com/MateusCelestinoProX/antigravity-theme-changer) | Multiplexing |

Todos os comandos possuem botão de **cópia em 1 clique** com feedback visual imediato e preservam integralmente as funções do customizador.

---

## 📄 Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes. Livre para uso pessoal e modificação.  
Desenvolvido com foco em excelência visual e engenharia de precisão para o ecossistema **Google Antigravity**.
