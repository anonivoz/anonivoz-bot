# AnoniVoz — Servidor y Bot de Telegram

Sistema de recepción anónima de denuncias escolares para la Red de Unidades Educativas Fe y Alegría del Ecuador. Permite que los estudiantes reporten situaciones de acoso o riesgo a través de un chat en Telegram sin revelar su identidad.

---

## Descripción

El servidor expone dos funciones principales:

- **Bot de Telegram**: guía al estudiante paso a paso para describir el incidente. Clasifica la denuncia por tipo y prioridad de forma automática.
- **API REST**: recibe las solicitudes del panel web de administración (Angular), gestiona la autenticación del personal DECE y expone los datos de las denuncias e instituciones.

El sistema admite múltiples instituciones en paralelo. Cada unidad educativa tiene su propio código de acceso y sus datos están completamente aislados de las demás.

---

## Tecnologías utilizadas

| Capa | Tecnología |
|------|-----------|
| Framework del servidor | NestJS 10 |
| Bot de Telegram | Telegraf 4 |
| Base de datos | PostgreSQL 15 |
| ORM | Prisma 5 |
| Autenticación | JWT (Passport) |
| Validación | class-validator |

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v20 o superior
- npm v9 o superior
- Una base de datos PostgreSQL (local o en la nube — por ejemplo, [Neon](https://neon.tech))
- Un bot de Telegram creado con [@BotFather](https://t.me/BotFather)
- [ngrok](https://ngrok.com/) para pruebas locales con webhook

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/anonivoz/anonivoz-bot.git
cd anonivoz-bot
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus valores reales (ver sección **Variables de entorno**).

### 4. Sincronizar la base de datos

```bash
npx prisma db push
```

### 5. Generar el cliente de Prisma

```bash
npx prisma generate
```

### 6. Iniciar en modo desarrollo

```bash
npm run start:dev
```

---

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto. **Nunca subas este archivo a Git.**

```env
# Conexión a la base de datos PostgreSQL
DATABASE_URL="postgresql://usuario:contraseña@host:5432/nombre_bd"

# Token del bot de Telegram (obtenido con @BotFather en Telegram)
TELEGRAM_BOT_TOKEN="tu_token_aqui"

# Clave secreta para firmar los tokens de sesión JWT
JWT_SECRET="cadena_aleatoria_larga_y_segura"

# Clave para que el personal DECE cree su cuenta en el panel
REGISTRATION_KEY="clave_de_registro_dece"

# Clave para crear la cuenta del administrador global
ADMIN_REGISTRATION_KEY="clave_de_registro_admin"

# Clave de acceso al servicio externo de procesamiento de texto
GROQ_API_KEY="tu_api_key_aqui"

# URL pública del servidor (ngrok en desarrollo, dominio real en producción)
WEBHOOK_URL="https://tu-dominio.com"

# Puerto del servidor (opcional, por defecto 3000)
PORT=3000
```

> **Nota:** El archivo `.env` está en `.gitignore` y nunca se sube al repositorio.
> Comparte las claves con el equipo a través de un canal seguro (gestor de contraseñas, etc.).

---

## Cómo ejecutar localmente

### Modo desarrollo (recarga automática)

```bash
npm run start:dev
```

### Configurar el webhook de Telegram con ngrok

```bash
# En una terminal aparte
ngrok http 3000
```

Copia la URL HTTPS generada por ngrok (por ejemplo `https://abc123.ngrok-free.app`) y colócala en la variable `WEBHOOK_URL` de tu `.env`. Reinicia el servidor.

### Modo producción

```bash
npm run build
npm run start:prod
```

### Comandos de Prisma

```bash
npx prisma studio        # Ver y editar los datos en el navegador
npx prisma db push       # Sincronizar el esquema con la base de datos
npx prisma generate      # Regenerar el cliente Prisma
```

---

## Estructura de carpetas

```
anonivoz-bot/
├── prisma/
│   └── schema.prisma        # Esquema completo de la base de datos
├── src/
│   ├── auth/                # Autenticación JWT para el panel web
│   ├── bot/                 # Lógica del bot de Telegram
│   │   ├── scenes/          # Flujos de conversación (denuncia, apoyo, información)
│   │   └── bot.module.ts
│   ├── reports/             # Gestión de denuncias (CRUD, estados, notas)
│   ├── institutions/        # Gestión de instituciones educativas
│   ├── dece/                # Gestión del personal DECE
│   ├── analytics/           # Estadísticas de uso del bot y de denuncias
│   ├── admin/               # Administración global del sistema
│   ├── audit/               # Registro de inicios de sesión
│   └── main.ts              # Punto de entrada de la aplicación
├── .env.example             # Plantilla de variables de entorno (sin valores reales)
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

---

## Endpoints principales de la API

Todos los endpoints protegidos requieren el encabezado `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/login` | Iniciar sesión (personal DECE) |
| POST | `/auth/login-admin` | Iniciar sesión (administrador) |
| POST | `/auth/bootstrap-admin` | Crear el primer administrador |
| POST | `/auth/register` | Registrar nuevo miembro DECE |
| GET | `/reports` | Listar denuncias con filtros |
| GET | `/reports/:id` | Ver detalle de una denuncia |
| PATCH | `/reports/:id/status` | Cambiar estado de la denuncia |
| POST | `/reports/:id/notes` | Añadir nota interna |
| GET | `/institutions` | Listar instituciones |
| POST | `/institutions` | Crear institución |
| GET | `/dece` | Listar personal DECE |
| GET | `/analytics/bot` | Estadísticas de uso del bot |
| GET | `/audit/login-logs` | Historial de accesos del personal |

---

## Licencia

Este proyecto está distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](./LICENSE) para más información.
