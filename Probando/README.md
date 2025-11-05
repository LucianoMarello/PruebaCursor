# E-Commerce Admin Dashboard

E-commerce completo con dashboard administrativo, sistema de autenticación JWT, gestión de productos y órdenes, gráficos interactivos, dark mode, diseño responsive y accesibilidad WCAG 2.1 AA.

## 🚀 Características

- ✅ **Dashboard Administrativo** con métricas, gráficos y actividad reciente
- ✅ **Autenticación JWT** con login/logout y protección de rutas
- ✅ **CRUD de Productos** con paginación, búsqueda y filtros
- ✅ **Gestión de Órdenes** (lista, detalle, cambio de estado, exportar)
- ✅ **Gráficos interactivos** con Recharts
- ✅ **Dark Mode** con persistencia
- ✅ **Diseño Responsive** completo
- ✅ **Accesibilidad WCAG 2.1 AA**

## 🛠 Stack Tecnológico

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** para styling
- **Zustand** para state management
- **React Query** (TanStack Query) para data fetching
- **React Router** para navegación
- **Framer Motion** para animaciones
- **Recharts** para gráficos

## 📦 Instalación

1. Clona el repositorio:

```bash
git clone <repository-url>
cd e-commerce-admin
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

4. Inicia el servidor de desarrollo:

```bash
npm run dev
```

5. Abre tu navegador en `http://localhost:5173`

## 🔐 Credenciales de Prueba

- **Email**: `admin@example.com`
- **Contraseña**: `admin123`

## 📁 Estructura del Proyecto

```
src/
├── api/              # Servicios de API
├── components/       # Componentes React
│   ├── auth/        # Componentes de autenticación
│   ├── dashboard/   # Componentes del dashboard
│   ├── layout/      # Componentes de layout
│   ├── orders/      # Componentes de órdenes
│   ├── products/    # Componentes de productos
│   └── ui/          # Componentes UI reutilizables
├── hooks/           # Custom hooks
├── store/           # Zustand stores
├── types/           # TypeScript types
├── utils/           # Utilidades
└── styles/          # Estilos globales
```

## 🎯 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🌐 Deploy en Vercel

1. Conecta tu repositorio de GitHub a Vercel
2. Configura las variables de entorno en Vercel
3. Vercel detectará automáticamente la configuración de Vite
4. El deploy se realizará automáticamente en cada push a la rama principal

### Configuración de Vercel

El proyecto incluye un archivo `vercel.json` con la configuración necesaria para el deploy.

## ♿ Accesibilidad

El proyecto cumple con los estándares WCAG 2.1 AA:

- ✅ Navegación por teclado completa
- ✅ ARIA labels en todos los componentes interactivos
- ✅ Contraste de colores adecuado (4.5:1 para texto normal)
- ✅ Focus visible en todos los elementos
- ✅ Semantic HTML
- ✅ Textos alternativos en imágenes
- ✅ Formularios con labels asociados

## 📊 Lighthouse Score

El proyecto está optimizado para alcanzar un Lighthouse score > 90 en todas las categorías:

- Performance
- Accessibility
- Best Practices
- SEO

## 🎨 Dark Mode

El dark mode está implementado con:

- Persistencia en localStorage
- Detección de preferencia del sistema
- Transiciones suaves entre temas

## 📱 Responsive Design

El diseño es completamente responsive con breakpoints para:

- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env` con las siguientes variables:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=E-Commerce Admin
```

## 📝 Notas

- Las APIs están mockeadas para desarrollo. En producción, reemplaza los servicios en `src/api/` con llamadas reales.
- El JWT token se almacena en localStorage. En producción, considera usar cookies httpOnly.
- Los datos mock se generan aleatoriamente en cada carga de la página.

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

Desarrollado como parte del plan de implementación para E-Commerce Admin Dashboard.

---

**¡Disfruta del código!** 🚀
