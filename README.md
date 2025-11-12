# E-commerce Backend - Proyecto Final

Backend de un e-commerce desarrollado con Node.js, Express, MongoDB y Socket.io.

## 🚀 Características Principales

### Arquitectura Profesional
- **Patrón Repository**: Capa de abstracción sobre DAOs
- **Capa de Servicios**: Lógica de negocio centralizada
- **DTOs**: Transferencia segura de datos
- **Middleware de Autorización**: Control de acceso por roles

### Autenticación y Seguridad
- JWT para autenticación
- Recuperación de contraseña por email
- Roles de usuario (admin, premium, user)
- Encriptación de contraseñas con bcrypt

### Gestión de Productos y Carritos
- CRUD completo de productos (solo admin)
- Gestión de carritos de compra
- Sistema de compras con tickets
- Validación de stock en tiempo real

### Sistema de Compras
- Tickets de compra generados automáticamente
- Confirmaciones por email
- Actualización automática de stock
- Soporte para restricciones por roles

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **Socket.io** - Comunicación en tiempo real
- **JWT** - Autenticación
- **bcrypt** - Encriptación de contraseñas
- **nodemailer** - Envío de emails
- **multer** - Manejo de archivos
- **express-handlebars** - Motor de plantillas

## 📁 Estructura del Proyecto

```
src/
├── app.js                 # Configuración principal de la aplicación
├── websocket.js           # Configuración de Socket.io
├── config/
│   └── passport.js        # Estrategias de Passport
├── dao/
│   ├── userDBManager.js   # DAO de usuarios
│   ├── productDBManager.js # DAO de productos
│   ├── cartDBManager.js   # DAO de carritos
│   └── models/
│       ├── userModel.js   # Modelo de usuario
│       ├── productModel.js # Modelo de producto
│       ├── cartModel.js   # Modelo de carrito
│       └── ticketModel.js # Modelo de ticket de compra
├── repositories/          # Capa Repository
│   ├── UserRepository.js
│   ├── ProductRepository.js
│   └── CartRepository.js
├── services/              # Capa de Servicios
│   ├── UserService.js
│   ├── ProductService.js
│   ├── CartService.js
│   └── PurchaseService.js
├── dto/                   # Data Transfer Objects
│   └── UserDTO.js
├── routes/                # Rutas de la API
│   ├── sessionsRouter.js  # Autenticación
│   ├── productRouter.js   # Productos
│   ├── cartRouter.js      # Carritos
│   └── usersRouter.js     # Usuarios
├── middlewares/           # Middlewares personalizados
│   └── auth.js            # Autenticación y autorización
├── utils/                 # Utilidades
│   ├── jwtUtil.js         # Utilidades JWT
│   ├── emailService.js    # Servicio de email
│   ├── multerUtil.js      # Configuración de multer
│   └── validationUtil.js  # Validaciones
└── views/                 # Vistas Handlebars
    ├── layouts/
    └── *.handlebars
```

## 🔧 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- MongoDB
- npm o yarn

### Instalación

1. **Clona el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd backend-ecommerce
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto con:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
   JWT_SECRET=tu_jwt_secret_aqui
   EMAIL_USER=tu_email@gmail.com
   EMAIL_PASS=tu_password_de_aplicacion
   FRONTEND_URL=http://localhost:3000
   ```

4. **Inicia el servidor:**
   ```bash
   npm start
   ```

El servidor estará corriendo en `http://localhost:8080`

## 📡 API Endpoints

### Autenticación
- `POST /api/sessions/register` - Registro de usuario
- `POST /api/sessions/login` - Inicio de sesión
- `GET /api/sessions/current` - Usuario actual (requiere auth)
- `POST /api/sessions/logout` - Cierre de sesión
- `POST /api/sessions/forgot-password` - Solicitar recuperación de contraseña
- `POST /api/sessions/reset-password` - Restablecer contraseña

### Productos (Admin)
- `GET /api/products` - Listar productos
- `GET /api/products/:pid` - Obtener producto por ID
- `POST /api/products` - Crear producto (admin)
- `PUT /api/products/:pid` - Actualizar producto (admin)
- `DELETE /api/products/:pid` - Eliminar producto (admin)

### Carritos
- `GET /api/carts/:cid` - Obtener carrito por ID
- `POST /api/carts` - Crear carrito
- `POST /api/carts/:cid/product/:pid` - Agregar producto al carrito
- `DELETE /api/carts/:cid/product/:pid` - Eliminar producto del carrito
- `PUT /api/carts/:cid` - Actualizar carrito completo
- `PUT /api/carts/:cid/product/:pid` - Actualizar cantidad de producto
- `DELETE /api/carts/:cid` - Vaciar carrito
- `POST /api/carts/:cid/purchase` - Realizar compra

## 🔐 Roles y Autorización

- **User**: Puede gestionar su propio carrito y realizar compras
- **Premium**: Usuario con beneficios adicionales
- **Admin**: Acceso completo a gestión de productos y usuarios

## 📧 Sistema de Email

Configurado para envío de:
- Confirmaciones de registro
- Recuperación de contraseña
- Confirmaciones de compra

## 🧪 Testing

Para ejecutar pruebas:
```bash
npm test
```

## 📝 Scripts Disponibles

- `npm start` - Inicia el servidor con nodemon
- `npm test` - Ejecuta las pruebas

## 🤝 Contribución

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👤 Autor

**Joaquin Cejas** - *Proyecto Final Backend II - CoderHouse*

---

**Nota**: Asegúrate de configurar correctamente las variables de entorno antes de ejecutar la aplicación en producción.
