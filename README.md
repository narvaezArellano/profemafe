# Profe Mafe - Clases Particulares a Domicilio

Sitio web profesional y dinámico para ofrecer clases particulares a domicilio de **Química, Física y Matemáticas**, incluyendo refuerzos académicos, nivelaciones escolares, preparación para exámenes y evaluaciones, explicación de temas, solución guiada de ejercicios y acompañamiento en tareas para colegios.

## Estructura del proyecto

```text
clases-ciencias-domicilio/
├── index.html
├── .nojekyll
├── .gitignore
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── hero-tutoring.jpg
        ├── subject-quimica.jpg
        ├── subject-fisica.jpg
        └── subject-matematicas.jpg
```

## Características principales

- Diseño editorial moderno sin emojis, utilizando iconografía vectorial SVG.
- Animación científica sutil en el encabezado, barra de progreso de lectura, efectos de aparición al hacer scroll y paralaje suave.
- Explorador interactivo por asignatura (Química, Física y Matemáticas) con temarios detallados.
- Configurador interactivo de clase a domicilio que construye un mensaje personalizado y dirige directamente a WhatsApp.
- Botón flotante de WhatsApp siempre accesible y diseño adaptable a celulares, tabletas y computadores.
- Proyecto 100% estático con rutas relativas: listo para subir directamente a GitHub y publicar en GitHub Pages sin pasos de compilación.

## Cómo subir a GitHub y publicar con GitHub Pages

### Opción 1: Subir carpetas directamente desde el navegador en GitHub

1. Crea un repositorio nuevo y público en GitHub.
2. Haz clic en **Add file > Upload files**.
3. Arrastra todos los archivos y carpetas dentro de `clases-ciencias-domicilio` (`index.html`, `css`, `js`, `assets`, `.nojekyll`, `README.md`).
4. Guarda los cambios con **Commit changes**.
5. Ve a **Settings > Pages**.
6. En **Source**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y presiona **Save**.
7. En unos minutos tu página quedará publicada en `https://<tu-usuario>.github.io/<nombre-del-repositorio>/`.

### Opción 2: Subir usando Git desde la terminal

```bash
git init
git add .
git commit -m "Version inicial sitio web Profe Mafe"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/<nombre-del-repositorio>.git
git push -u origin main
```

## Personalización rápida

- **Número de WhatsApp**: cambia `573241739855` en `index.html` y en `const WHATSAPP_NUMBER` dentro de `js/main.js`.
- **Nombre de marca**: puedes editar `Profe Mafe` en `index.html` cuando lo necesites.
- **Imágenes**: puedes reemplazar cualquier archivo en `assets/images/` conservando el mismo nombre.
