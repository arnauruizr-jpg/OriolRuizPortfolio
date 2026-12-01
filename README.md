# La casa d'Oriol · Oriol Ruiz

Portafolis personal i professional d'**Oriol Ruiz**, tècnic d'Integració Social amb formació en Antropologia Social i Cultural.

La web és una masia catalana il·lustrada que fa de sistema de navegació: l'exterior, el rebedor i tres estances (l'habitació, el despatx i el jardí), més una vista professional ràpida i imprimible. Està en **català** (predeterminat) i **castellà**.

URL prevista: <https://arnauruizr-jpg.github.io/OriolRuizPortfolio/>

## Tecnologies

- React 19 + TypeScript + Vite
- GSAP per a les animacions de càmera (porta, rebedor, carpetes)
- Il·lustracions SVG fetes amb codi (`src/art/`), per capes, sense imatges externes
- CSS modern (View Transitions, `prefers-reduced-motion`, impressió)
- Tipografies autoallotjades: Cormorant Garamond i Manrope (`@fontsource-variable`)
- Pre-renderització estàtica de totes les rutes (SEO, metadades per idioma, sense errors 404 en recarregar)

No hi ha analítica, galetes de seguiment ni serveis de pagament.

## Instal·lació i ús

```bash
npm install
npm run dev        # http://localhost:5173/OriolRuizPortfolio/
npm run build      # genera dist/ (una carpeta index.html per ruta i idioma)
npm run preview    # serveix dist/
```

Requisits: Node 20 o superior.

## Estructura

```
src/
  art/          Il·lustracions SVG de cada espai (exterior, rebedor, habitació, despatx, jardí)
  components/   Capçalera, peu, enllaços, objectes interactius
  content/      TOTS els textos i dades (ca.ts, es.ts, shared.ts)
  experiences/  Expedients, línia del temps i mapa de competències
  navigation/   Rutes, plànol de la casa
  rooms/        Una pàgina per estança
  styles/       Sistema de disseny (colors, tipografia, transicions)
scripts/prerender-routes.mjs   Genera l'HTML estàtic, sitemap.xml i robots.txt
public/         Favicon, imatge de previsualització i recursos estàtics
```

## Com modificar els continguts

Tots els textos són a `src/content/`:

- `ca.ts` i `es.ts`: textos en cada idioma (mateixes claus a tots dos fitxers).
- `shared.ts`: dades que no depenen de l'idioma (dates, competències de cada experiència, contacte, CV, retrat, jardí).

### Afegir una experiència professional
1. A `shared.ts`, afegir un element a `EXPERIENCES` (id, `start`, `end` o `null`, `weight`, competències).
2. Afegir el tipus d'id a `ExperienceId` (`types.ts`).
3. Afegir-ne els textos a `experiences` de `ca.ts` i `es.ts` (inclòs el `slug` de la URL).
4. Opcional: posició de la carpeta a `src/experiences/Folders.tsx` i un disseny propi a `Dossier.tsx`.

### Fotografies
Desar-les a `public/assets/fotografies/` i indicar el retrat a `PORTRAIT` (`shared.ts`), per exemple `'assets/fotografies/oriol.jpg'`. Fer servir JPG/WebP optimitzats (màx. ~1600 px). Només fotos autoritzades; mai imatges identificables de menors.

### Contacte
Omplir `CONTACT_CHANNELS` a `shared.ts`. Mentre estigui buit, la web no mostra cap enllaç de contacte ni la carta del rebedor.

### Currículum
Desar el PDF autoritzat a `public/cv/` i indicar-ne la ruta a `CV_FILE`. Apareixeran els botons de descàrrega (perfil, despatx, plànol, capçalera). **No** publicar mai el document de treball original.

### Jardí (aficions)
Afegir punts a `GARDEN_ITEMS` (`shared.ts`) amb el text en tots dos idiomes i la posició sobre la il·lustració.

### Idiomes
L'idioma predeterminat és `DEFAULT_LANG` a `types.ts`. Les rutes de cada idioma es defineixen a `slugs` de cada fitxer d'idioma. El selector CAT / ES manté l'estança i la posició i recorda la preferència.

## Publicació (GitHub Pages)

Cada `push` a `main` executa `.github/workflows/deploy.yml`, que compila i publica `dist/`.
Configuració única: *Settings → Pages → Build and deployment → Source: GitHub Actions*.

La ruta base és `/OriolRuizPortfolio/` (`vite.config.ts`). Les URL absolutes per a SEO són a `SITE_URL` (`src/content/shared.ts`).

### Domini propi (futur)
1. Configurar el domini a *Settings → Pages → Custom domain* i afegir `public/CNAME`.
2. Compilar amb `SITE_BASE=/` (o canviar `BASE` a `vite.config.ts`) i actualitzar `SITE_URL` i les URL de `index.html`.

### Transferir el repositori a l'Oriol
*Settings → Transfer ownership*. La URL pública passaria a ser `https://<usuari>.github.io/oriol-portfolio/`: cal actualitzar `SITE_URL`, les URL d'`index.html` i tornar a activar Pages.

## Manteniment

- `npm outdated` / `npm update` per actualitzar dependències; després `npm run build` per comprovar-ho.
- Problemes habituals: si una pàgina interna dona 404, comprovar que la ruta existeix a `allRoutes()` (`src/utils/routes.ts`); si no es veuen els estils, revisar la ruta base.

## Privacitat

El repositori és públic. No s'hi ha de pujar documentació privada, dades de contacte no autoritzades, la data de naixement completa ni informació de persones ateses. Vegeu `.gitignore`.

## Llicències

Codi i il·lustracions: © Oriol Ruiz. Tipografies Cormorant Garamond i Manrope: SIL Open Font License 1.1. React, Vite i GSAP: llicències dels seus autors.

## Il·lustracions (baked)

Les escenes són SVG procedurals (`src/art/*`) amb textures (pedra, calç, fusta, teula) que es **precompilen a WebP**
amb `npm run bake` (Playwright + sharp) i es desen a `public/assets/`. Si canvies una il·lustració, torna a executar
`npm run bake` i fes commit de les imatges resultants.

### Fotografies de les estances
Des de la ronda 3 les escenes (`public/assets/exterior/photo.webp`, `hall/`, `rooms/`) són imatges generades amb IA
(1600×1000, 16:10). Les zones pulsables són a `src/art/hotspots.ts` (cal reajustar-les si es canvia una imatge).
