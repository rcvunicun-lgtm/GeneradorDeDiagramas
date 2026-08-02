![Banner](./banner.png)

# Generador de Diagramas - Herramienta Visual de Creación y Edición <img src="./logo.png" alt="Logo" height="40">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![No Dependencies](https://img.shields.io/badge/Dependencias-Ninguna-success?style=for-the-badge)

---

## 📖 Descripción

**Generador de Diagramas** es una aplicación web interactiva desarrollada en **JavaScript vanilla** (sin frameworks ni librerías externas), diseñada para la creación, modelado y visualización de diagramas, flujogramas y esquemas de red. Permite a los usuarios estructurar ideas de forma rápida y visual mediante interacción directa sobre un lienzo interactivo (`<canvas>` / DOM).

El proyecto optimiza el flujo de trabajo conectando componentes visuales (nodos, formas geométricas y conectores) con exportación directa de imágenes (PNG/SVG), ofreciendo una experiencia fluida e intuitiva sin depender de servicios externos ni complejas dependencias.

---

## 🖼️ Vista previa

**Lienzo de trabajo y herramientas:**

![Vista Previa del Generador](./img1.png)

---

## ✨ Características principales

- 🎨 **Lienzo gráfico interactivo**: manipulación de elementos, nodos y conectores en tiempo real.
- 🧩 **Creación de componentes visuales**: inserción de formas geométricas, bloques de proceso, decisiones y conexiones de flujo.
- 🖼️ **Exportación visual**: renderizado y descarga directa de los diagramas en formatos gráficos (PNG/SVG).
- ⚙️ **Panel de propiedades**: personalización de colores, bordes, etiquetas y conexiones de los nodos seleccionados.
- 🔄 **Lógica de grafos integrada**: gestión eficiente de nodos y aristas para mantener la coherencia en las conexiones del diagrama.
- 🚀 **Carga ultrarrápida y ligera**: al no requerir dependencias externas, el sistema ejecuta de forma nativa en cualquier navegador moderno.

---

## 📂 Estructura del proyecto

```
Generador_De_Diagramas/
│
├── index.html            # Interfaz principal: lienzo de trabajo, barra de herramientas
│                         # y paneles de configuración de nodos
│
├── style.css             # Estilos de la aplicación: tema de la interfaz, herramientas,
│                         # paletas de color y layout interactivo
│
├── script.js            # Lógica completa de la aplicación: gestión del lienzo,
│                         # eventos del mouse, renderizado y conexión de nodos
│
├── banner.png           # Banner promocional del proyecto
├── logo.png             # Logotipo oficial del proyecto
│
└── resources/           # Recursos adicionales e íconos de la interfaz
```

---

## 💻 Tecnologías utilizadas

### Frontend
- HTML5 (Estructura base y contenedor `<canvas>`)
- CSS3 (Diseño responsivo, panel de herramientas y estilos dinámicos)
- JavaScript vanilla (ES6+, renderizado gráfico y gestión de eventos sin librerías)

### Arquitectura
- Aplicación 100% del lado del cliente (sin backend, sin base de datos)
- Manipulación directa del contexto gráfico y cálculo de coordenadas para conectores y nodos

### Control de versiones
- Git, con un historial de cambios enfocado en la modularización y refactorización continua de la lógica del lienzo

---

## ⚙️ Funcionalidades del sistema

- ✔ Creación y arrastre de nodos visuales sobre el lienzo.
- ✔ Conexión de elementos mediante conectores con flechas de flujo.
- ✔ Modificación dinámica del texto y propiedades visuales de cada nodo.
- ✔ Selección y eliminación de elementos en el lienzo.
- ✔ Exportación directa del esquema generado a un archivo de imagen.

---

## ⚙️ Requisitos

- Un navegador web moderno con soporte para JavaScript habilitado (recomendado **Chrome**, **Firefox** o **Edge**).
- No requiere servidor, base de datos ni gestor de dependencias (npm, yarn): es un proyecto **100% estático**.

---

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/rcvunicun-lgtm/Generador_De_Diagramas.git
```

### 2. Abrir el proyecto
Puedes ejecutarlo directamente sin necesidad de compilación:
- Abrir `index.html` con doble clic desde tu explorador de archivos, o
- Servirlo con un servidor local simple (recomendado):
```bash
# Con la extensión Live Server de VSCode
# o con Python:
python -m http.server
```

### 3. Ejecutar la aplicación
Si usas un servidor local, abre en tu navegador:
```
http://localhost:8000/index.html
```

---

## 🧠 Arquitectura del proyecto

El sistema funciona de forma puramente reactiva a los eventos del usuario sobre el lienzo gráfico:

```
Usuario ──> Selecciona una figura/nodo de la barra de herramientas
                                  │
                                  ▼
                Clic/Arrastre en el Lienzo (<canvas> / DOM)
                                  │
                                  ▼
               Instanciación del objeto Nodo / Forma
                                  │
                                  ▼
     Conexión de Nodos ──> Cálculo de coordenadas y vector de flecha
                                  │
                                  ▼
  Renderizado en tiempo real y actualización del panel de propiedades
                                  │
                                  ▼
         Exportación a PNG/SVG mediante el motor de renderizado
```

---

## 🎯 Objetivos del proyecto

- Proveer una herramienta liviana e intuitiva para dibujar esquemas y flujogramas de forma rápida.
- Demostrar el potencial de JavaScript puro en el manejo de matemáticas visuales, coordenadas en lienzo y manejo de estado.
- Crear una solución independiente de librerías pesadas para garantizar la máxima velocidad y portabilidad.

---

## 🧠 Conocimientos aplicados

Durante el desarrollo de este proyecto se consolidaron competencias en:
- Renderizado interactivo y manipulación del contexto gráfico de HTML5.
- Algoritmos de conexión visual (cálculo de vectores, puntos intermedios y colisiones).
- Arquitectura de eventos del mouse (`mousedown`, `mousemove`, `mouseup`) para arrastre fluido.
- Control de versiones con Git y estructuración modular de código.

---

## 🚀 Mejoras futuras

- Soporte para atajos de teclado (Copiar, Pegar, Deshacer/Rehacer).
- Añadir plantillas predefinidas (Diagramas UML, Redes Cisco, Diagramas de Entidad-Relación).
- Exportación a formato JSON editable para guardar y reanudar proyectos.
- Soporte para zoom y desplazamiento (Pan & Zoom) en lienzos de gran tamaño.

---

## 👨‍💻 Autor(es)

**RODRIGO CANTOR VASQUEZ** - Desarrollador de Software  
GitHub: [https://github.com/rcvunicun-lgtm](https://github.com/rcvunicun-lgtm)

---

## ⭐ Si este proyecto te resulta útil...

No olvides regalarle una ⭐ al repositorio en GitHub.