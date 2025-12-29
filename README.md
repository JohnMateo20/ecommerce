# 🛒 NIKOLS - Tienda Online

Plataforma de comercio electrónico desarrollada para **Fundación NIKOLS**.

![Logo NIKOLS](public/logo-claro.png)

---

## 📋 Tabla de Contenidos

- [Requisitos del Sistema](#-requisitos-del-sistema)
- [Instalación](#-instalación)
- [Ejecución](#-ejecución)
- [Despliegue en Apache/XAMPP](#-despliegue-en-apachexampp)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Extensiones Recomendadas VS Code](#-extensiones-recomendadas-vs-code)

---

## 💻 Requisitos del Sistema

### Software Necesario

| Software | Versión Mínima | Descarga |
|----------|---------------|----------|
| **Node.js** | 18.0 o superior | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.0 o superior | Incluido con Node.js |
| **Git** | 2.0 o superior | [git-scm.com](https://git-scm.com/) |

### Para Despliegue Web (Opcional)

| Software | Versión | Descarga |
|----------|---------|----------|
| **XAMPP** | 8.0 o superior | [apachefriends.org](https://www.apachefriends.org/) |
| **Apache** | 2.4 o superior | Incluido en XAMPP |

### Verificar Instalación

```bash
# Verificar Node.js
node --version

# Verificar npm
npm --version

# Verificar Git
git --version
```

---

## 🚀 Instalación

### 1. Clonar o Descargar el Proyecto

```bash
cd C:\Users\User\OneDrive\Desktop\Proyecto
```

### 2. Instalar Dependencias

```bash
cd ecommerce
npm install
```

### 3. Verificar Instalación

```bash
npm run build
```

Si el build es exitoso, el proyecto está listo.

---

## ▶️ Ejecución

### Modo Desarrollo (con hot-reload)

```bash
npm run dev
```

Abre en el navegador: **http://localhost:3000/ecommerce/**

### Modo Producción (build estático)

```bash
npm run build
```

Los archivos se generan en la carpeta `out/`.

---

## 🌐 Despliegue en Apache/XAMPP

### 1. Construir el Proyecto

```bash
npm run build
```

### 2. Copiar a XAMPP

```bash
xcopy /E /I /Y "out\*" "C:\xampp\htdocs\ecommerce\"
```

### 3. Iniciar Apache

- Abre **XAMPP Control Panel**
- Click en **Start** en Apache

### 4. Acceder al Sitio

Abre en el navegador: **http://localhost/ecommerce/**

---

## 📁 Estructura del Proyecto

```
ecommerce/
├── public/                 # Archivos estáticos (logos, imágenes)
│   ├── logo-claro.png     # Logo para fondo claro
│   └── logo-oscuro.png    # Logo para fondo oscuro
│
├── src/
│   ├── app/               # Páginas de la aplicación (App Router)
│   │   ├── ayuda/         # Página de ayuda
│   │   ├── carrito/       # Carrito de compras
│   │   ├── categoria/     # Categorías de productos
│   │   ├── checkout/      # Proceso de compra
│   │   ├── contacto/      # Página de contacto
│   │   ├── cuenta/        # Gestión de cuenta
│   │   │   ├── login/     # Iniciar sesión
│   │   │   ├── registro/  # Crear cuenta
│   │   │   ├── perfil/    # Perfil de usuario
│   │   │   └── pedidos/   # Historial de pedidos
│   │   ├── devoluciones/  # Política de devoluciones
│   │   ├── envios/        # Información de envíos
│   │   ├── factura/       # Vista de factura
│   │   ├── ofertas/       # Productos en oferta
│   │   ├── producto/      # Detalle de producto
│   │   └── tiendas/       # Nuestras tiendas
│   │
│   ├── components/        # Componentes reutilizables
│   │   ├── auth/          # Componentes de autenticación
│   │   ├── layout/        # Header, Footer, Layout
│   │   └── products/      # Componentes de productos
│   │
│   ├── context/           # Contextos de React
│   │   ├── AuthContext.tsx    # Autenticación
│   │   ├── CartContext.tsx    # Carrito
│   │   ├── OrderContext.tsx   # Pedidos
│   │   └── ThemeContext.tsx   # Tema claro/oscuro
│   │
│   ├── data/              # Datos estáticos (productos)
│   ├── lib/               # Utilidades
│   └── types/             # Tipos TypeScript
│
├── out/                   # Build de producción (generado)
├── next.config.ts         # Configuración de Next.js
├── tailwind.config.ts     # Configuración de Tailwind CSS
├── tsconfig.json          # Configuración de TypeScript
└── package.json           # Dependencias del proyecto
```

---

## ✨ Funcionalidades

### 🔐 Sistema de Usuarios
- ✅ Registro con nombre de usuario único
- ✅ Login con usuario o correo electrónico
- ✅ Perfil de usuario editable
- ✅ Subida de foto de perfil
- ✅ Selector de código de país para teléfono

### 🛒 Tienda
- ✅ Catálogo de productos por categorías
- ✅ Buscador de productos
- ✅ Carrito de compras persistente
- ✅ Productos en oferta
- ✅ Detalle de producto con imágenes

### 💳 Checkout y Pagos
- ✅ Proceso de compra paso a paso
- ✅ Múltiples métodos de pago
- ✅ Cálculo automático de IVA (12%)
- ✅ Cálculo de envío por zona

### 🧾 Facturación
- ✅ Generación de facturas con número único
- ✅ Detalle completo de productos
- ✅ Botón para imprimir factura
- ✅ Historial de pedidos

### 🎨 Interfaz
- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Modo claro y oscuro
- ✅ Logo oficial de Fundación NIKOLS

### 📄 Páginas Informativas
- ✅ Centro de Ayuda (FAQ)
- ✅ Contáctanos (formulario)
- ✅ Información de Envíos
- ✅ Política de Devoluciones
- ✅ Nuestras Tiendas

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Next.js** | 16.0.7 | Framework React con SSG |
| **React** | 19.0 | Librería de UI |
| **TypeScript** | 5.0 | Tipado estático |
| **Tailwind CSS** | 4.0 | Framework de estilos |
| **LocalStorage** | - | Persistencia de datos |

---

## 🧩 Extensiones Recomendadas VS Code

### Esenciales

| Extensión | ID | Descripción |
|-----------|-----|-------------|
| **ES7+ React Snippets** | `dsznajder.es7-react-js-snippets` | Snippets para React |
| **TypeScript** | `ms-vscode.vscode-typescript-next` | Soporte TypeScript |
| **Tailwind CSS IntelliSense** | `bradlc.vscode-tailwindcss` | Autocompletado Tailwind |
| **Prettier** | `esbenp.prettier-vscode` | Formateo de código |
| **ESLint** | `dbaeumer.vscode-eslint` | Linting de código |

### Recomendadas

| Extensión | ID | Descripción |
|-----------|-----|-------------|
| **Auto Rename Tag** | `formulahendry.auto-rename-tag` | Renombrar tags HTML/JSX |
| **Path Intellisense** | `christian-kohler.path-intellisense` | Autocompletado de rutas |
| **Error Lens** | `usernamehw.errorlens` | Ver errores inline |
| **GitLens** | `eamodio.gitlens` | Integración Git avanzada |
| **Material Icon Theme** | `PKief.material-icon-theme` | Iconos de archivos |

### Instalación Rápida

Copia y pega en la terminal de VS Code:

```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension formulahendry.auto-rename-tag
code --install-extension christian-kohler.path-intellisense
```

---

## 📝 Scripts Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Construir para producción
npm run build

# Verificar tipos TypeScript
npm run typecheck

# Ejecutar linter
npm run lint
```

---

## 🔧 Configuración

### next.config.ts

```typescript
const nextConfig = {
  output: "export",        // Exportar como sitio estático
  trailingSlash: true,     // URLs con / al final
  basePath: "/ecommerce",  // Ruta base del sitio
  assetPrefix: "/ecommerce",
  images: {
    unoptimized: true,     // Imágenes sin optimización (para export)
  },
};
```

---

## 👥 Créditos

Desarrollado para **Fundación NIKOLS**

---

## 📄 Licencia

Este proyecto es propiedad de Fundación NIKOLS. Todos los derechos reservados.

---

<div align="center">
  <img src="public/logo-claro.png" alt="Fundación NIKOLS" width="200">
  <br><br>
  <strong>Fundación NIKOLS</strong>
  <br>
  <em>Tu tienda online de confianza</em>
</div>
