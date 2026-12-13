# Taís Finamor Arquitetura — site

Site estático (HTML, CSS e JS puro, sem build) do escritório Taís Finamor Arquitetura, Santiago/RS.

```
index.html      página única
css/style.css   estilos
js/main.js      projetos, galeria, animações e links de WhatsApp
img/            fotos (WebP + JPG de fallback) e logo
```

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar na Vercel

1. Suba este repositório para o GitHub.
2. Na Vercel: **Add New → Project**, importe o repositório.
3. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
4. **Deploy**. Cada `git push` na `main` publica uma nova versão.

Os projetos, serviços e etapas ficam nos arrays `P`, `S` e `T` no início de `js/main.js`. O número do WhatsApp fica em `WA`.
