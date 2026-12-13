---
name: theme-changer
description: >
  Controla e alterna instantaneamente os temas visuais do Google Antigravity. Use sempre que o usuário mencionar
  troca de tema, "theme -green", "theme -red", "theme -white", "theme -emerald", "theme -sapphire", "theme -ruby",
  "theme -lavender", "theme -sunburst", "theme -latte", "theme -rose", "theme -teal", "@theme-changer" ou quiser
  alterar as cores da interface do Antigravity.
---

# Skill: Theme Changer — Google Antigravity

### 🚀 Comandos Rápidos do CLI & Agente:
- **Inicialização Automática (`init`)**:
  ```bash
  python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py init
  ```
  Inicia o servidor interno multithread na porta 48123 (se inativo) e abre o **Theme Studio & Font Center** no navegador padrão.

- **Consulta de Estado em Tempo Real (`status`)**:
  ```bash
  python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py status
  ```
  Exibe instantaneamente no terminal o tema ativo, sementes de cor (background/primary), fonte ativa, modo tipográfico (full/code) e status da interface web.

- **Serviço Contínuo macOS (`service`)**:
  ```bash
  python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py service install
  python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py service status
  ```
  Registra o LaunchAgent no macOS para que o servidor Dual-Stack (IPv4 + IPv6) fique sempre online no boot.

- **Catálogo Geral (`list`)**:
  ```bash
  python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py list
  ```
  Imprime a lista detalhada e categorizada de todos os 45 temas e 13 fontes de código com ligaduras.

Permite alternar instantaneamente entre a suíte completa de temas e fontes no Google Antigravity:

