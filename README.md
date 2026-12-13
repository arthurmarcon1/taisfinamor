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

**Depois do primeiro deploy:** o `index.html` aponta o compartilhamento (Open Graph) para
`https://taisfinamor.vercel.app`. Se a Vercel der outro endereço, ou quando houver domínio próprio,
troque esse endereço nas linhas `canonical`, `og:url` e `og:image` do `<head>`.

## Editar conteúdo

- **Projetos:** o card fica no `index.html` (seção `#projetos`); as fotos e o texto da galeria ficam no array `P` em `js/main.js` (mesmo `id`).
- **Fotos novas:** coloque o `.jpg` em `img/` e gere também o `.webp` (ex.: `cwebp -q 78 foto.jpg -o foto.webp` ou squoosh.app).
- **WhatsApp:** os links `wa.me/5555999069167?text=...` estão direto no HTML.
