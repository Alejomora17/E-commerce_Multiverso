# Fundación Multiverso — sitio web

Versión de lanzamiento: **Inicio** (quiénes somos, misión, visión, inspiración y fundadores) y **Donaciones** (datos de la cuenta bancaria).
La tienda (catálogo, carrito, checkout) y el backend siguen en el repo, pero están ocultos por ahora.

## Cambiar textos y fotos
1. Todo el contenido está en `client/src/data/siteContent.js`. Reemplaza cada texto que dice `[PENDIENTE]`.
2. Copia las fotos en `client/public/images/` con estos nombres (o cambia la ruta en el archivo):
   - `nino-1.jpg`, `nino-2.jpg`
   - `fundador-1.jpg`, `fundador-2.jpg`, `fundador-3.jpg`
3. El logo va en `client/public/logo-multiverso.png`.

Recomendado: fotos en JPG de menos de 500 KB (puedes comprimirlas en squoosh.app).

## Correr en local
```bash
cd client
npm install
npm run dev
```

## Publicar (Vercel, gratis)
1. Entra a vercel.com con tu cuenta de GitHub → **Add New → Project** → importa `E-commerce_Multiverso`.
2. En **Root Directory** elige `client`. Vercel detecta Vite solo (build `npm run build`, output `dist`).
3. **Deploy**. Cada `git push` a `main` vuelve a publicar automáticamente.

También funciona en Netlify (base directory `client`, publish `client/dist`); el archivo `public/_redirects` ya está incluido.
No se necesita el backend ni base de datos para esta versión.