### ⚡ Temas Full Monocromáticos (9 Opções):
1. **Verde Matrix (`-green`)**: Fundo preto abissal (#050B05) com verde fósforo CRT (#00FF41).
2. **Vermelho Neon Cyberpunk (`-red`)**: Fundo carmesim (#0A0002) com tipografia laser neon (#FF003C / #FF2A55).
3. **Full Tron Electric Cyan (`-cyan`)**: Fundo azul abissal (#020B0E) com ciano laser neon (#00F0FF).
4. **Full Acid Cyber Yellow (`-yellow`)**: Fundo preto grafite (#0D0C02) com amarelo ácido neon (#FFE600).
5. **Full Synthwave Magenta (`-magenta`)**: Fundo violeta abissal (#0F020B) com magenta neon brilhante (#FF007F).
6. **Full OLED Pure Mono (`-monochrome`)**: Fundo preto absoluto OLED (#000000) com branco glacial (#FFFFFF).
7. **Full Hyper Plasma Orange (`-orange`)**: Fundo preto vulcânico (#0E0500) com laranja plasma incandescente (#FF5E00).
8. **Full Quantum Neon Violet (`-violet`)**: Fundo abissal (#080210) com violeta quântico fluorescente (#B026FF).
9. **Full Biohazard Acid Lime (`-lime`)**: Fundo terminal (#060B00) com verde-limão radioativo (#B4FF00).

### 🌙 Modo Escuro Velvet Tinted (15 Opções):
10. **Dark Cappuccino (`-cappuccino`)**: Fundo café expresso (#181311) com caramelo latte e torrado (#D4A373).
11. **Dark Avermelhado Velvet (`-wine`)**: Fundo vinho veludo (#120608) com carmesim aveludado (#E63946).
12. **Midnight Sapphire Blue (`-midnight`)**: Fundo safira abissal (#090D16) com azul safira (#38BDF8).
13. **Cyber Amethyst Twilight (`-dracula`)**: Fundo violeta escuro (#120D1C) com ametista néon (#BD93F9).
14. **Amber Warm Dusk (`-amber`)**: Fundo crepúsculo (#14110A) com âmbar dourado solar (#F59E0B).
15. **Forest Emerald Night (`-dark-emerald`)**: Fundo verde floresta profunda (#06120B) com esmeralda nórdica (#10B981).
16. **Nordic Arctic Slate (`-nordic`)**: Fundo ardósia polar (#0B1117) com ciano glacial (#38BDF8).
17. **Tokyo Sunset Coral (`-tokyo`)**: Fundo crepúsculo metropolitano (#130D14) com coral crepúsculo (#FB7185).
18. **Dark Matcha Obsidian (`-matcha`)**: Fundo chá-verde obsidiana (#0C100B) com verde matcha japonês (#84CC16).
19. **Dark Basalt Copper (`-copper`)**: Fundo basalto vulcânico (#120E0A) com cobre incandescente (#FB923C).
20. **Dark Cosmic Ultraviolet (`-ultraviolet`)**: Fundo espaço cósmico (#080616) com luz ultravioleta & índigo (#818CF8).
21. **Deep Abyssal Teal (`-deep-teal`)**: Fundo oceânico abissal (#041114) com turquesa bioluminescente (#00E5CC).
22. **Obsidian Champagne Gold (`-royal-gold`)**: Fundo ébano neutro (#0D0C10) com ouro champagne luminoso (#FFD166).
23. **Velvet Neon Orchid (`-velvet-orchid`)**: Fundo ameixa escura (#140916) com orquídea neon (#F43F9E).
24. **Deep Cobalt Electric (`-cobalt`)**: Fundo azul-noite profundo (#060A18) com cobalto elétrico saturado (#4D8BFF).

### ☀️ Modo Claro Luminary Ultra-Saturado & Brilhante (21 Opções):
25. **Pure Clean White (`-white`)**: Fundo puro branco (#FFFFFF) com tipografia ultra nítida (#0F172A).
26. **Light Emerald (`-emerald`)**: Base clara cristalina (#DAFFEB) com esmeralda neon hiper-saturado (#00D678).
27. **Light Sapphire (`-sapphire`)**: Base clara radiante (#DFF1FF) com azul safira elétrico (#009EFF).
28. **Light Ruby (`-ruby`)**: Base clara energizante (#FFE4E8) com rubi laser ultra vibrante (#FF1748).
29. **Light Lavender (`-lavender`)**: Base clara luminosa (#F1E5FF) com violeta ametista elétrico (#994DFF).
30. **Light Amber Sunburst (`-sunburst`)**: Base clara radiante (#FFF3D8) com âmbar solar brilhante (#FF9D00).
31. **Light Coffee Latte (`-latte`)**: Base creme luminoso (#FDEDDE) com caramelo expresso quente (#F06414).
32. **Light Rosé Wine (`-rose`)**: Base clara vibrante (#FFE4EF) com rosé berry brilhante (#FF1F75).
33. **Light Ocean Teal (`-teal`)**: Base clara arejada (#D9FFFA) com turquesa oceânico saturado (#00CFBD).
34. **Light Coral Peach (`-coral`)**: Base ensolarada (#FFE9E0) com coral fluorescente vibrante (#FF5924).
35. **Light Electric Indigo (`-indigo`)**: Base clara (#E5E7FF) com azul índigo elétrico ultra saturado (#5959FF).
36. **Light Pistachio Gelato (`-pistachio`)**: Base cítrica suave (#EFFFD9) com verde pistache saturado (#7DE600).
37. **Light Tuscan Terracotta (`-terracotta`)**: Base toscana brilhante (#FEE9DF) com terracota solar (#FF571A).
38. **Light Alpine Sky Azure (`-azure`)**: Base alpina glacial (#DDF4FF) com azul cerúleo neon radiante (#00B5FF).
39. **Light Electric Cyan (`-light-cyan`)**: Base cristalina (#D9FCFF) com ciano elétrico puro (#00DDF9).
40. **Light Neon Fuchsia (`-fuchsia`)**: Base luminosa (#FFE3F7) com magenta fúcsia 100% saturado (#FF00A2).
41. **Light Cyber Citrus Lime (`-citrus`)**: Base cítrica vibrante (#E8FFD9) com verde-limão elétrico (#6EEF00).
42. **Light Solar Gold (`-solar-gold`)**: Base radiante (#FFF7D6) com ouro solar brilhante (#FFC800).
43. **Light Neon Mint (`-mint`)**: Base refrescante (#D9FFF1) com menta fluorescente brilhante (#00EB9F).
44. **Light Hyper Orchid (`-orchid`)**: Base vibrante (#F8E4FF) com roxo orquídea elétrico (#C733FF).
45. **Light Hyper Cobalt (`-hyper-cobalt`)**: Base cristalina (#E3ECFF) com azul cobalto puro intenso (#2970FF).

### 🔤 Fontes de Programação com Ligaduras (13 Fontes):
1. **JetBrains Mono (`-jetbrains`)**: Ligaduras de código profissionais da JetBrains.
2. **Fira Code (`-fira`)**: A clássica e pioneira das ligaduras de programação.
3. **Cascadia Code (`-cascadia`)**: A fonte oficial do Windows Terminal e VS Code.
4. **Victor Mono (`-victor`)**: Elegância cursiva em itálico com ligaduras completas.
5. **Source Code Pro (`-source`)**: Alta clareza e equilíbrio visual da Adobe.
6. **Inconsolata (`-inconsolata`)**: Monospace condensada de alta precisão de Raph Levien.
7. **Hack (`-hack`)**: Projetada para legibilidade máxima em terminais.
8. **Ubuntu Mono (`-ubuntu`)**: Estilo clássico humanista do terminal Ubuntu.
9. **Space Mono (`-space`)**: Geométrica brutalista/cyberpunk da Colophon/Google.
10. **Geist Mono (`-geist`)**: Minimalismo cirúrgico do ecossistema Vercel.
11. **IBM Plex Mono (`-ibm`)**: Clássico industrial moderno da IBM.
12. **DM Mono (`-dm`)**: Geométrica contemporânea da Google.
13. **System Default (`-system`)**: Restaura o padrão SF Pro / Apple do macOS.

## Como Executar a Troca

Para trocar o tema imediatamente, execute via terminal:

```bash
python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py theme -emerald
```

Para trocar a fonte imediatamente:

```bash
python3 ~/.gemini/config/skills/theme-changer/scripts/theme_changer.py font -victor
```

## Como a Mágica Acontece (Arquitetura)

O tema do Google Antigravity é controlado por duas configurações sincronizadas:
- `~/.gemini/config/config.json`: armazena `userSettings.customThemeSeedsDark`, `userSettings.customThemeSeedsLight` e `userSettings.themeMode`.
- `~/.gemini/antigravity/antigravity_state.pbtxt`: armazena a estrutura protobuf `jetbox_state_pb.CustomThemeSeeds` que alimenta diretamente o `language_server` do Antigravity.

O script `theme_changer.py` altera ambos os arquivos de forma atômica e coerente.
