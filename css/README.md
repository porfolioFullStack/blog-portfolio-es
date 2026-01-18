# css/

Arquitectura CSS organizada por **capas de responsabilidad**, inspirada en metodologías como ITCSS y SMACSS.

El objetivo es lograr estilos:
- escalables
- reutilizables
- fáciles de mantener

---

## Capas

### base/
Estilos fundamentales del sistema:
- reset de navegador
- variables (design tokens)
- estilos globales

### layout/
Estructura general del sitio:
- grid principal
- header
- footer
- breakpoints

### components/
Componentes reutilizables:
- botones
- cards
- formularios
- modales
- etiquetas/tags

### pages/
Estilos específicos de cada página:
- home
- posts
- post
- about
- contact

### main.css
Punto de entrada de estilos.
Define el orden de carga de las capas.

---

## Convenciones

- Evitar estilos inline
- No mezclar lógica de layout con componentes
- Reutilizar variables definidas en base/variables.css
