#  Mini-Gestor de Recursos Académicos

Creado Por Joseph Freites
Materia: ISO

**Sistema de Gestión de Estudiantes con SvelteKit y Base de Datos JSON**

##  Descripción del Proyecto

Este proyecto es una aplicación web completa para la gestión de recursos académicos, desarrollada como trabajo final para la materia **ISO (Ingeniería de Software) - Unidad 4: Arquitectura de Navegación, Layouts Avanzados y Rutas Dinámicas**.

La aplicación implementa un sistema CRUD (Crear, Leer, Actualizar, Eliminar) para la gestión de estudiantes, utilizando **SvelteKit** como framework principal y una **base de datos JSON local** para la persistencia de datos.

##  Objetivos del Proyecto

- Demostrar dominio de los conceptos de SvelteKit
- Implementar una arquitectura de navegación completa
- Utilizar layouts avanzados con persistencia de UI
- Gestionar rutas dinámicas con parámetros
- Implementar un sistema CRUD completo
- Usar formularios optimizados con `use:enhance`
- Crear una base de datos local con archivos JSON

##   Características Principales

###  **Funcionalidades Implementadas**

1. **Layout Global Persistente**
   - Barra de navegación visible en todas las páginas
   - Indicador visual de sección activa
   - Diseño responsive y moderno

2. **Gestión Completa de Estudiantes (CRUD)**
   - **Crear**: Formulario con validación para nuevo estudiante
   - **Leer**: Listado completo con filtros avanzados
   - **Actualizar**: Edición de información existente
   - **Eliminar**: Eliminación suave (soft delete) y permanente

3. **Sistema de Rutas Dinámicas**
   - Rutas estáticas: `/`, `/estudiantes`
   - Rutas dinámicas: `/estudiantes/[id]`
   - Manejo automático de errores 404

4. **Base de Datos JSON Local**
   - Persistencia de datos en archivos JSON
   - Sistema de backups automáticos
   - Validación de datos integrada
   - Estadísticas en tiempo real

5. **Experiencia de Usuario Optimizada**
   - Formularios con `use:enhance` (sin recargas)
   - Feedback visual inmediato
   - Confirmación de acciones críticas
   - Mensajes de error descriptivos

## Tecnologías Utilizadas

### **Frontend y Backend**
- **SvelteKit**: Framework full-stack
- **JavaScript (ES6+)**: Lenguaje principal
- **CSS3**: Estilos personalizados
- **JSON**: Base de datos local

### **Herramientas de Desarrollo**
- **Vite**: Bundler y servidor de desarrollo
- **Node.js**: Entorno de ejecución
- **npm**: Gestor de paquetes
- **Git**: Control de versiones

## 📁 Estructura del Proyecto

mini-gestor-recursos/
├── src/ # Código fuente principal
│ ├── routes/ # Sistema de rutas de SvelteKit
│ │ ├── api/ # Endpoints de API
│ │ └── estudiantes/ # Rutas para gestión de estudiantes
│ ├── lib/ # Código reusable
│ │ ├── components/ # Componentes Svelte
│ │ ├── server/ # Lógica del servidor
│ │ └── stores/ # Stores de Svelte
│ └── app.css # Estilos globales
├── data/ # Base de datos JSON
│ ├── database.json # Archivo principal de datos
│ ├── backup/ # Copias de seguridad automáticas
│ └── schemas/ # Esquemas de validación
├── static/ # Archivos estáticos
├── .gitignore # Archivos ignorados por Git
├── package.json # Dependencias y scripts
└── svelte.config.js # Configuración de SvelteKit

Instalación y Configuración

### **Requisitos Previos**

- Node.js (versión 18 o superior)
- npm (incluido con Node.js)
- Git (opcional, para control de versiones)

### **Pasos de Instalación**

1. **Clonar el repositorio**
   git clone https://github.com/tu-usuario/mini-gestor-recursos.git
   cd mini-gestor-recursos

2. **Instalar dependencias**
    npm install

3. **Inicializar la base de datos**
    npm run db:init

4. **Ejecutar en modo desarrollador**
    npm run dev

5. **Abrir en el navegador** 
Abrir en el navegador
Navegar a: http://localhost:5173

Guía de Uso
1. Página Principal (/)
Vista general del sistema

Estadísticas en tiempo real

Acceso rápido a todas las secciones

2. Listado de Estudiantes (/estudiantes)
Tabla completa de estudiantes

Filtros por carrera, semestre y estado

Formulario para crear nuevos estudiantes

Acciones de edición y eliminación

3. Detalles del Estudiante (/estudiantes/[id])
Información completa del estudiante

Formulario de edición

Opciones de eliminación

Historial de modificaciones

4. API de Administración (/api/db)
GET /api/db?action=stats: Estadísticas del sistema

GET /api/db?action=backup: Crear backup manual

GET /api/db?action=info: Información de la BD

POST /api/db: Acciones administrativas

Base de Datos JSON
Estructura del Archivo de Datos

{
  "estudiantes": [
    {
      "id": 1,
      "nombre": "Ana García López",
      "matricula": "A123456",
      "carrera": "Ingeniería de Sistemas",
      "semestre": 5,
      "email": "ana.garcia@example.com",
      "telefono": "3101234567",
      "fecha_nacimiento": "2002-05-15",
      "activo": true,
      "fecha_creacion": "2024-12-06T10:30:00.000Z",
      "fecha_actualizacion": "2024-12-06T10:30:00.000Z"
    }
  ],
  "metadata": {
    "version": "1.0.0",
    "created": "2024-12-06T00:00:00.000Z",
    "lastModified": "2024-12-06T10:30:00.000Z",
    "totalRecords": 1
  }
}

Validaciones Implementadas

•Nombre: Mínimo 2 caracteres

•Matrícula: 6-10 caracteres alfanuméricos

•Email: Formato válido

•Semestre: Número entre 1 y 12

•Teléfono: 10 dígitos (opcional)

Sistema de Backups

•Backups automáticos en cada modificación

•Retención de últimos 5 backups

•Restauración manual desde archivos JSON

Diseño y UI/UX

Principios de Diseño

•Consistencia: Mismo diseño en todas las páginas

•Feedback: Confirmaciones para acciones importantes

•Accesibilidad: Navegación por teclado y contraste adecuado

•Responsive: Adaptable a móviles, tablets y escritorio

Paleta de Colores

•Primario: Azul (#3b82f6) - Acciones principales

•Secundario: Verde (#10b981) - Acciones positivas

•Peligro: Rojo (#ef4444) - Acciones destructivas

•Fondo: Gris claro (#f9fafb) - Fondo general

Arquitectura Técnica
Estructura de Componentes

Componente Raíz (+layout.svelte)
├── Navbar (Componente reutilizable)
├── Contenido Dinámico (slot)
└── Footer (Componente reutilizable)

Manejo de Estado

•Stores de Svelte: Para estado global de la aplicación

•Props: Para comunicación entre componentes padres/hijos

•Form Data: Para manejo de formularios con use:enhance

Sistema de Rutas

/                    → Página principal
/estudiantes         → Listado de estudiantes
/estudiantes/[id]    → Detalle de estudiante específico
/api/db              → Endpoints de administración

