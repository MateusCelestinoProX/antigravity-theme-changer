# Graph Report - antigravity-theme-changer  (2026-10-18)

## Corpus Check
- 21 files · ~121,222 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 976 nodes · 1903 edges · 87 communities (55 shown, 31 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ce43d209`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS
- 🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine
- 🤖 Guia Completo do Agente Theme Changer — Google Antigravity
- theme_changer.py
- TestAntigravityThemeChanger
- 🔍 Detalhamento das Rotas
- 🍏 Google Antigravity — Theme Studio & Font Center
- scripts/theme_server.py
- theme_server.py
- Como você funciona
- Skill: Theme Changer — Google Antigravity
- apply_live_theme.js
- apply_font.js
- install.sh
- js/webgl-backgrounds.js
- web/js/webgl-backgrounds.js
- sub
- multiply
- sub
- web/js/ogl.js
- js/ogl.js
- constructor
- constructor
- applyState
- multiply
- parse
- copy
- set
- Restauração e Posicionamento do Seletor de Agentes no Google Antigravity
- set
- copy
- computeFrenetFrames
- computeFrenetFrames
- applyState
- addFrustumCull
- addFrustumCull
- parse
- distance
- distance
- 11. Setups Multi-Painel Recomendados
- 3. Solução Definitiva (Patch Cirúrgico no Electron)
- squaredDistance
- 🎯 Gramática de Comandos do Agente
- addSegment
- 3. lavat — Simulador Físico de Metaballs / Lava Lamp
- addSegment
- loadImage
- loadImage
- squaredDistance
- 5. tty-clock — Relógio Digital ncurses de Alta Precisão
- setShaders
- applyMatrix3
- fromQuaternion
- rotate
- applyMatrix3
- fromQuaternion
- rotate
- translate
- ar
- Bi
- compose
- conjugate
- cr
- fromAxisAngle
- fromMatrix4
- fromOrthogonal
- getMaxScaleOnAxis
- getScaling
- negate
- Oi
- ar
- Bi
- compose
- conjugate
- cr
- fromAxisAngle
- fromMatrix4
- fromOrthogonal
- TestE2EPortabilityAndDocs
- getScaling
- negate
- Oi
- setShaders
- translate
- getMaxScaleOnAxis
- 7. tarts — Suíte de Screensavers em Rust (Braille Canvas)

## God Nodes (most connected - your core abstractions)
1. `constructor()` - 45 edges
2. `constructor()` - 45 edges
3. `multiply()` - 21 edges
4. `multiply()` - 21 edges
5. `copy()` - 20 edges
6. `copy()` - 20 edges
7. `sub()` - 19 edges
8. `Is()` - 19 edges
9. `sub()` - 19 edges
10. `Is()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `initAcidSquares()` --calls--> `setSize()`  [EXTRACTED]
  js/webgl-backgrounds.js → js/ogl.js
- `initLightTunnel()` --calls--> `setSize()`  [EXTRACTED]
  js/webgl-backgrounds.js → js/ogl.js
- `initMoltenMetal()` --calls--> `setSize()`  [EXTRACTED]
  js/webgl-backgrounds.js → js/ogl.js
- `initTopography()` --calls--> `setSize()`  [EXTRACTED]
  js/webgl-backgrounds.js → js/ogl.js
- `initWebThreads()` --calls--> `setSize()`  [EXTRACTED]
  js/webgl-backgrounds.js → js/ogl.js

## Import Cycles
- None detected.

## Communities (87 total, 31 thin omitted)

### Community 0 - "💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS"
Cohesion: 0.11
Nodes (18): 10. fastfetch — Utilitário de Telemetria de Sistema em C, 1. bottom (btm) — Monitor Gráfico em Rust, 2. weathr — Previsão Meteorológica em Arte ASCII, 4. pipes.sh — Tubulações Tridimensionais Procedurais, 6. donut.c — Toroide 3D Matemático Rotatório, 8. terminal-fireworks — Simulador Pirotécnico Balístico, 9. nyancat — Animação ANSI Clássica com Telemetria, 💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS (+10 more)

### Community 1 - "🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine"
Cohesion: 0.09
Nodes (23): 1. Camada de Configuração do Usuário (`config.json`), 1. Injeção de Fontes Web via Google Fonts, 2. Ativação Forçada de Ligaduras, 2. Camada do Language Server (`antigravity_state.pbtxt`), 3. Camada de Injeção em Tempo Real (CDP), 3. Escopos de Aplicação (Dual-Scope), 🌐 Arquitetura do Servidor Local HTTP Multithread, 🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine (+15 more)

### Community 2 - "🤖 Guia Completo do Agente Theme Changer — Google Antigravity"
Cohesion: 0.18
Nodes (7): 🗣️ Compreensão de Linguagem Natural, Detalhes dos Campos:, 🤖 Guia Completo do Agente Theme Changer — Google Antigravity, ⚙️ Manifesto e Configuração YAML, 🛡️ Políticas de Execução e Ferramentas, 🏛️ Visão Geral e Arquitetura do Agente, 📌 Índice

### Community 3 - "theme_changer.py"
Cohesion: 0.25
Nodes (16): apply_font_live(), apply_live(), get_script_path(), get_server_script(), handle_init(), handle_list(), handle_service(), handle_status() (+8 more)

### Community 4 - "TestAntigravityThemeChanger"
Cohesion: 0.09
Nodes (12): Valida que o servidor possui o subsistema do Scheduler e rotas associadas., Valida a presença de rotas de gerenciamento de Agentes e MCPs., Garante que os módulos WebGL existem na raiz e na pasta web., test_theme_changer.py Auditoria automatizada do ecossistema Google Antigravity…, Garante que todos os scripts Python compilam sem erro de sintaxe., Garante que scripts JavaScript passam na validação do node., Valida que o painel web obedece estritamente à regra de zero emojis., Verifica se todos os 31 temas estão catalogados nas 3 categorias. (+4 more)

### Community 5 - "🔍 Detalhamento das Rotas"
Cohesion: 0.07
Nodes (28): 0. `GET /api/ping`, 10. `POST /api/scheduler/dispatch-now`, 11. `POST /api/scheduler/toggle-agent-state`, 12. `GET /api/scheduler/conversations`, 13. `GET /api/scheduler/projects` e `POST /api/scheduler/projects/create`, 14. `POST /api/scheduler/upload-context`, 15. `GET /api/agents` e `POST /api/agents/save` / `toggle` / `delete`, 16. `GET /api/mcps` e `POST /api/mcps/save` / `toggle` / `delete` (+20 more)

### Community 6 - "🍏 Google Antigravity — Theme Studio & Font Center"
Cohesion: 0.10
Nodes (21): 1. Inicialização Integrada em 1 Clique, 🎯 1. Modos de Destino Flexíveis, ⚡ 1. Temas Full Monocromáticos (6 Opções), ⏱️ 2. Gatilhos de Execução Inteligentes, 🌙 2. Temas Dark Velvet Tinted (11 Opções), 📎 3. Anexos Universais de Contexto, ☀️ 3. Temas Light Luminary (14 Opções), ⚡ Agendador & Fila de Mensagens Autônoma (+13 more)

### Community 7 - "scripts/theme_server.py"
Cohesion: 0.09
Nodes (33): build_agent_md(), create_server(), delete_agent_from_disk(), delete_mcp_server(), delete_skill_folder(), discover_antigravity_projects(), execute_agentapi_dispatch(), format_interval_label() (+25 more)

### Community 8 - "theme_server.py"
Cohesion: 0.09
Nodes (33): build_agent_md(), create_server(), delete_agent_from_disk(), delete_mcp_server(), delete_skill_folder(), discover_antigravity_projects(), execute_agentapi_dispatch(), format_interval_label() (+25 more)

### Community 9 - "Como você funciona"
Cohesion: 0.20
Nodes (9): 1. Temas Full Monocromáticos (Alto Contraste / Cyberpunk), 2. Temas Dark Mode (Filtros Aveludados Tinted), 3. Temas Light Mode (Base Clara + Cor Secundária Vibrante), 4. Fontes de Programação com Ligaduras (13 Opções), 5. Agendador & Fila de Mensagens Autônoma, 🚀 Comandos Rápidos do Agente, Como você funciona, O que você faz nos bastidores (+1 more)

### Community 10 - "Skill: Theme Changer — Google Antigravity"
Cohesion: 0.18
Nodes (10): ⚡ Agendador & Fila de Mensagens Autônoma (`agentapi` Nativo), 🚀 Comandos Rápidos do CLI & Agente:, Como a Mágica Acontece (Arquitetura), Como Executar a Troca, 💎 Engine de Backgrounds WebGL (OGL.js), 🔤 Fontes de Programação com Ligaduras (13 Fontes):, ☀️ Modo Claro Luminary + Cor Secundária (14 Opções):, 🌙 Modo Escuro Velvet Tinted (11 Opções): (+2 more)

### Community 11 - "apply_live_theme.js"
Cohesion: 0.33
Nodes (4): FONTS, fs, path, THEMES_CSS

### Community 12 - "apply_font.js"
Cohesion: 0.40
Nodes (3): FONTS, fs, path

### Community 14 - "js/webgl-backgrounds.js"
Cohesion: 0.17
Nodes (23): setSize(), buildStrandsPalette(), createOptimizedRenderer(), hexToRgb(), hexToRgbArr(), hexToVec4Arr(), initAcidSquares(), initBalatro() (+15 more)

### Community 15 - "web/js/webgl-backgrounds.js"
Cohesion: 0.17
Nodes (23): setSize(), buildStrandsPalette(), createOptimizedRenderer(), hexToRgb(), hexToRgbArr(), hexToVec4Arr(), initAcidSquares(), initBalatro() (+15 more)

### Community 16 - "sub"
Cohesion: 0.08
Nodes (34): Ai(), applyMatrix4(), ce(), computeBoundingBox(), computeBoundingSphere(), cross(), de(), dot() (+26 more)

### Community 17 - "multiply"
Cohesion: 0.07
Nodes (37): add(), ae(), bindAttributes(), Bt(), v(), createVAO(), di(), divide() (+29 more)

### Community 18 - "sub"
Cohesion: 0.08
Nodes (34): Ai(), applyMatrix4(), ce(), computeBoundingBox(), computeBoundingSphere(), cross(), de(), dot() (+26 more)

### Community 21 - "constructor"
Cohesion: 0.09
Nodes (31): activeTexture(), addAttribute(), b(), bind(), buildPlane(), constructor(), R(), createBones() (+23 more)

### Community 22 - "constructor"
Cohesion: 0.09
Nodes (31): activeTexture(), addAttribute(), b(), bind(), buildPlane(), constructor(), R(), createBones() (+23 more)

### Community 23 - "applyState"
Cohesion: 0.08
Nodes (28): applyState(), bindFramebuffer(), castMouse(), disable(), enable(), er(), getRenderList(), getTranslation() (+20 more)

### Community 24 - "multiply"
Cohesion: 0.07
Nodes (37): add(), ae(), bindAttributes(), Bt(), v(), createVAO(), di(), divide() (+29 more)

### Community 25 - "parse"
Cohesion: 0.18
Nodes (14): loadBuffers(), parse(), parseAccessor(), parseAnimations(), parseBufferViews(), parseImages(), parseMaterials(), parseMeshes() (+6 more)

### Community 26 - "copy"
Cohesion: 0.16
Nodes (18): clone(), copy(), dr(), equals(), Fi(), Fr(), _getCatmullRomPoints(), _getCubicBezierPoints() (+10 more)

### Community 27 - "set"
Cohesion: 0.12
Nodes (18): an(), br(), l(), o(), It(), load(), loadKTX(), mr() (+10 more)

### Community 28 - "Restauração e Posicionamento do Seletor de Agentes no Google Antigravity"
Cohesion: 0.18
Nodes (10): 1. Contexto do Problema, 2.1 Estrutura do Frontend, 2.2 Análise do React Fiber e Árvore de Componentes, 2. Diagnóstico Técnico & Engenharia Reversa, 4. Procedimento de Empacotamento e Manutenção, 5. Verificação Visual, Empacotamento com Preservação de Binários Unpacked:, Extração: (+2 more)

### Community 29 - "set"
Cohesion: 0.12
Nodes (18): an(), br(), l(), o(), It(), load(), loadKTX(), mr() (+10 more)

### Community 30 - "copy"
Cohesion: 0.16
Nodes (18): clone(), copy(), dr(), equals(), Fi(), Fr(), _getCatmullRomPoints(), _getCubicBezierPoints() (+10 more)

### Community 31 - "computeFrenetFrames"
Cohesion: 0.18
Nodes (16): computeFrenetFrames(), Ct(), findSegmentIndexAtLength(), getDerivativeAt(), getLength(), getPointAt(), getPointAtLength(), getTangentAt() (+8 more)

### Community 32 - "computeFrenetFrames"
Cohesion: 0.18
Nodes (16): computeFrenetFrames(), Ct(), findSegmentIndexAtLength(), getDerivativeAt(), getLength(), getPointAt(), getPointAtLength(), getTangentAt() (+8 more)

### Community 33 - "applyState"
Cohesion: 0.08
Nodes (28): applyState(), bindFramebuffer(), castMouse(), disable(), enable(), er(), getRenderList(), getTranslation() (+20 more)

### Community 34 - "addFrustumCull"
Cohesion: 0.16
Nodes (14): addChild(), addFrustumCull(), createTexture(), gr(), identity(), Ni(), onBeforeRender(), parseNodes() (+6 more)

### Community 35 - "addFrustumCull"
Cohesion: 0.16
Nodes (14): addChild(), addFrustumCull(), createTexture(), gr(), identity(), Ni(), onBeforeRender(), parseNodes() (+6 more)

### Community 36 - "parse"
Cohesion: 0.18
Nodes (14): loadBuffers(), parse(), parseAccessor(), parseAnimations(), parseBufferViews(), parseImages(), parseMaterials(), parseMeshes() (+6 more)

### Community 37 - "distance"
Cohesion: 0.22
Nodes (10): decompose(), determinant(), distance(), gi(), len(), me(), ne(), ot() (+2 more)

### Community 38 - "distance"
Cohesion: 0.22
Nodes (10): decompose(), determinant(), distance(), gi(), len(), me(), ne(), ot() (+2 more)

### Community 39 - "11. Setups Multi-Painel Recomendados"
Cohesion: 0.29
Nodes (7): 11. Setups Multi-Painel Recomendados, 🌟 Setup 1: Telemetria & Clima Noturno, 🌀 Setup 2: Física de Partículas & Geometria 3D, 🕹️ Setup 3: Retrô Nostálgico & Fluidos, 🖤 Setup 4: Hacker Monocromático Puro, 🌌 Setup 5: Observatório Cósmico & Gravidade Zero, ⚡ Setup 6: Suíte de Alta Performance Rust

### Community 40 - "3. Solução Definitiva (Patch Cirúrgico no Electron)"
Cohesion: 0.50
Nodes (4): 3.1 Eliminação do Seletor Turbo, 3.2 Realocação do Seletor de Agentes para a Barra Geral de Chat, 3.3 Habilitação Permanente do DevTools, 3. Solução Definitiva (Patch Cirúrgico no Electron)

### Community 41 - "squaredDistance"
Cohesion: 0.67
Nodes (4): Kt(), squaredDistance(), squaredLen(), xi()

### Community 42 - "🎯 Gramática de Comandos do Agente"
Cohesion: 0.25
Nodes (8): 1. Inicialização Integrada (`init`), 2. Consulta de Estado em Tempo Real (`status`), 3. Listagem de Catálogo (`list`), 4. Troca Instantânea de Tema (`theme -[FLAG]`), 5. Troca Instantânea de Tipografia (`font -[FLAG] [-code-only]`), 6. Agendamento e Fila Autônoma (`schedule` e `queue`), 7. Gestão de MCPs e Conectores (`mcps`), 🎯 Gramática de Comandos do Agente

### Community 43 - "addSegment"
Cohesion: 0.40
Nodes (5): addSegment(), bezierCurveTo(), lastPoint(), lineTo(), quadraticCurveTo()

### Community 44 - "3. lavat — Simulador Físico de Metaballs / Lava Lamp"
Cohesion: 0.67
Nodes (3): 3. lavat — Simulador Físico de Metaballs / Lava Lamp, Controles & Atalhos em Tempo Real:, Exemplos Práticos de Linha de Comando:

### Community 45 - "addSegment"
Cohesion: 0.40
Nodes (5): addSegment(), bezierCurveTo(), lastPoint(), lineTo(), quadraticCurveTo()

### Community 46 - "loadImage"
Cohesion: 0.50
Nodes (4): as(), hn(), loadImage(), on()

### Community 47 - "loadImage"
Cohesion: 0.50
Nodes (4): as(), hn(), loadImage(), on()

### Community 48 - "squaredDistance"
Cohesion: 0.67
Nodes (4): Kt(), squaredDistance(), squaredLen(), xi()

### Community 49 - "5. tty-clock — Relógio Digital ncurses de Alta Precisão"
Cohesion: 0.67
Nodes (3): 5. tty-clock — Relógio Digital ncurses de Alta Precisão, Controles & Atalhos em Tempo Real:, Exemplos Práticos de Linha de Comando:

### Community 51 - "applyMatrix3"
Cohesion: 0.67
Nodes (3): applyMatrix3(), _i(), Vr()

### Community 52 - "fromQuaternion"
Cohesion: 0.67
Nodes (3): fromQuaternion(), nr(), pr()

### Community 53 - "rotate"
Cohesion: 0.67
Nodes (3): rotate(), tr(), wr()

### Community 54 - "applyMatrix3"
Cohesion: 0.67
Nodes (3): applyMatrix3(), _i(), Vr()

### Community 55 - "fromQuaternion"
Cohesion: 0.67
Nodes (3): fromQuaternion(), nr(), pr()

### Community 56 - "rotate"
Cohesion: 0.67
Nodes (3): rotate(), tr(), wr()

### Community 78 - "TestE2EPortabilityAndDocs"
Cohesion: 0.13
Nodes (8): Garante que todas as rotas documentadas em API_REFERENCE.md existem no…, Garante que todos os 31 temas e 13 fontes estão listados no README.md e na…, Teste E2E real: inicia o servidor em porta efêmera e executa ciclo completo de…, tests/test_e2e_portability.py Suíte de Testes Ponta a Ponta (E2E) para Máxima…, Garante que nenhum script do projeto exige pacotes pip de terceiros., Garante que o script install.sh tem sintaxe bash válida e permissões corretas., Valida que todos os manuais técnicos citados no README.md existem fisicamente., TestE2EPortabilityAndDocs

### Community 86 - "7. tarts — Suíte de Screensavers em Rust (Braille Canvas)"
Cohesion: 0.67
Nodes (3): 7. tarts — Suíte de Screensavers em Rust (Braille Canvas), Catálogo Completo dos 12 Efeitos:, Comandos de Destaque:

## Knowledge Gaps
- **127 isolated node(s):** `install.sh script`, `OPTIMIZED_DPR`, `fs`, `path`, `FONTS` (+122 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 240 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS` connect `💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS` to `🤖 Guia Completo do Agente Theme Changer — Google Antigravity`, `11. Setups Multi-Painel Recomendados`, `3. lavat — Simulador Físico de Metaballs / Lava Lamp`, `5. tty-clock — Relógio Digital ncurses de Alta Precisão`, `7. tarts — Suíte de Screensavers em Rust (Braille Canvas)`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Why does `🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine` connect `🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine` to `🤖 Guia Completo do Agente Theme Changer — Google Antigravity`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `constructor()` (e.g. with `b()` and `l()`) actually correct?**
  _`constructor()` has 10 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `constructor()` (e.g. with `b()` and `l()`) actually correct?**
  _`constructor()` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `install.sh script`, `OPTIMIZED_DPR`, `fs` to the rest of the system?**
  _127 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `💻 Central de Utilitários de Terminal & Screensavers Estéticos macOS` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `🏛️ Arquitetura Técnica — Google Antigravity Theme & Font Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._