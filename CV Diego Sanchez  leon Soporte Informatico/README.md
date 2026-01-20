# Diego Sánchez León — Soporte Informático | Analista Programador

Este es el repositorio del sitio web CV/Portafolio profesional de Diego Sánchez León. Un sitio web moderno, rápido, totalmente responsive y bilingüe (Español/Inglés) diseñado para destacar en aplicaciones a cargos de Soporte TI y Análisis de Sistemas.

## 🚀 Características

- **Stack Moderno:** HTML5, CSS3 y Vanilla JavaScript (sin frameworks externos).
- **Responsive Design:** Mobile-first, compatible con todos los dispositivos.
- **Bilingüe:** Soporte nativo para Español e Inglés mediante un sistema de gestión de datos JSON.
- **Exportación a PDF:** Función integrada para generar un CV imprimible directamente desde el navegador.
- **Performance:** Carga optimizada, sin dependencias pesadas y friendly con Lighthouse.
- **Estilo Tech:** Diseño profesional con modo oscuro, glassmorphism y animaciones suaves.

## 📁 Estructura del Repositorio

```text
├── index.html          # Entrada principal del sitio
├── assets/
│   ├── css/
│   │   └── style.css    # Estilos globales y de impresión
│   ├── js/
│   │   ├── main.js      # Lógica de la aplicación
│   │   └── data.js      # Contenido de texto (ES/EN)
│   └── img/            # Recursos visuales (Avatar, iconos)
├── netlify.toml        # Configuración para despliegue en Netlify
└── README.md           # Documentación
```

## 🛠️ Cómo Editar el Contenido

Para actualizar tu información, experiencia o proyectos, no necesitas tocar el HTML. Solo debes editar el archivo `assets/js/data.js`.

1. Abre `assets/js/data.js`.
2. Modifica los campos dentro del objeto `es` (para español) y `en` (para inglés).
3. Los cambios se verán reflejados automáticamente en el sitio.

## 🌐 Despliegue

### GitHub Pages
1. Sube este repositorio a tu cuenta de GitHub.
2. Ve a **Settings > Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)`.
4. Haz clic en **Save**. ¡Tu sitio estará en `https://tu-usuario.github.io/nombre-repo/`!

### Netlify
1. Conecta tu cuenta de GitHub a Netlify.
2. Selecciona este repositorio.
3. El archivo `netlify.toml` incluido configurará automáticamente el proyecto.
4. ¡Listo! Netlify te dará una URL personalizada.

## 💻 Desarrollo Local

No requiere instalación de dependencias. Solo abre el archivo `index.html` en tu navegador predeterminado.
*Recomendación:* Usa la extensión **Live Server** de VS Code para una mejor experiencia de desarrollo.

---
Generado con ❤️ para **Diego Sánchez León**.
