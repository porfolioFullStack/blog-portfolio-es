# js/

Código JavaScript del proyecto, organizado de forma **modular** utilizando ES Modules.

No se utilizan frameworks ni librerías externas.

---

## Estructura

### app.js
Archivo de entrada del proyecto.
Inicializa funcionalidades según la página cargada.

---

### data/
Datos simulados (mock):
- posts
- contenido estático

Se utiliza para practicar render dinámico sin backend.

---

### utils/
Funciones genéricas reutilizables:
- helpers de DOM
- validaciones
- manejo de localStorage

---

### components/
Comportamiento de componentes de UI reutilizables:
- navbar
- modal

---

### features/
Funcionalidades específicas del proyecto:
- renderizado de posts
- filtros y búsqueda
- validación del formulario de contacto

---

## Convenciones

- Un módulo = una responsabilidad
- Evitar variables globales
- Separar lógica de UI de lógica de negocio
- Importar todo desde app.js
