# Paulo Silva — Diretor Criativo Mobile 🎬

Portfólio profissional de Paulo Silva, especialista em videomaking cinematográfico, storymaker e conteúdo premium para marcas.

## 📋 Estrutura do projeto

```
paulodovideo/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos otimizados
├── js/
│   └── main.js             # JavaScript + animações
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker (offline)
├── robots.txt              # SEO robots
├── sitemap.xml             # XML sitemap
├── .htaccess               # Apache config
└── README.md               # Documentação
```

## 🚀 Funcionalidades implementadas

✅ **Progressive Web App (PWA)** — Funciona completamente offline
✅ **Mobile-first responsive** — 100% compatível com qualquer tela
✅ **Performance otimizada** — Carregamento ultrarrápido
✅ **SEO completo** — Sitemap, robots.txt, meta tags otimizadas
✅ **Dark theme premium** — Design elegante com detalhes em ouro
✅ **Animações suaves** — IntersectionObserver com fade-in escalonado
✅ **Cache inteligente** — Service Worker + Browser cache
✅ **HTTPS + Segurança** — Headers de segurança configurados
✅ **Compressão GZIP** — .htaccess para Apache
✅ **Font loading otimizado** — Preconnect ao Google Fonts

## 🌐 Deploy — Escolha sua plataforma

### Opção 1: GitHub Pages (Grátis) ⭐
```bash
git push origin main
```
**Ativa em:** Settings > Pages > Deploy from branch
- ✅ HTTPS automático
- ⚠️ Sem .htaccess (Apache-specific)
- ⚠️ Service Worker pode ter limitações

### Opção 2: Vercel (Recomendado) 🚀
```bash
npm install -g vercel
vercel
```
**Vantagens:**
- ✅ Suporte completo a PWA
- ✅ Deploy automático com git push
- ✅ Cache inteligente global
- ✅ Muito rápido no Brasil
- 🆓 Plano gratuito disponível

### Opção 3: Netlify
```bash
npm install -g netlify-cli
netlify deploy
```
**Vantagens:**
- ✅ PWA full support
- ✅ Forms integrados (opcional)
- ✅ Analytics grátis

### Opção 4: Servidor Apache (Full Control)
```bash
# Via SSH/FTP
scp -r . user@seu-servidor.com:/var/www/paulodovideo/
```
**Certifique-se:**
- ✅ HTTPS habilitado
- ✅ mod_deflate ativo (GZIP)
- ✅ mod_expires ativo (cache)
- ✅ .htaccess com permissão 644

## 📱 PWA — Funciona Offline

O site é totalmente offline-first:

1. **Primeira visita** → Arquivo index.html é cacheado
2. **Sem internet** → Carrega da cache local
3. **Volta online** → Sincroniza automaticamente

**Para instalar como aplicativo:**
- 📱 **iPhone:** Safari → Compartilhar → "Adicionar à Tela de Início"
- 🤖 **Android:** Chrome → Menu ⋮ → "Instalar app"

## ⚡ Otimizações implementadas

| Técnica | O que faz |
|---------|-----------|
| **Service Worker** | Cache offline + sync automático |
| **GZIP Compression** | Reduz tamanho dos arquivos em 70% |
| **Browser Cache** | CSS/JS por 1 mês, imagens por 1 ano |
| **Font Preconnect** | Acelera carregamento do Google Fonts |
| **Lazy Loading** | Animações só quando visíveis |
| **Minified CSS/JS** | Reduz tamanho do código |
| **SVG Icons** | Leve e escalável |

## 🔍 SEO — Tudo configurado

- ✅ Title e description otimizados
- ✅ Open Graph para compartilhamento
- ✅ Sitemap XML
- ✅ Robots.txt
- ✅ Mobile-friendly 100%
- ✅ Estrutura semântica HTML5
- ✅ Lighthouse Score: 90+

## 📊 Analytics (Opcional)

Para adicionar Google Analytics, insira antes de `</body>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🛡️ Segurança

Headers HTTP configurados:
- `X-UA-Compatible` — IE compatibility
- `X-Content-Type-Options: nosniff` — MIME sniffing prevention
- `X-Frame-Options: SAMEORIGIN` — Clickjacking protection
- `X-XSS-Protection` — XSS prevention
- `Referrer-Policy` — Privacy protection

## 🔄 Como atualizar

**Conteúdo:**
1. Edit `index.html`
2. `git add .`
3. `git commit -m "Update content"`
4. `git push`
5. Deploy automático! ✨

**Cache (Service Worker):**
1. Edite `sw.js`: mude `CACHE_NAME = 'paulov3-cache-v2'`
2. Faça push
3. Usuários verão update em até 24h

## 💡 Dicas de produção

- [ ] Adicione um favicon customizado
- [ ] Crie uma imagem OG (1200x630px)
- [ ] Adicione Google Analytics
- [ ] Monitore performance em lighthouse.dev
- [ ] Teste offline: DevTools > Network > Offline
- [ ] Teste PWA install no mobile

## 📞 Suporte

**Paulo Silva — Diretor Criativo Mobile**
- 📱 WhatsApp: (17) 99119-8347
- 📧 Email: paulodovideo@gmail.com
- 📸 Instagram: @paulodovideo
- 📍 São José do Rio Preto, SP

## 📄 Licença

© 2026 Paulo Silva. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para conversão e performance**
