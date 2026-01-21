# Blog Portfolio – Vanilla Front-End

Proyecto de front-end desarrollado con **HTML5 semántico**, **CSS3 responsive (Flexbox / Grid)** y **JavaScript vanilla (ES Modules)**.

El objetivo es construir un **blog / portfolio estático** que integre los fundamentos esenciales del desarrollo front-end moderno, aplicando **buenas prácticas de organización, modularidad y mantenibilidad**, sin utilizar frameworks.

---

## 🎯 Objetivos del proyecto

- Aplicar HTML5 semántico para una estructura clara y accesible
- Diseñar layouts responsive usando Flexbox y CSS Grid
- Organizar CSS mediante una arquitectura por capas
- Implementar JavaScript modular sin dependencias externas
- Manipular el DOM para renderizar contenido dinámico
- Validar formularios en el front-end
- Utilizar datos simulados (mock) como base de contenido
- Documentar decisiones y estructura del proyecto

---

## 🧱 Estructura general

- **HTML**: páginas estáticas (home, posts, post, about, contact)
- **CSS**: dividido en base, layout, components y pages
- **JavaScript**: modularizado por responsabilidad
- **Assets**: recursos estáticos (imágenes, íconos, fuentes)
- **Docs**: documentación técnica y notas del proyecto

La estructura está pensada para escalar el proyecto sin perder orden ni claridad.

---

## ▶️ Ejecución del proyecto

Proyecto estático, no requiere build ni dependencias.

Opciones recomendadas:
- Abrir con **Live Server** desde VSCode
- Abrir directamente `index.html` en el navegador

---

## Navegacion del proyecto

- Sitio publicado: https://porfoliofullstack.github.io/blog-portfolio-es/index.html

---

## 🧭 Roadmap inicial

- [ ] Maquetado HTML semántico de todas las páginas
- [ ] Definición de tokens de diseño (variables CSS)
- [ ] Layout responsive base (grid + header + footer)
- [ ] Render dinámico de posts desde JS
- [ ] Filtros y búsqueda de posts
- [ ] Validación del formulario de contacto
- [ ] Implementación de modal reutilizable

---

## 📐 Convenciones generales

- Separación estricta de responsabilidades (HTML / CSS / JS)
- Un archivo = una responsabilidad clara
- Evitar lógica JS embebida en HTML
- Reutilizar componentes y utilidades
- No utilizar frameworks en esta etapa
