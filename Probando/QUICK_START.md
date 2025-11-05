# Guía de Inicio Rápido

## 🚀 Pasos para Ejecutar el Proyecto

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=E-Commerce Admin
```

### 3. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 4. Iniciar Sesión

Usa las siguientes credenciales:

- **Email**: `admin@example.com`
- **Contraseña**: `admin123`

## 📦 Build para Producción

```bash
npm run build
```

El build se generará en la carpeta `dist/`

## 🧪 Previsualizar Build

```bash
npm run preview
```

## 🌐 Deploy en Vercel

1. **Instalar Vercel CLI** (opcional):

```bash
npm i -g vercel
```

2. **Deploy**:

```bash
vercel
```

O conecta tu repositorio de GitHub directamente en [vercel.com](https://vercel.com)

## 📝 Notas Importantes

- Las APIs están **mockeadas** para desarrollo
- Los datos se generan aleatoriamente en cada carga
- El JWT token se almacena en `localStorage`
- El tema se guarda en `localStorage`

## 🔧 Solución de Problemas

### Error: Cannot find module

Ejecuta nuevamente:

```bash
npm install
```

### Error: Port already in use

Cambia el puerto en `vite.config.ts` o usa:

```bash
npm run dev -- --port 3001
```

### Problemas con TypeScript

Ejecuta:

```bash
npx tsc --noEmit
```

## 📚 Próximos Pasos

1. Reemplaza las APIs mock con servicios reales
2. Configura variables de entorno en producción
3. Optimiza imágenes y assets
4. Configura analytics y monitoreo
5. Implementa tests unitarios y E2E
