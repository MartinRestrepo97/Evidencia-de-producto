# Evidencia de Producto: GA7-220501096-AA4-EV03

## Componente Frontend del Proyecto Formativo AMCA

---

### 📋 Descripción General

Este repositorio contiene el **componente frontend** del proyecto formativo AMCA, desarrollado como evidencia para el resultado de aprendizaje GA7-220501096-AA4-EV03 y como parte de los proyectos de clase (listas de chequeo) del componente “Desarrollo de frontend con React JS”.

El desarrollo se realizó aplicando los conceptos, herramientas y buenas prácticas vistas en clase, integrando los artefactos del ciclo de vida del software generados previamente:
- **Diagramas de clases**
- **Diagramas de casos de uso**
- **Historias de usuario**
- **Diseños y prototipos**
- **Informe técnico y plan de trabajo**
- **Selección de tecnologías**

---

### 🎯 Objetivo

Desarrollar el módulo frontend del sistema AMCA, aplicando los estándares de codificación, comentarios y versionamiento, y asegurando la trazabilidad con los artefactos de análisis y diseño.

---

### 🛠️ Elementos y Buenas Prácticas Aplicadas

- **Codificación basada en artefactos previos:**  
  El desarrollo del frontend se realizó teniendo en cuenta los diagramas, historias de usuario y prototipos definidos en la fase de análisis y diseño, garantizando la alineación entre lo planeado y lo implementado.

- **Comentarios en el código:**  
  Todo el código fuente contiene comentarios descriptivos en español, explicando la funcionalidad de los componentes, hooks, servicios y lógica de negocio.

- **Estándares de codificación:**  
  Se siguieron las convenciones de React JS, uso de componentes funcionales, hooks, separación de responsabilidades, nomenclatura consistente y uso de ESLint/Prettier para el formateo automático.

- **Versionamiento:**  
  El proyecto fue gestionado con Git, permitiendo el seguimiento de cambios, ramas y control de versiones, facilitando la colaboración y la trazabilidad.

- **Documentación técnica:**  
  El README y los archivos de documentación del repositorio describen la estructura del proyecto, las tecnologías utilizadas, las funcionalidades implementadas y las instrucciones para instalación y ejecución.

---

### 📦 Estructura del Proyecto

