# De: Steban Muñoz Gallego

# Portafolio personal

Sitio de una sola página para presentar tu perfil, servicios, proyectos, experiencia y contacto.
Está hecho con HTML, CSS y JavaScript puro: **no necesita instalar nada** para funcionar.

---

## 1. Abrirlo en IntelliJ IDEA

1. Abre IntelliJ IDEA.
2. `File` → `Open…` (o `Open Folder`).
3. Selecciona esta carpeta:

   ```
   /home/stebanmg/Projects/portfolio
   ```

4. Cuando pregunte, elige **Trust Project**.
5. En el panel de la izquierda verás `contenido.js`: ese es el archivo que vas a editar.

> El proyecto ya incluye la configuración de IntelliJ (`.idea/`) y un `.editorconfig`
> con UTF-8 y sangría de 2 espacios, así que los acentos y las tildes se guardan bien.

---

## 2. Dónde pongo mi información

**Todo el texto editable está en un solo archivo:**

```
contenido.js
```

Ábrelo y reemplaza lo que está entre comillas. Cada bloque tiene un comentario que
explica qué es. Este es el mapa:

| Sección de la página | Campo en `contenido.js` | Qué escribir |
|---|---|---|
| Barra superior y hero | `perfil` | Nombre, apellido, rol, frase, ubicación, correo |
| Foto y redes | `perfil.foto`, `perfil.redes` | Ruta de la foto y tus enlaces |
| Cifras del hero | `perfil.stats` | Años, proyectos, tecnologías… |
| Cinta animada | `marquesina` | Palabras clave que se desplazan |
| Sobre mí | `sobreMi.parrafos` y `sobreMi.datos` | Tu historia y tu ficha rápida |
| Servicios | `servicios` | En qué puedes ayudar |
| Proyectos | `proyectos` | Tarjetas con descripción, etiquetas y enlaces |
| Experiencia | `experiencia` | Puestos, fechas y logros |
| Habilidades | `habilidades` | Grupos con nombre y nivel (0–100) |
| Formación | `educacion` y `certificaciones` | Estudios y cursos |
| Testimonios | `testimonios` | Recomendaciones (deja `[]` para ocultar la sección) |
| Contacto | `contacto` | Título, texto y nota del formulario |

### Lo mínimo que deberías cambiar

- [ ] `perfil.nombre` y `perfil.apellido`
- [ ] `perfil.rol` y `perfil.frase`
- [ ] `perfil.email` (ahora es `hola@tudominio.com`)
- [ ] `perfil.ubicacion`
- [ ] `perfil.redes` → tus enlaces reales de GitHub, LinkedIn, etc.
- [ ] Los proyectos, la experiencia y la educación de ejemplo
- [ ] La foto (ver abajo)

> **Importante:** los proyectos, la experiencia, la educación y las cifras que vienen
> cargados son **ejemplos** para que veas el diseño. Cámbialos por los tuyos antes de
> publicar el sitio.

---

## 3. Cambiar tu foto

La foto actual está en:

```
assets/img/perfil.jpg
```

Tienes dos opciones:

1. **Reemplazar el archivo** manteniendo el mismo nombre (`perfil.jpg`). Sirve una foto
   vertical, idealmente en proporción **4:5** (por ejemplo 960 × 1200 px).
2. **Usar otro nombre**: guarda tu imagen en `assets/img/` y cambia esta línea:

   ```js
   foto: "assets/img/perfil.jpg",
   ```

El texto alternativo de la imagen se genera solo con tu nombre.

---

## 4. Añadir tu CV

1. Copia tu CV en PDF dentro de la carpeta, por ejemplo:

   ```
   assets/cv.pdf
   ```

2. En `contenido.js` escribe la ruta:

   ```js
   cv: "assets/cv.pdf",
   ```

Si lo dejas vacío (`""`), el botón «Descargar CV» simplemente no aparece.

---

## 5. Ver el sitio mientras editas

**Opción rápida:** abre `index.html` en el navegador (doble clic o botón derecho →
`Open in Browser`). Todo funciona sin servidor.

**Opción recomendada (recarga más cómoda):**

- En IntelliJ, abre `package.json` y pulsa el ▶ que aparece al lado de `"dev"`.
- O en la terminal, dentro de la carpeta:

  ```bash
  npm run dev
  ```

- Luego abre <http://localhost:5173>.

Después de guardar un cambio, recarga el navegador con `Ctrl + Shift + R` para saltarte
la caché.

---

## 6. Publicarlo gratis

El sitio es estático, así que puedes subirlo a cualquiera de estos servicios:

- **Netlify Drop** — <https://app.netlify.com/drop>: arrastra la carpeta completa y listo.
- **GitHub Pages** — sube el proyecto a un repositorio y activa
  `Settings` → `Pages` → `Deploy from a branch` → rama `main`, carpeta `/ (root)`.
- **Vercel** — importa el repositorio y publica sin configuración adicional.

Antes de publicar, revisa que no queden enlaces de ejemplo como
`https://github.com/tu-usuario` ni el correo `hola@tudominio.com`.

---

## 7. Estructura del proyecto

```
portfolio/
├── index.html              Estructura de la página e iconos SVG
├── contenido.js            ← TU INFORMACIÓN (edita solo este archivo)
├── package.json            Script para levantar un servidor local
├── assets/
│   ├── css/estilos.css     Diseño, colores, animaciones y responsive
│   ├── js/app.js           Lógica: renderiza el contenido y el formulario
│   └── img/perfil.jpg      Tu foto
└── README.md               Esta guía
```

---

## 8. Detalles técnicos

- **SweetAlert2** se carga desde CDN (`cdn.jsdelivr.net`) y se usa para los avisos del
  formulario y el botón de copiar correo. Si no hay internet, el sitio sigue funcionando
  y los avisos caen en un `alert()` normal.
- **Tipografías** (Space Grotesk, Inter y JetBrains Mono) también vienen de Google Fonts.
  Sin internet se usan las fuentes del sistema.
- **Tema claro/oscuro**: botón en la barra superior; se guarda en `localStorage`.
- **Formulario**: por defecto abre tu aplicación de correo. Si quieres recibir mensajes
  sin salir de la página, crea un formulario gratis en <https://formspree.io> y pega la
  URL en `contacto.endpoint`.
- **Accesibilidad**: navegación por teclado, enlace «saltar al contenido», textos
  alternativos y respeto por `prefers-reduced-motion`.

---

## 9. Personalizar colores

Abre `assets/css/estilos.css` y cambia las variables del inicio:

```css
html[data-tema="oscuro"] {
  --acento: #c9f75a;   /* color principal (lima) */
  --fondo: #08090b;    /* fondo */
}
```

Con eso cambia el acento de todo el sitio (botones, títulos, barras, iconos).
# portafolio
