# 📋 Plano do projeto: 10-limpo (2)

_Gerado em 01/01/2027, 11:30:28 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 76 |
| Linhas | 1.156 |
| Telas/páginas | 1 |
| Rotas do backend | 2 |
| Chamadas do app | 9 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 6 |

**Linguagens:** JavaScript (52), Imagem (15), Imagem SVG (2), JSON (2), Ícone (1), Outros (1), HTML (1), Markdown (1), Python (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 16 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🖥️ O projeto tem backend próprio: para funcionar fora da Replit ele precisa ficar ligado num servidor (Render, Railway, Vercel) ou virar funções
3. 🔐 Criar um .env.example com: DADOS_EM, LOCALAPPDATA, PONTE_BASE, PONTE_CODIGO, PONTE_PORTA, TESTE_SAIR (os valores você coloca no servidor, nunca no código)
4. 📝 Criar um README.md explicando como rodar
5. 🚫 Criar .gitignore (não mandar node_modules ao GitHub)

## 🚀 Por onde começa
- `index.html`

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `index.html` | index.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| USE | `/api` | ferramentas/comparador.js |
| GET | `/api/x` | ferramentas/mapa-rotas.js |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| GET | `/api/data` | ferramentas/corretor-automatico.js |
| POST | `/chat/completions` | ferramentas/extrator-juridico.js |
| GET | `/proxy/ia` | ferramentas/meu-chat1.js |
| GET | `/pc/verificar` | ferramentas/so1.js |
| POST | `/pc/preparar-exe` | ferramentas/so1.js |
| POST | `/api/settings/keys` | ferramentas/teste-porteiro-sk.js |
| POST | `/api/ai/process` | ferramentas/teste-porteiro-sk.js |
| POST | `/api/ementas` | ferramentas/teste-porteiro-sk.js |
| POST | `/api/export/docx` | ferramentas/teste-porteiro-sk.js |

## 🔌 O que falta no backend
✅ Tudo que o app chama tem rota no projeto (ou o app não usa servidor).

## 💤 Rotas que o app não usa
- GET `/api/x` — ferramentas/mapa-rotas.js

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `DADOS_EM`
- `LOCALAPPDATA`
- `PONTE_BASE`
- `PONTE_CODIGO`
- `PONTE_PORTA`
- `TESTE_SAIR`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- api.openai.com
- api.groq.com
- openrouter.ai
- generativelanguage.googleapis.com
- api.anthropic.com
- console.groq.com
- platform.openai.com
- console.anthropic.com

## 🌐 Serviços de fora que ele acessa
- abcdxyz.supabase.co
- aistudio.google.com
- api-dashboard.search.brave.com
- api-publica.datajud.cnj.jus.br
- api.allorigins.win
- api.anthropic.com
- api.codetabs.com
- api.cors.lol
- api.deepseek.com
- api.exemplo.com
- api.github.com
- api.groq.com
- api.mistral.ai
- api.openai.com
- api.perplexity.ai
- api.search.brave.com
- api.tavily.com
- api.together.xyz
- api.x.ai
- app.tavily.com
- calculadorajuridica.com.br
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- comunicaapi.pje.jus.br
- console.anthropic.com
- console.groq.com
- corsproxy.io
- dev.to
- discuss.ai.google.dev
- esaj.tjsp.jus.br
- esm.sh
- extrator-juridico.app
- generativelanguage.googleapis.com
- git-scm.com
- github.com
- google.serper.dev
- html.duckduckgo.com
- laboratorio-html.local
- meu.inss.gov.br
- meuchat.local
- monica.im
- nodejs.org
- ollama.com
- openapi.monica.im
- openrouter.ai
- platform.deepseek.com
- platform.monica.im
- platform.openai.com
- portal.stf.jus.br
- portal.tcu.gov.br
- portal.trt3.jus.br
- previdenciario.com.br
- pt.wikipedia.org
- r.jina.ai
- raw.github.com
- raw.githubusercontent.com
- serper.dev
- shskwmhqxvkvsjifnyry.supabase.co
- site.com.br
- stuartk.com
- stuk.github.io
- supabase.com
- translate.googleapis.com
- unpkg.com
- wa.me
- www.calculojuridico.com.br
- www.gov.br
- www.jusbrasil.com.br
- www.perplexity.ai
- www.planalto.gov.br
- www.stj.jus.br
- www.tjmg.jus.br
- www.trt3.jus.br
- xxxx.supabase.co

## 🧹 Arquivos com coisa da Replit
- ferramentas/aist.js
- ferramentas/comparador-juridico-profissional-v2-0.js
- ferramentas/comparador.js
- ferramentas/corretor-automatico.js
- ferramentas/gerador-de-documentacao-automatico.js
- ferramentas/gerador-de-texto-22-12-a.js
- ferramentas/gerador-relatorio.js
- ferramentas/laboratorio-html.js
- ferramentas/mapa.js
- ferramentas/meu-chat1.js
- ferramentas/raio-x-zip.js
- ferramentas/sk-v7.js
- ferramentas/so1.js
- ferramentas/teste-porteiro-sk.js
- ferramentas/validador-codigo-e-api.js
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 6 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 ferramentas/
│  ├─ aist.js
│  ├─ cesta-de-ideias-22-12-d.js
│  ├─ colecionador-receitas.js
│  ├─ comparador-juridico-profissional-v2-0.js
│  ├─ comparador-versoes.js
│  ├─ comparador.js
│  ├─ comunicacoes.js
│  ├─ corretor-automatico.js
│  ├─ extrator-juridico.js
│  ├─ extrator-regras.js
│  ├─ extrator-texto-3.js
│  ├─ fatiador-bom.js
│  ├─ gerador-de-documentacao-automatico.js
│  ├─ gerador-de-texto-22-12-a.js
│  ├─ gerador-relatorio.js
│  ├─ gerenciador-chaves.js
│  ├─ juntador-plus.js
│  ├─ juntador.js
│  ├─ juntar-mds-2.js
│  ├─ juntar-mds.js
│  ├─ laboratorio-1.js
│  ├─ laboratorio-html.js
│  ├─ leitor-md.js
│  ├─ leitor-universal.js
│  ├─ limpa-ia-2.js
│  ├─ limpa-ia.js
│  ├─ mapa-rotas.js
│  ├─ mapa.js
│  ├─ mapeador1-2.js
│  ├─ mapeador2.js
│  ├─ meu-chat1.js
│  ├─ meu-html.js
│  ├─ minisk1.js
│  ├─ montador-de-receita.js
│  ├─ montador-padroes.js
│  ├─ montador-receita.js
│  ├─ montador-universal.js
│  ├─ montador.js
│  ├─ ordem.txt
│  ├─ pwa-1bu.js
│  ├─ pwa-2-1.js
│  ├─ raio-x-zip.js
│  ├─ recorta-e-monta-21-12-a.js
│  ├─ sk-juridico-um-arquivo-10-12-x.js
│  ├─ sk-v7.js
│  ├─ so1.js
│  ├─ teste-porteiro-sk.js
│  ├─ validador-codigo-e-api.js
│  └─ virar-app.js
├─ 📁 icons/
│  ├─ apple-touch-icon.png
│  ├─ icon-128.png
│  ├─ icon-144.png
│  ├─ icon-152.png
│  ├─ icon-16.png
│  ├─ icon-180.png
│  ├─ icon-192.png
│  ├─ icon-32.png
│  ├─ icon-384.png
│  ├─ icon-48.png
│  ├─ icon-512.png
│  ├─ icon-72.png
│  ├─ icon-96.png
│  ├─ icon.svg
│  ├─ maskable-192.png
│  ├─ maskable-512.png
│  └─ maskable.svg
├─ 📁 lib/
│  ├─ jszip-fonte.js
│  └─ jszip.min.js
├─ favicon.ico
├─ index.html
├─ LEIA-ME.md
├─ manifest.json
├─ montar.py
├─ receita.json
├─ service-worker.js
└─ sw.js
```
