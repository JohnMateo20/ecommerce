# 🚀 Guía de Instalación Rápida - NIKOLS Tienda Online

## Paso 1: Instalar Node.js

1. Descargar de: https://nodejs.org/
2. Ejecutar el instalador
3. Seguir los pasos del asistente
4. Reiniciar el equipo

### Verificar instalación:
```bash
node --version
npm --version
```

---

## Paso 2: Instalar Dependencias del Proyecto

Abrir terminal (CMD o PowerShell) y ejecutar:

```bash
cd C:\Users\User\OneDrive\Desktop\Proyecto\ecommerce
npm install
```

---

## Paso 3: Construir el Proyecto

```bash
npm run build
```

---

## Paso 4: Desplegar en XAMPP

### 4.1 Instalar XAMPP
- Descargar de: https://www.apachefriends.org/
- Instalar con opciones por defecto

### 4.2 Copiar archivos
```bash
xcopy /E /I /Y "C:\Users\User\OneDrive\Desktop\Proyecto\ecommerce\out\*" "C:\xampp\htdocs\ecommerce\"
```

### 4.3 Iniciar Apache
- Abrir **XAMPP Control Panel**
- Click en **Start** junto a Apache

### 4.4 Abrir en navegador
```
http://localhost/ecommerce/
```

---

## 🔄 Actualizar Cambios

Cada vez que hagas cambios en el código:

```bash
cd C:\Users\User\OneDrive\Desktop\Proyecto\ecommerce
npm run build
xcopy /E /I /Y "out\*" "C:\xampp\htdocs\ecommerce\"
```

---

## ❓ Solución de Problemas

### Error: "npm no se reconoce"
- Agregar Node.js al PATH del sistema
- O usar la ruta completa: `"C:\Program Files\nodejs\npm.cmd"`

### Error: "Puerto 80 en uso"
- Cerrar Skype u otras aplicaciones que usen el puerto 80
- O cambiar el puerto de Apache en XAMPP

### Página en blanco
- Presionar `Ctrl + Shift + R` para refrescar sin caché
- Verificar que Apache esté corriendo

---

## 📞 Soporte

Para dudas o problemas, contactar al desarrollador.