Incluye:
- **src/components/**: Componentes reutilizables (Navbar, Footer, ImageUpload, etc.)
- **src/pages/**: Páginas principales del sistema (Agricultores, Fincas, Animales, Vegetales, Preparados, Home, etc.)
- **src/context/**: Context API para gestión global del estado
- **src/services/**: Servicios para acceso a datos y almacenamiento local
- **src/styles/**: Estilos CSS y temas

---

### 📑 Artefactos de Ingeniería de Software

- **Diagrama de clases**: Define la estructura de datos y relaciones entre entidades (agricultores, fincas, animales, etc.)
- **Casos de uso**: Describen los flujos principales del sistema (gestión, búsqueda, registro, edición, etc.)
- **Historias de usuario**: Orientan la experiencia y necesidades del usuario final
- **Prototipos y diseños**: Guían la interfaz y experiencia de usuario
- **Plan de trabajo**: Define las tareas, tiempos y responsables del desarrollo

---

### 📝 Estándares y Recomendaciones

- **Comentarios claros y útiles** en todo el código
- **Nomenclatura consistente** y descriptiva
- **Separación de responsabilidades** en componentes y servicios
- **Uso de herramientas de versionamiento** (Git)
- **Documentación actualizada** en README y archivos auxiliares

--- 


### 🏗️ Arquitectura del Proyecto
- **Frontend:** React JS con hooks y componentes funcionales
- **Estado:** Context API para gestión global del estado
- **Rutas:** React Router para navegación
- **Estilos:** CSS Modules y Bootstrap
- **Almacenamiento:** localStorage para persistencia de datos
- **Formularios:** React Hook Form para validación

### 📁 Estructura del Proyecto
```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.js       # Barra de navegación
│   ├── Footer.js       # Pie de página
│   ├── NotificationSystem.js # Sistema de notificaciones
│   └── ImageUpload.js  # Componente para carga de imágenes
├── pages/              # Páginas principales
│   ├── AgricultoresPage.js # Gestión de agricultores
│   ├── FincasPage.js   # Gestión de fincas
│   ├── AnimalesPage.js # Gestión de animales
│   ├── VegetalesPage.js # Gestión de vegetales
│   ├── PreparadosPage.js # Gestión de preparados
│   ├── BusquedaPage.js # Sistema de búsqueda
│   ├── DetallesPage.js # Página de detalles
│   └── HomePage.js     # Página principal con galería
├── context/            # Context API para estado global
│   └── AmcaContext.js  # Contexto principal de la aplicación
├── services/           # Servicios para API
│   ├── api.js          # Configuración para backend Laravel
│   ├── apiLocal.js     # Servicios con localStorage
│   └── localStorage.js # Utilidades de almacenamiento local
└── styles/             # Estilos CSS
    ├── App.css         # Estilos principales
    └── index.css       # Estilos globales
```

### 🚀 Instalación y Ejecución
```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Construir para producción
npm run build
```
√©**Nota:** El proyecto está actualmente ejecutándose en http://localhost:3000

### 📝 Estándares de Codificación
- Uso de ESLint y Prettier
- Comentarios descriptivos en español
- Nomenclatura consistente
- Componentes funcionales con hooks
- Separación de responsabilidades

### 🔧 Tecnologías Utilizadas
- React 18.x
- React Router 6.x
- Bootstrap 5
- CSS Modules
- React Hook Form
- Context API
- localStorage para persistencia

### 📊 Funcionalidades Implementadas
- ✅ Gestión de Agricultores (CRUD completo con imágenes)
- ✅ Gestión de Fincas (CRUD completo con imágenes)
- ✅ Gestión de Animales (CRUD completo con imágenes)
- ✅ Gestión de Vegetales (CRUD completo con imágenes)
- ✅ Gestión de Preparados (CRUD completo con imágenes)
- ✅ Sistema de Búsqueda Avanzada
- ✅ Navegación Responsiva
- ✅ Formularios Validados
- ✅ Almacenamiento Local Persistente
- ✅ Sistema de Notificaciones
- ✅ Soporte para Imágenes (carga y visualización en todas las categorías)
- ✅ Galería de Agricultores en Inicio
- ✅ Dashboard con Estadísticas Dinámicas
- ✅ Carrusel con Imágenes Agrícolas Reales
- ✅ Visualización de Imágenes en Tablas y Tarjetas

### 🔧 Configuración de Datos
- **Almacenamiento:** localStorage del navegador
- **Persistencia:** Los datos se mantienen entre sesiones
- **Datos de Ejemplo:** Se inicializan automáticamente al cargar la aplicación
- **Sin Backend:** Funciona completamente sin servidor backend

### 📸 Funcionalidades de Imágenes
- **Carga de Imágenes:** Soporte para drag & drop y selección de archivos en TODAS las categorías
- **Formatos Soportados:** JPG, PNG, GIF
- **Tamaño Máximo:** 5MB por imagen
- **Almacenamiento:** Base64 en localStorage
- **Visualización:** Galería en inicio, tarjetas y tablas en todas las gestiones
- **Responsive:** Imágenes adaptativas para móviles
- **Carrusel:** Imágenes agrícolas reales en la página de inicio
- **Datos de Ejemplo:** Todas las categorías incluyen imágenes de ejemplo

### 🐛 Solución de Problemas
- **Error de Conexión API:** Solucionado cambiando a almacenamiento local
- **ERR_CONNECTION_REFUSED:** Eliminado usando apiLocal.js
- **Funcionamiento Offline:** La aplicación funciona sin conexión a internet

---

### 📝 Estándares y Recomendaciones

- **Comentarios claros y útiles** en todo el código
- **Nomenclatura consistente** y descriptiva
- **Separación de responsabilidades** en componentes y servicios
- **Uso de herramientas de versionamiento** (Git)
- **Documentación actualizada** en README y archivos auxiliares

--- 