# Portafolio · Daniel Rodriguez

Portafolio personal bilingüe (ES/EN) construido con React, sin dependencias de UI externas.
Todo el contenido —experiencia, proyectos, logros— sale del CV y de los repositorios propios.

## Correr el proyecto

```bash
npm start     # desarrollo en http://localhost:3000
npm test      # tests
npm run build # build de producción en /build
```

## Estructura

```
src/
  App.js                    Layout, tema claro/oscuro y montaje de secciones
  App.css                   Todo el diseño (variables CSS, responsive, print)
  i18n/
    content.js              ÚNICA fuente de contenido: textos ES/EN + metadatos
    LanguageContext.js      Estado del idioma, persistido en localStorage
  hooks/useReveal.js        Animación al hacer scroll + sección activa del nav
  components/
    Nav.js Hero.js About.js Skills.js Experience.js
    Projects.js Achievements.js Contact.js Footer.js
    Section.js              Envoltura común de sección
    Icons.js                Iconos SVG inline
public/
  CV_Daniel_Rodriguez.pdf   El PDF que descargan los botones "Descargar CV"
```

## Cómo editar el contenido

Casi todo se cambia en un solo archivo: **`src/i18n/content.js`**.

- **Datos de contacto y links** → objeto `profile` (arriba del archivo).
- **Agregar un proyecto** → añade una entrada en `projectsMeta` (id, `category`, `tags`,
  `repo`, `featured`, `accent` de `a` a `d`) y luego el texto en
  `content.es.projects.items.<id>` y `content.en.projects.items.<id>`.
- **Agregar un trabajo** → una entrada en `experienceMeta` más el texto en
  `content.<idioma>.experience.items.<id>`.
- **Skills** → arreglo `skillGroups`.
- Los `id` deben coincidir entre metadatos y textos; si falta uno de los dos, esa
  tarjeta no se renderiza.

Para actualizar el CV descargable, reemplaza `public/CV_Daniel_Rodriguez.pdf`.

## Publicar en GitHub Pages

1. Agrega a `package.json`:
   `"homepage": "https://UNIngenier0.github.io/Portfolio"`
2. `npm install --save-dev gh-pages`
3. Agrega los scripts `"predeploy": "npm run build"` y `"deploy": "gh-pages -d build"`.
4. `npm run deploy`

Alternativas sin configuración extra: subir la carpeta `build/` a Netlify o Vercel.
