# 🧬 Receita para recriar: 10 limpo

_Gerada sem IA, lendo 77 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** 10 limpo
- **Partes de código:** 48 (1 tela, 46 logica, 1 servidor, 0 dados, 0 estilo)
- **Tem servidor (rotas /api):** sim — veja o passo do servidor
- **Peças de fora (bibliotecas):** ${comp.file}, child_process, crypto, electron, express, fs, http, msedge-tts, net, os, path, ws

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-aist.js         ← aist.html (era ferramentas/aist.js)
js/15-cesta-de-ideias-22-12-d.js← Cesta-de-Ideias-22-12-D.html (era ferramentas/cesta-de-ideias-22-12-d.js)
js/20-colecionador-receitas.js← colecionador-receitas.html (era ferramentas/colecionador-receitas.js)
js/25-comparador-juridico-profission.js← Comparador Jurídico Profissional v2.0.html (era ferramentas/comparador-juridico-profissional-v2-0.js)
js/30-comparador-versoes.js← comparador-versoes.html (era ferramentas/comparador-versoes.js)
js/35-comparador.js   ← comparador.html (era ferramentas/comparador.js)
js/40-comunicacoes.js ← comunicacoes.html (era ferramentas/comunicacoes.js)
js/45-corretor-automatico.js← Corretor Automático .html (era ferramentas/corretor-automatico.js)
js/50-extrator-juridico.js← extrator-juridico.html (era ferramentas/extrator-juridico.js)
js/55-extrator-regras.js← extrator-regras.html (era ferramentas/extrator-regras.js)
js/60-extrator-texto-3.js← extrator-texto (3).html (era ferramentas/extrator-texto-3.js)
js/65-fatiador-bom.js ← fatiador bom.html (era ferramentas/fatiador-bom.js)
js/70-gerador-de-documentacao-automa.js← Gerador de documentação Automático .html (era ferramentas/gerador-de-documentacao-automatico.js)
js/75-gerador-de-texto-22-12-a.js← Gerador-de-Texto-22-12-A.html (era ferramentas/gerador-de-texto-22-12-a.js)
js/80-gerador-relatorio.js← Gerador Relatório .html (era ferramentas/gerador-relatorio.js)
js/85-gerenciador-chaves.js← gerenciador-chaves.html (era ferramentas/gerenciador-chaves.js)
js/90-juntador-plus.js← juntador-plus.html (era ferramentas/juntador-plus.js)
js/91-juntador.js     ← juntador.html (era ferramentas/juntador.js)
js/92-juntar-mds-2.js ← Juntar-MDs (2).html (era ferramentas/juntar-mds-2.js)
js/93-juntar-mds.js   ← Juntar-MDs.html (era ferramentas/juntar-mds.js)
js/94-laboratorio-html.js← laboratorio-html.html (era ferramentas/laboratorio-html.js)
js/95-leitor-md.js    ← leitor-md.html (era ferramentas/leitor-md.js)
js/96-leitor-universal.js← leitor-universal.html (era ferramentas/leitor-universal.js)
js/97-limpa-ia-2.js   ← Limpa-IA (2).html (era ferramentas/limpa-ia-2.js)
js/98-limpa-ia.js     ← Limpa-IA.html (era ferramentas/limpa-ia.js)
js/98-mapa.js         ← mapa.html (era ferramentas/mapa.js)
js/98-mapeador1-2.js  ← mapeador1 (2).html (era ferramentas/mapeador1-2.js)
js/98-mapeador2.js    ← mapeador2.html (era ferramentas/mapeador2.js)
js/98-meu-chat1.js    ← meu chat1.html (era ferramentas/meu-chat1.js)
js/98-meu-html.js     ← meu-html.html (era ferramentas/meu-html.js)
js/98-montador-de-receita.js← Montador-de-Receita.html (era ferramentas/montador-de-receita.js)
js/98-montador-padroes.js← montador-padroes.html (era ferramentas/montador-padroes.js)
js/98-montador-receita.js← montador-receita.html (era ferramentas/montador-receita.js)
js/98-montador-universal.js← montador-universal.html (era ferramentas/montador-universal.js)
js/98-montador.js     ← montador.html (era ferramentas/montador.js)
js/98-pwa-1bu.js      ← Pwa 1bu.html (era ferramentas/pwa-1bu.js)
js/98-pwa-2-1.js      ← Pwa 2 (1).html (era ferramentas/pwa-2-1.js)
js/98-raio-x-zip.js   ← raio-x-zip.html (era ferramentas/raio-x-zip.js)
js/98-recorta-e-monta-21-12-a.js← Recorta-e-Monta-21-12-A.html (era ferramentas/recorta-e-monta-21-12-a.js)
js/98-sk-v7.js        ← SK v7.html (era ferramentas/sk-v7.js)
js/98-so1.js          ← so1.html (era ferramentas/so1.js)
js/98-teste-porteiro-sk.js← Teste-Porteiro-SK.html (era ferramentas/teste-porteiro-sk.js)
js/98-validador-codigo-e-api.js← Validador Código e Api.html (era ferramentas/validador-codigo-e-api.js)
js/98-virar-app.js    ← virar-app.html (era ferramentas/virar-app.js)
js/98-jszip-fonte.js  ← logica (era lib/jszip-fonte.js)
js/98-montar.js       ← montar.py — monta o app a partir da receita.json (feita pelo 🧾 Montad (era montar.py)
js/98-mapa-rotas.js   ← mapa-rotas.html (era ferramentas/mapa-rotas.js)
js/98-inicio.js       ← 10 limpo (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `ferramentas/aist.js` | `js/10-aist.js` | logica | aist.html | ponte.cjs, terminal.cjs, saude.cjs, voz.cjs |
| 2 | `ferramentas/cesta-de-ideias-22-12-d.js` | `js/15-cesta-de-ideias-22-12-d.js` | logica | Cesta-de-Ideias-22-12-D.html | — |
| 3 | `ferramentas/colecionador-receitas.js` | `js/20-colecionador-receitas.js` | logica | colecionador-receitas.html | — |
| 4 | `ferramentas/comparador-juridico-profissional-v2-0.js` | `js/25-comparador-juridico-profission.js` | logica | Comparador Jurídico Profissional v2.0.html | — |
| 5 | `ferramentas/comparador-versoes.js` | `js/30-comparador-versoes.js` | logica | comparador-versoes.html | — |
| 6 | `ferramentas/comparador.js` | `js/35-comparador.js` | logica | comparador.html | — |
| 7 | `ferramentas/comunicacoes.js` | `js/40-comunicacoes.js` | logica | comunicacoes.html | — |
| 8 | `ferramentas/corretor-automatico.js` | `js/45-corretor-automatico.js` | logica | Corretor Automático .html | — |
| 9 | `ferramentas/extrator-juridico.js` | `js/50-extrator-juridico.js` | logica | extrator-juridico.html | — |
| 10 | `ferramentas/extrator-regras.js` | `js/55-extrator-regras.js` | logica | extrator-regras.html | — |
| 11 | `ferramentas/extrator-texto-3.js` | `js/60-extrator-texto-3.js` | logica | extrator-texto (3).html | — |
| 12 | `ferramentas/fatiador-bom.js` | `js/65-fatiador-bom.js` | logica | fatiador bom.html | — |
| 13 | `ferramentas/gerador-de-documentacao-automatico.js` | `js/70-gerador-de-documentacao-automa.js` | logica | Gerador de documentação Automático .html | — |
| 14 | `ferramentas/gerador-de-texto-22-12-a.js` | `js/75-gerador-de-texto-22-12-a.js` | logica | Gerador-de-Texto-22-12-A.html | — |
| 15 | `ferramentas/gerador-relatorio.js` | `js/80-gerador-relatorio.js` | logica | Gerador Relatório .html | — |
| 16 | `ferramentas/gerenciador-chaves.js` | `js/85-gerenciador-chaves.js` | logica | gerenciador-chaves.html | — |
| 17 | `ferramentas/juntador-plus.js` | `js/90-juntador-plus.js` | logica | juntador-plus.html | — |
| 18 | `ferramentas/juntador.js` | `js/91-juntador.js` | logica | juntador.html | — |
| 19 | `ferramentas/juntar-mds-2.js` | `js/92-juntar-mds-2.js` | logica | Juntar-MDs (2).html | — |
| 20 | `ferramentas/juntar-mds.js` | `js/93-juntar-mds.js` | logica | Juntar-MDs.html | — |
| 21 | `ferramentas/laboratorio-html.js` | `js/94-laboratorio-html.js` | logica | laboratorio-html.html | — |
| 22 | `ferramentas/leitor-md.js` | `js/95-leitor-md.js` | logica | leitor-md.html | — |
| 23 | `ferramentas/leitor-universal.js` | `js/96-leitor-universal.js` | logica | leitor-universal.html | — |
| 24 | `ferramentas/limpa-ia-2.js` | `js/97-limpa-ia-2.js` | logica | Limpa-IA (2).html | — |
| 25 | `ferramentas/limpa-ia.js` | `js/98-limpa-ia.js` | logica | Limpa-IA.html | — |
| 26 | `ferramentas/mapa.js` | `js/98-mapa.js` | logica | mapa.html | — |
| 27 | `ferramentas/mapeador1-2.js` | `js/98-mapeador1-2.js` | logica | mapeador1 (2).html | — |
| 28 | `ferramentas/mapeador2.js` | `js/98-mapeador2.js` | logica | mapeador2.html | — |
| 29 | `ferramentas/meu-chat1.js` | `js/98-meu-chat1.js` | logica | meu chat1.html | — |
| 30 | `ferramentas/meu-html.js` | `js/98-meu-html.js` | logica | meu-html.html | — |
| 31 | `ferramentas/montador-de-receita.js` | `js/98-montador-de-receita.js` | logica | Montador-de-Receita.html | — |
| 32 | `ferramentas/montador-padroes.js` | `js/98-montador-padroes.js` | logica | montador-padroes.html | — |
| 33 | `ferramentas/montador-receita.js` | `js/98-montador-receita.js` | logica | montador-receita.html | — |
| 34 | `ferramentas/montador-universal.js` | `js/98-montador-universal.js` | logica | montador-universal.html | — |
| 35 | `ferramentas/montador.js` | `js/98-montador.js` | logica | montador.html | — |
| 36 | `ferramentas/pwa-1bu.js` | `js/98-pwa-1bu.js` | logica | Pwa 1bu.html | — |
| 37 | `ferramentas/pwa-2-1.js` | `js/98-pwa-2-1.js` | logica | Pwa 2 (1).html | — |
| 38 | `ferramentas/raio-x-zip.js` | `js/98-raio-x-zip.js` | logica | raio-x-zip.html | — |
| 39 | `ferramentas/recorta-e-monta-21-12-a.js` | `js/98-recorta-e-monta-21-12-a.js` | logica | Recorta-e-Monta-21-12-A.html | — |
| 40 | `ferramentas/sk-v7.js` | `js/98-sk-v7.js` | logica | SK v7.html | — |
| 41 | `ferramentas/so1.js` | `js/98-so1.js` | logica | so1.html | — |
| 42 | `ferramentas/teste-porteiro-sk.js` | `js/98-teste-porteiro-sk.js` | logica | Teste-Porteiro-SK.html | — |
| 43 | `ferramentas/validador-codigo-e-api.js` | `js/98-validador-codigo-e-api.js` | logica | Validador Código e Api.html | — |
| 44 | `ferramentas/virar-app.js` | `js/98-virar-app.js` | logica | virar-app.html | — |
| 45 | `lib/jszip-fonte.js` | `js/98-jszip-fonte.js` | logica | — | — |
| 46 | `montar.py` | `js/98-montar.js` | logica | montar.py — monta o app a partir da receita.json (feita pelo 🧾 Montador de Receita) Uso ( | manifest.json,  |
| 47 | `ferramentas/mapa-rotas.js` | `js/98-mapa-rotas.js` | servidor | mapa-rotas.html | — |
| 48 | `index.html` | `js/98-inicio.js` | tela | 10 limpo | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "10 limpo" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-aist.js` (era `ferramentas/aist.js`, 3 linhas)

```text
Crie js/10-aist.js. Ele faz: aist.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel.
O original usava as bibliotecas ws, child_process, path, fs, os, electron, http, msedge-tts, net, crypto: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-cesta-de-ideias-22-12-d.js` (era `ferramentas/cesta-de-ideias-22-12-d.js`, 3 linhas)

```text
Crie js/15-cesta-de-ideias-22-12-d.js. Ele faz: Cesta-de-Ideias-22-12-D.html.
No app original ele tinha estas funções/partes: aviso, abrirDB, guardar, ler, salvar, pintarOnde, carregarZip, novoId, tam, pintar, profundidades, blocosJS, tenta, fecha, blocosCSS, blocosMD, blocosDe, linhaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-colecionador-receitas.js` (era `ferramentas/colecionador-receitas.js`, 3 linhas)

```text
Crie js/20-colecionador-receitas.js. Ele faz: colecionador-receitas.html.
No app original ele tinha estas funções/partes: desligar, rol, tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar, crc, esc, gravar, aviso, arqDe, trazer.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-comparador-juridico-profission.js` (era `ferramentas/comparador-juridico-profissional-v2-0.js`, 3 linhas)

```text
Crie js/25-comparador-juridico-profission.js. Ele faz: Comparador Jurídico Profissional v2.0.html.
No app original ele tinha estas funções/partes: init, switchTab, setupDragDrop, loadZip, loadZipFile, normalPath, compareZips, renderList, showDiff, diffLines, esc, analyzeProject, analisarProjeto, analyzeComparison, renderAnalysis, populateFileSelector, showSideBySide, setupAutoSave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-comparador-versoes.js` (era `ferramentas/comparador-versoes.js`, 3 linhas)

```text
Crie js/30-comparador-versoes.js. Ele faz: comparador-versoes.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-comparador.js` (era `ferramentas/comparador.js`, 3 linhas)

```text
Crie js/35-comparador.js. Ele faz: comparador.html.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-comunicacoes.js` (era `ferramentas/comunicacoes.js`, 3 linhas)

```text
Crie js/40-comunicacoes.js. Ele faz: comunicacoes.html.
No app original ele tinha estas funções/partes: desligar, rol, esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-corretor-automatico.js` (era `ferramentas/corretor-automatico.js`, 3 linhas)

```text
Crie js/45-corretor-automatico.js. Ele faz: Corretor Automático .html.
No app original ele tinha estas funções/partes: handleFile, generateFixes, generateJSFixes, getData, generateJSONFixes, generateHTMLFixes, displayResults, switchTab, toggleFix, updateSelectedCount, selectAllFixes, deselectAllFixes, selectAutoFixes, applySelectedFixes, displayApplyResults, downloadCorrectedFiles, downloadCorrectionReport, previewFile.
Ele chamava estes endereços: /api/data. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-extrator-juridico.js` (era `ferramentas/extrator-juridico.js`, 3 linhas)

```text
Crie js/50-extrator-juridico.js. Ele faz: extrator-juridico.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, desligar, rol, qsa, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-extrator-regras.js` (era `ferramentas/extrator-regras.js`, 3 linhas)

```text
Crie js/55-extrator-regras.js. Ele faz: extrator-regras.html.
No app original ele tinha estas funções/partes: desligar, rol, nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-extrator-texto-3.js` (era `ferramentas/extrator-texto-3.js`, 3 linhas)

```text
Crie js/60-extrator-texto-3.js. Ele faz: extrator-texto (3).html.
No app original ele tinha estas funções/partes: toggleTheme, showNotification, updateStats, preventDefaults, handleFileSelect, formatFileSize, showProgress, cleanFooter, extractText, extractFromPDF, extractFromImage, extractFromDOCX, downloadText, downloadPDF, downloadDOCX, downloadMarkdown, downloadFile, copyText.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-fatiador-bom.js` (era `ferramentas/fatiador-bom.js`, 3 linhas)

```text
Crie js/65-fatiador-bom.js. Ele faz: fatiador bom.html.
No app original ele tinha estas funções/partes: setStatus, normalizePath, getExtension, formatBytes, importFiles, pasteFile, newFile, renderFileList, openFile, updateInfo, scheduleSave, saveProject, restoreProject, splitCurrent, splitByLines, splitByChars, getStructurePattern, splitByStructure.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-gerador-de-documentacao-automa.js` (era `ferramentas/gerador-de-documentacao-automatico.js`, 3 linhas)

```text
Crie js/70-gerador-de-documentacao-automa.js. Ele faz: Gerador de documentação Automático .html.
No app original ele tinha estas funções/partes: handleFile, generateDocumentation, analyzeJSFile, analyzeFileStructure, generateGettingStarted, generateFileTree, buildTree, generateArchitecture, displayDocumentation, App, switchTab, exportDocs, exportMarkdown, exportHTML, exportJSON, exportPDF, downloadFile, escapeHtml.
O original usava as bibliotecas ${comp.file}: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-gerador-de-texto-22-12-a.js` (era `ferramentas/gerador-de-texto-22-12-a.js`, 3 linhas)

```text
Crie js/75-gerador-de-texto-22-12-a.js. Ele faz: Gerador-de-Texto-22-12-A.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, anotar, lerT, gravarT, lerO, gravarO, novoId, agora, json.
Ele chamava estes endereços: http://127.0.0.1:7790/falar, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-gerador-relatorio.js` (era `ferramentas/gerador-relatorio.js`, 3 linhas)

```text
Crie js/80-gerador-relatorio.js. Ele faz: Gerador Relatório .html.
No app original ele tinha estas funções/partes: handleFile, getFileType, displayReport, filterFiles, viewFile, analyzeFile, downloadFile, downloadCurrentFile, copyCurrentFile, closeModal, exportReport, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-gerenciador-chaves.js` (era `ferramentas/gerenciador-chaves.js`, 3 linhas)

```text
Crie js/85-gerenciador-chaves.js. Ele faz: gerenciador-chaves.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, desligar, rol, aviso, b64, de64, chaveDe, ler, abrir.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-juntador-plus.js` (era `ferramentas/juntador-plus.js`, 3 linhas)

```text
Crie js/90-juntador-plus.js. Ele faz: juntador-plus.html.
No app original ele tinha estas funções/partes: esc, fmt, ICO, por, adicionar, render, log, pega, resolver, acha, b64, rola, opcoesCor, corrigir, semChiclete, diagnosticar, embutirPagina, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-juntador.js` (era `ferramentas/juntador.js`, 3 linhas)

```text
Crie js/91-juntador.js. Ele faz: juntador.html.
No app original ele tinha estas funções/partes: desligar, rol, esc, uid, toast, ext, lang, isTexto, bytesFmt, linhas, decode, pareceBinario, b64, unb64, inflate, lerZip, CRC, crc32.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-juntar-mds-2.js` (era `ferramentas/juntar-mds-2.js`, 3 linhas)

```text
Crie js/92-juntar-mds-2.js. Ele faz: Juntar-MDs (2).html.
No app original ele tinha estas funções/partes: aviso, ler, gravar, tema, ehMd, natural, carregarJSZip, receber, desenhar, ancora, juntar, nomeArq, copiarTexto, montarP.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-juntar-mds.js` (era `ferramentas/juntar-mds.js`, 3 linhas)

```text
Crie js/93-juntar-mds.js. Ele faz: Juntar-MDs.html.
No app original ele tinha estas funções/partes: aviso, ler, gravar, tema, ehMd, natural, carregarJSZip, receber, desenhar, ancora, juntar, nomeArq, copiarTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-laboratorio-html.js` (era `ferramentas/laboratorio-html.js`, 3 linhas)

```text
Crie js/94-laboratorio-html.js. Ele faz: laboratorio-html.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-leitor-md.js` (era `ferramentas/leitor-md.js`, 3 linhas)

```text
Crie js/95-leitor-md.js. Ele faz: leitor-md.html.
No app original ele tinha estas funções/partes: desligar, rol, ESC, mdHtml, inl, fechar, mostrar, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-leitor-universal.js` (era `ferramentas/leitor-universal.js`, 3 linhas)

```text
Crie js/96-leitor-universal.js. Ele faz: leitor-universal.html.
No app original ele tinha estas funções/partes: processFile, detectFormat, renderAll, renderAIStudio, renderMsg, renderChatGPT, renderMessages, renderGenericJSON, renderText, renderRaw, showTab, toggleConv, resetApp, esc, escJS, fmtDate, formatBytes, infoBox.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-limpa-ia-2.js` (era `ferramentas/limpa-ia-2.js`, 3 linhas)

```text
Crie js/97-limpa-ia-2.js. Ele faz: Limpa-IA (2).html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-limpa-ia.js` (era `ferramentas/limpa-ia.js`, 3 linhas)

```text
Crie js/98-limpa-ia.js. Ele faz: Limpa-IA.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-mapa.js` (era `ferramentas/mapa.js`, 3 linhas)

```text
Crie js/98-mapa.js. Ele faz: mapa.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, rola.
Ele chamava estes endereços: https://api.github.com, https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models?pageSize=200, https://api.anthropic.com/v1/models?limit=100, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-mapeador1-2.js` (era `ferramentas/mapeador1-2.js`, 3 linhas)

```text
Crie js/98-mapeador1-2.js. Ele faz: mapeador1 (2).html.
No app original ele tinha estas funções/partes: resizeCanvas, loadFiles, parseImports, resolveImportedBy, resolveImport, buildNodes, layoutGraph, simulateForce, draw, drawEdge, drawNode, getCanvasPos, getNodeAt, selectFile, updateInfoPanel, updateSidebar, updateStatus, togglePanel.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-mapeador2.js` (era `ferramentas/mapeador2.js`, 3 linhas)

```text
Crie js/98-mapeador2.js. Ele faz: mapeador2.html.
No app original ele tinha estas funções/partes: resizeCanvas, onDragOver, onDragLeave, onDrop, loadZip, processZip, shouldSkip, normPath, sleep, buildGraph, extractImports, resolveImport, classifyType, getColor, getRadius, layoutGraph, forceStep, applyGraph.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-meu-chat1.js` (era `ferramentas/meu-chat1.js`, 3 linhas)

```text
Crie js/98-meu-chat1.js. Ele faz: meu chat1.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, rola, abrir, req, loja, temFotos, semFotos, ligado, guardarSemInternet.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com/repos/, dados/x.json, docs/, https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/, http://127.0.0.1:, https://api.github.com, voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-meu-html.js` (era `ferramentas/meu-html.js`, 3 linhas)

```text
Crie js/98-meu-html.js. Ele faz: meu-html.html.
No app original ele tinha estas funções/partes: setupEventListeners, mudarPagina, carregarPagina, renderUpload, renderAnalise, renderEstrutura, renderTerminal, renderExportar, processarArquivos, processarArquivoSimples, processarZip, adicionarCodigoColado, analisarProjeto, gerarEstrutura, gerarComandosTerminal, exportarZip, exportarMarkdown, exportarJSON.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-montador-de-receita.js` (era `ferramentas/montador-de-receita.js`, 3 linhas)

```text
Crie js/98-montador-de-receita.js. Ele faz: Montador-de-Receita.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-montador-padroes.js` (era `ferramentas/montador-padroes.js`, 3 linhas)

```text
Crie js/98-montador-padroes.js. Ele faz: montador-padroes.html.
No app original ele tinha estas funções/partes: desligar, rol, esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-montador-receita.js` (era `ferramentas/montador-receita.js`, 3 linhas)

```text
Crie js/98-montador-receita.js. Ele faz: montador-receita.html.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-montador-universal.js` (era `ferramentas/montador-universal.js`, 3 linhas)

```text
Crie js/98-montador-universal.js. Ele faz: montador-universal.html.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-montador.js` (era `ferramentas/montador.js`, 3 linhas)

```text
Crie js/98-montador.js. Ele faz: montador.html.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-pwa-1bu.js` (era `ferramentas/pwa-1bu.js`, 3 linhas)

```text
Crie js/98-pwa-1bu.js. Ele faz: Pwa 1bu.html.
No app original ele tinha estas funções/partes: toggleProjectOptions, updateIconPreview, generateManifest, generateSW, generateHTML, generateIconBlob, downloadFile, downloadManifest, downloadSW, downloadHTML, generateAll, showOutput, showAlert.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-pwa-2-1.js` (era `ferramentas/pwa-2-1.js`, 3 linhas)

```text
Crie js/98-pwa-2-1.js. Ele faz: Pwa 2 (1).html.
No app original ele tinha estas funções/partes: mostrarToast, mudarAba, mostrarHistorico, fecharModal, API, Auth, carregarTemplate, gerarCodigoCustom, exemplo, corrigirCodigo, refatorarCodigo, validarCodigo, formatarCodigo, analisarCodigo, salvarArquivo, salvarHistorico, carregarHistorico, renderizarHistorico.
O original usava as bibliotecas express: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-raio-x-zip.js` (era `ferramentas/raio-x-zip.js`, 3 linhas)

```text
Crie js/98-raio-x-zip.js. Ele faz: raio-x-zip.html.
No app original ele tinha estas funções/partes: desligar, rol, fmtB, u16, bytes, indice, nome, dadosDe, tampar, CRC, crc32, zipar, raioX, status, visitar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-recorta-e-monta-21-12-a.js` (era `ferramentas/recorta-e-monta-21-12-a.js`, 3 linhas)

```text
Crie js/98-recorta-e-monta-21-12-a.js. Ele faz: Recorta-e-Monta-21-12-A.html.
No app original ele tinha estas funções/partes: aviso, salvarMont, carregarZip, fechaChave, pedacos, add, pintarProj, verArquivo, etiqueta, sugerido, levar, pintarMont, editar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-sk-v7.js` (era `ferramentas/sk-v7.js`, 3 linhas)

```text
Crie js/98-sk-v7.js. Ele faz: SK v7.html.
No app original ele tinha estas funções/partes: showLoader, hideLoader, performSearch, renderFileList, openFile, escapeHTML, saveCurrentFile, copyForMonica, exportProject.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-so1.js` (era `ferramentas/so1.js`, 3 linhas)

```text
Crie js/98-so1.js. Ele faz: so1.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, rola.
Ele chamava estes endereços: https://raw.githubusercontent.com/, /proxy/ia, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, http://127.0.0.1:11434/api/tags, https://api.github.com, dados/x.json, /pc/verificar, http://127.0.0.1:, /pc/preparar-exe. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-teste-porteiro-sk.js` (era `ferramentas/teste-porteiro-sk.js`, 3 linhas)

```text
Crie js/98-teste-porteiro-sk.js. Ele faz: Teste-Porteiro-SK.html.
No app original ele tinha estas funções/partes: cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, anotar, lerT, gravarT, lerO, gravarO, novoId, agora, json.
Ele chamava estes endereços: /api/settings/keys, /api/ai/process, /api/ementas, /api/export/docx. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-validador-codigo-e-api.js` (era `ferramentas/validador-codigo-e-api.js`, 3 linhas)

```text
Crie js/98-validador-codigo-e-api.js. Ele faz: Validador Código e Api.html.
No app original ele tinha estas funções/partes: handleFile, validateCode, detectAPIs, displayResults, switchTab, openApiTest, testAPI, analyzeResponse, closeApiModal, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-virar-app.js` (era `ferramentas/virar-app.js`, 3 linhas)

```text
Crie js/98-virar-app.js. Ele faz: virar-app.html.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-jszip-fonte.js` (era `lib/jszip-fonte.js`, 2 linhas)

```text
Crie js/98-jszip-fonte.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-montar.js` (era `montar.py`, 52 linhas)

```text
Crie js/98-montar.js. Ele faz: montar.py — monta o app a partir da receita.json (feita pelo 🧾 Montador de Receita) Uso (Termux ou PC), na pasta onde estão a receita.json e os HTML do projeto: python montar.py                 (lê receita.json daqui).
No app original ele tinha estas funções/partes: desligar, rol, aviso, esc, lista, manda, tenta, abrir, nota, entregar, modal, baixar, ler, externo, preparar, css.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-mapa-rotas.js` (era `ferramentas/mapa-rotas.js`, 3 linhas)

```text
Crie js/98-mapa-rotas.js. Ele faz: mapa-rotas.html.
No app original ele tinha estas funções/partes: desligar, rol, pintaTema, limparSegredos, juntar, mostrarArqs, normal, extrair, pegar, esc, situacao, montarMD, pintar, copiar, nomeArq, baixar.
No original isto era SERVIDOR com as rotas GET /api/x. Em HTML, troque por funções que guardam no aparelho (APP.guardar) ou que chamam a IA direto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/98-inicio.js` (era `index.html`, 140 linhas)

```text
Crie js/98-inicio.js. Ele faz: 10 limpo.
No app original ele tinha estas funções/partes: aviso, esc, lista, manda, tenta, abrir, nota, entregar, f0alimenta, modal, baixar.
Ele usa o que já foi criado em: js/98-jszip-fonte.js, js/98-so1.js, js/95-leitor-md.js, js/35-comparador.js, js/40-comunicacoes.js, js/10-aist.js, js/98-mapa-rotas.js, js/98-montador.js, js/98-meu-chat1.js, js/50-extrator-juridico.js, js/55-extrator-regras.js, js/98-pwa-1bu.js, js/98-meu-html.js, js/20-colecionador-receitas.js, js/30-comparador-versoes.js, js/91-juntador.js, js/98-montador-receita.js, js/98-montador-universal.js, js/93-juntar-mds.js, js/98-virar-app.js, js/98-limpa-ia.js, js/98-mapa.js, js/85-gerenciador-chaves.js, js/98-montador-padroes.js, js/65-fatiador-bom.js, js/90-juntador-plus.js, js/94-laboratorio-html.js, js/96-leitor-universal.js, js/98-montador-de-receita.js, js/98-recorta-e-monta-21-12-a.js, js/98-raio-x-zip.js, js/15-cesta-de-ideias-22-12-d.js, js/98-mapeador2.js, js/98-pwa-2-1.js, js/98-sk-v7.js, js/60-extrator-texto-3.js, js/45-corretor-automatico.js, js/70-gerador-de-documentacao-automa.js, js/98-validador-codigo-e-api.js, js/80-gerador-relatorio.js, js/98-mapeador1-2.js, js/25-comparador-juridico-profission.js, js/98-teste-porteiro-sk.js, js/92-juntar-mds-2.js, js/75-gerador-de-texto-22-12-a.js, js/97-limpa-ia-2.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 49 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-aist.js, js/15-cesta-de-ideias-22-12-d.js, js/20-colecionador-receitas.js, js/25-comparador-juridico-profission.js, js/30-comparador-versoes.js, js/35-comparador.js, js/40-comunicacoes.js, js/45-corretor-automatico.js, js/50-extrator-juridico.js, js/55-extrator-regras.js, js/60-extrator-texto-3.js, js/65-fatiador-bom.js, js/70-gerador-de-documentacao-automa.js, js/75-gerador-de-texto-22-12-a.js, js/80-gerador-relatorio.js, js/85-gerenciador-chaves.js, js/90-juntador-plus.js, js/91-juntador.js, js/92-juntar-mds-2.js, js/93-juntar-mds.js, js/94-laboratorio-html.js, js/95-leitor-md.js, js/96-leitor-universal.js, js/97-limpa-ia-2.js, js/98-limpa-ia.js, js/98-mapa.js, js/98-mapeador1-2.js, js/98-mapeador2.js, js/98-meu-chat1.js, js/98-meu-html.js, js/98-montador-de-receita.js, js/98-montador-padroes.js, js/98-montador-receita.js, js/98-montador-universal.js, js/98-montador.js, js/98-pwa-1bu.js, js/98-pwa-2-1.js, js/98-raio-x-zip.js, js/98-recorta-e-monta-21-12-a.js, js/98-sk-v7.js, js/98-so1.js, js/98-teste-porteiro-sk.js, js/98-validador-codigo-e-api.js, js/98-virar-app.js, js/98-jszip-fonte.js, js/98-montar.js, js/98-mapa-rotas.js, js/98-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
