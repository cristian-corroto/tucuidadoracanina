<div align="center">

<img src=".github/readme/banner.webp" alt="Tu Cuidadora Canina: paseos, guardería de día y alojamiento de perros en Madrid" width="100%">

<br>

**Web de una cuidadora de perros en Madrid: cercana, ilustrada y con animaciones que acompañan cada scroll.**

<br>

[![Ver la web](https://img.shields.io/badge/ver%20la%20web-tucuidadoracanina-27272A?style=for-the-badge&labelColor=FFC357)](https://cristian-corroto.github.io/tucuidadoracanina/)
![Estado](https://img.shields.io/badge/estado-vista%20previa-27272A?style=for-the-badge&labelColor=B4C0F5)

![HTML · CSS · JS](https://img.shields.io/badge/HTML·CSS·JS-sin%20compilar-27272A?style=for-the-badge&logo=javascript&logoColor=FFC357)
![Lenis](https://img.shields.io/badge/Lenis-scroll%20suave-27272A?style=for-the-badge&logoColor=FFEEF5)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-27272A?style=for-the-badge&logo=github&logoColor=FFFFFF)
![Cloudflare Pages](https://img.shields.io/badge/réplica-Cloudflare%20Pages-27272A?style=for-the-badge&logo=cloudflare&logoColor=F38020)
![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-27272A?style=for-the-badge&logo=githubactions&logoColor=2088FF)

</div>

---

## En 30 segundos

<div align="center">
<a href="https://cristian-corroto.github.io/tucuidadoracanina/"><img src=".github/readme/vista-previa.webp" alt="Vista previa animada al bajar por la web" width="100%"></a>
<br><sub>▶ Bajando por la web: el título entra letra a letra, el perro se desplaza con parallax, las cifras cuentan y las secciones se deslizan unas sobre otras.</sub>
</div>

<br>

Una página para un negocio pequeño de **paseos, guardería de día y alojamiento de perros** en Madrid. El objetivo: que quien busca a alguien de confianza para su perro sienta cariño y cercanía desde el primer segundo, y escriba por WhatsApp.

- 🐾 **Animaciones medidas, no improvisadas**: duraciones, curvas y distancias tomadas de una web de referencia y recreadas a mano, incluido un pie de página que entra con efecto muelle.
- 📸 **Fotos reales**: los perros que aparecen son los que cuida, sacados de su Instagram.
- 💬 **Un formulario que no necesita servidor**: prepara el mensaje y abre WhatsApp con todo escrito.
- 📱 **Pensada para el móvil**: cada sección se reordena y las fotos se reencuadran para que no se tape ninguna cara.
- ⚡ **Ligera**: HTML, CSS y JavaScript sin compilar, fuentes alojadas en la propia web y unos 4 MB en total.

---

## La web

<img src=".github/readme/capturas/sobre-mi.webp" alt="Sección Sobre nosotros con el arco y las cifras" width="100%">
<p align="center"><sub><b>Sobre nosotros</b> · el perro con gafas entra con zoom dentro del arco y las cifras cuentan hasta su valor al aparecer.</sub></p>

<table>
<tr>
<td width="50%"><img src=".github/readme/capturas/servicios.webp" alt="Servicios"><br><sub><b>Servicios</b> · paseos, guardería y alojamiento, con enlace directo a WhatsApp en cada tarjeta.</sub></td>
<td width="50%"><img src=".github/readme/capturas/como-funciona.webp" alt="Cómo funciona"><br><sub><b>Cómo funciona</b> · tres pasos que aparecen escalonados al hacer scroll.</sub></td>
</tr>
<tr>
<td><img src=".github/readme/capturas/resenas.webp" alt="Reseñas"><br><sub><b>Reseñas</b> · opiniones reales de clientes en un carrusel.</sub></td>
<td><img src=".github/readme/capturas/galeria.webp" alt="Galería"><br><sub><b>Galería</b> · una tira de fotos que se desliza en horizontal mientras bajas.</sub></td>
</tr>
<tr>
<td><img src=".github/readme/capturas/preguntas.webp" alt="Preguntas frecuentes"><br><sub><b>Preguntas frecuentes</b> · acordeón accesible con teclado.</sub></td>
<td><img src=".github/readme/capturas/contacto.webp" alt="Contacto"><br><sub><b>Contacto</b> · el formulario genera el mensaje de WhatsApp listo para enviar.</sub></td>
</tr>
</table>

<table>
<tr>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-inicio.webp" alt="Inicio en móvil" width="240"></td>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-servicios.webp" alt="Servicios en móvil" width="240"></td>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-contacto.webp" alt="Contacto en móvil" width="240"></td>
</tr>
</table>
<p align="center"><sub><b>En el móvil</b> · menú propio, título antes de la foto y etiquetas recolocadas para no tapar a los perros.</sub></p>

---

## Decisiones técnicas

| Principio | Cómo se cumple |
|---|---|
| **Movimiento fiel a la referencia** | Cada animación se midió en la web original con la rueda del ratón (no con saltos de scroll, que se saltan los efectos) y se recreó: apariciones de 1 s con curva `cubic-bezier(.6,0,.2,1)`, sección fija que se encoge mientras la siguiente pasa por encima y muelle del pie hecho con `linear()` a partir de un resorte amortiguado. |
| **Sin librerías pesadas** | Solo Lenis (scroll suave, ~10 KB). El resto son `IntersectionObserver`, variables CSS y `requestAnimationFrame`. |
| **Cifras que cuentan bien** | Contador lineal de 2,6 s que arranca cuando la franja entra un 25 % y formatea con `Intl.NumberFormat('es-ES')`, forzando el punto de miles también en «1.000». |
| **Contacto sin servidor** | El formulario compone el texto y abre `wa.me`: sin base de datos ni datos personales guardados. |
| **Accesible** | Contraste AA revisado, foco visible, preguntas con `<details>` nativo, menú con `aria-expanded` y animaciones reducidas si el sistema tiene activado «reducir movimiento». |
| **Sin saltos de carga** | Todas las imágenes llevan dimensiones y las fuentes se sirven desde la propia web. |
| **Dos proveedores** | Se publica sola en GitHub Pages con cada cambio y tiene una réplica en Cloudflare Pages. |
| **Vista previa privada** | `noindex` en la página y en las cabeceras hasta que la clienta dé el visto bueno. |

## Tecnologías

**HTML** · **CSS** (variables, `linear()`, `scale`/`translate` independientes, `position: sticky`) · **JavaScript** · Lenis · IntersectionObserver · GitHub Actions · GitHub Pages · Cloudflare Pages

## Estructura

```
web/                    lo que se publica
  index.html            una sola página con todas las secciones
  css/style.css         variables, tipografía, secciones, animaciones y versión móvil
  js/main.js            apariciones, contadores, sección fija, galería, carrusel y formulario
  js/lenis.min.js       scroll suave (MIT)
  fonts/                Plus Jakarta Sans, Inter Tight y DynaPuff (licencia OFL)
  img/                  fotos de los perros e ilustraciones
  _headers              seguridad, caché y noindex (Cloudflare Pages)
.github/workflows/      publicación automática en GitHub Pages
```

**Verla en local:**

```bash
cd web
python -m http.server 8080    # y abre http://localhost:8080
```

**Réplica en Cloudflare Pages:**

```bash
npx wrangler pages deploy web --project-name tucuidadoracanina --branch main
```

## Autor

Diseñada y desarrollada por **Cristian Corroto**, con apoyo intensivo de IA en el código y en la medición de las animaciones. Partí de una primera versión de la web, elegí como referencia una plantilla con la estética que buscaba y me empeñé en que las animaciones al hacer scroll fueran iguales, no parecidas. Seleccioné las fotos reales de la clienta, revisé cada sección en ordenador y en móvil, y pedí ajustes hasta que ningún encuadre tapaba a un perro.

[Ver la web](https://cristian-corroto.github.io/tucuidadoracanina/) · [Portfolio](https://cristiancorroto.com) · [LinkedIn](https://www.linkedin.com/in/cristian-corroto)

---

<sub>© 2026 Cristian Corroto. Fotos de los perros cedidas por Tu Cuidadora Canina. Estética inspirada en la plantilla «Pawsy» de Framer; las ilustraciones de la portada, las nubes y los fondos proceden de ella y se retirarán si su autor lo pide.</sub>
