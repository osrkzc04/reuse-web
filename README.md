# 🌱 Reuse - Frontend

Frontend de la sistema de intercambio sostenible para estudiantes de la PUCE.

## 🚀 Tech Stack

- **React** 18.2.0
- **TypeScript** 5.0.0
- **Vite** 5.0.0
- **React Router** 6.20.0
- **TanStack Query** 5.17.0
- **React Hook Form** 7.49.0
- **Zod** 3.22.0
- **Tailwind CSS** 3.4.0
- **Lucide React** (iconos)

## 📁 Arquitectura

El proyecto sigue la metodología **Feature-Sliced Design** (FSD):

```
src/
├── app/          # Configuración de la app (router, providers, layouts)
├── pages/        # Páginas (composiciones)
├── widgets/      # Bloques grandes reutilizables (Navbar, Footer)
├── features/     # Acciones del usuario (login, create item)
├── entities/     # Entidades de dominio (user, offer, badge)
└── shared/       # Código compartido (UI, utils, API)
```

## 🛠️ Instalación

1. **Clonar el repositorio**

```bash
cd reuse-web
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar variables de entorno**

```bash
cp .env.example .env
```

Editar `.env` con tu configuración:

```env
VITE_API_BASE_URL=http://localhost:5002/api/v1
VITE_APP_NAME=Reuse
```

4. **Ejecutar servidor de desarrollo**

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 📝 Scripts Disponibles

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build de producción
npm run preview    # Preview del build
npm run lint       # Linter ESLint
npm run format     # Formatear código con Prettier
```

## 🎨 Paleta de Colores

- **Primary**: `#0F7C3E` (Verde sostenible)
- **Eco Lime**: `#A3E635`
- **Eco Leaf**: `#65A30D`
- **Eco Soft**: `#D9F99D`
- **Surface**: `#F8FAFC`

## 🔐 Autenticación y Autorización

La aplicación usa autenticación JWT con tokens de acceso y refresh:

- **Access Token**: Almacenado en `localStorage`
- **Refresh Token**: Automáticamente renovado cuando expira
- **Email**: Solo se permiten correos `@puce.edu.ec`

### Guards de Rutas

| Guard | Descripción | Uso |
|-------|-------------|-----|
| `ProtectedRoute` | Requiere usuario autenticado | Todas las rutas `/app/*` |
| `GuestRoute` | Solo usuarios no autenticados | `/auth` |
| `AdminRoute` | Solo admin/moderador | `/app/admin` |
| `StudentOnlyRoute` | Solo estudiantes (bloquea admin/mod) | Crear ofertas, retos, mensajes |

### Control de Acceso por Roles

```typescript
// Roles disponibles
type Role = 'estudiante' | 'moderador' | 'administrador'

// Ejemplo de uso
const isAdmin = user?.role === 'administrador' || user?.role === 'moderador'
```

**Restricciones para Admin/Moderador:**
- ❌ No pueden crear ofertas
- ❌ No pueden enviar mensajes
- ❌ No participan en retos
- ❌ No aparecen en rankings
- ✅ Pueden ver el feed y rankings
- ✅ Acceso al panel de administración

## 📄 Páginas Principales

### Públicas

- `/` - Landing page
- `/auth` - Login/Registro

### Autenticadas

- `/app/feed` - Explorar ofertas
- `/app/item/:id` - Detalle de objeto
- `/app/item/create` - Crear oferta
- `/app/my-items` - Mis publicaciones
- `/app/messages` - Lista de conversaciones
- `/app/chat/:chatId` - Chat individual
- `/app/ranking` - Tabla de posiciones
- `/app/challenges` - Retos activos
- `/app/profile` - Mi perfil
- `/app/notifications` - Centro de notificaciones
- `/app/badges` - Insignias desbloqueadas
- `/app/history` - Historial de intercambios
- `/app/admin` - Panel administrativo (solo admin/moderador)

## 🔧 Integración con API

El frontend se comunica con el backend FastAPI a través de Axios:

- **Base URL**: Configurada en `.env`
- **Interceptors**: Manejo automático de tokens y errores
- **TanStack Query**: Caché y sincronización de datos

## 🎯 Características

- ✅ Autenticación JWT con verificación de email
- ✅ Protected/Guest/Admin routes
- ✅ Responsive design (mobile-first)
- ✅ Sistema de gamificación (puntos, niveles, badges)
- ✅ Chat entre usuarios
- ✅ Filtros y búsqueda avanzada
- ✅ Validación de formularios (React Hook Form + Zod)
- ✅ Estados de carga y error
- ✅ Panel administrativo
- ✅ Sistema de intercambios con confirmación dual

## 🚧 Roadmap

- [ ] WebSocket para chat real-time
- [ ] Notificaciones push
- [ ] PWA support
- [ ] Tests unitarios y E2E
- [ ] Internacionalización (i18n)

## 📚 Documentación Adicional

- [Feature-Sliced Design](https://feature-sliced.design/)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/)
- [React Hook Form](https://react-hook-form.com/)

## 👥 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es parte del proyecto Reuse para la PUCE.

---

Hecho con 💚 por estudiantes de la PUCE
