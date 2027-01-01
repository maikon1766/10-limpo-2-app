// service-worker.js — gerado pelo Mini SK em 01/01/2027, 11:30:16
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-10-limpo-';
const CACHE = PREFIXO + 'myd3avw4';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./favicon.ico",
  "./ferramentas/aist.js",
  "./ferramentas/cesta-de-ideias-22-12-d.js",
  "./ferramentas/colecionador-receitas.js",
  "./ferramentas/comparador-juridico-profissional-v2-0.js",
  "./ferramentas/comparador-versoes.js",
  "./ferramentas/comparador.js",
  "./ferramentas/comunicacoes.js",
  "./ferramentas/corretor-automatico.js",
  "./ferramentas/extrator-juridico.js",
  "./ferramentas/extrator-regras.js",
  "./ferramentas/extrator-texto-3.js",
  "./ferramentas/fatiador-bom.js",
  "./ferramentas/gerador-de-documentacao-automatico.js",
  "./ferramentas/gerador-de-texto-22-12-a.js",
  "./ferramentas/gerador-relatorio.js",
  "./ferramentas/gerenciador-chaves.js",
  "./ferramentas/juntador-plus.js",
  "./ferramentas/juntador.js",
  "./ferramentas/juntar-mds-2.js",
  "./ferramentas/juntar-mds.js",
  "./ferramentas/laboratorio-1.js",
  "./ferramentas/laboratorio-html.js",
  "./ferramentas/leitor-md.js",
  "./ferramentas/leitor-universal.js",
  "./ferramentas/limpa-ia-2.js",
  "./ferramentas/limpa-ia.js",
  "./ferramentas/mapa-rotas.js",
  "./ferramentas/mapa.js",
  "./ferramentas/mapeador1-2.js",
  "./ferramentas/mapeador2.js",
  "./ferramentas/meu-chat1.js",
  "./ferramentas/meu-html.js",
  "./ferramentas/montador-de-receita.js",
  "./ferramentas/montador-padroes.js",
  "./ferramentas/montador-receita.js",
  "./ferramentas/montador-universal.js",
  "./ferramentas/montador.js",
  "./ferramentas/ordem.txt",
  "./ferramentas/pwa-1bu.js",
  "./ferramentas/pwa-2-1.js",
  "./ferramentas/raio-x-zip.js",
  "./ferramentas/recorta-e-monta-21-12-a.js",
  "./ferramentas/sk-juridico-um-arquivo-10-12-x.js",
  "./ferramentas/sk-v7.js",
  "./ferramentas/so1.js",
  "./ferramentas/teste-porteiro-sk.js",
  "./ferramentas/validador-codigo-e-api.js",
  "./ferramentas/virar-app.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./LEIA-ME.md",
  "./lib/jszip-fonte.js",
  "./lib/jszip.min.js",
  "./manifest.json",
  "./montar.py",
  "./receita.json",
  "./sw.js"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
