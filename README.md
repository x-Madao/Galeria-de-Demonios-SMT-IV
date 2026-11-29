# Demonic Compendium

![Home](<./screenshots/Home.png>)

## Descripción
Demonic Compendium es una aplicación web inspirada en el videojuego Shin Megami Tensei IV que permite consultar el compendio de demonios, administrar una colección personal y gestionar una cuenta de usuario.

## Características

Algunas de sus de funcionalidades incluyen:

Usuarios

- Registro e inicio de sesión.
- Persistencia de sesión.
- Perfil de usuario.
- Modificación de datos.
- Cambio de contraseña.
- Eliminación de cuenta.

Demonios

- Lista completa de demonios.
- Búsqueda.
- Filtros.
- Paginación.
- Marcar demonios obtenidos.
- Enlaces a información y fusiones.

## Tecnologías utilizadas

Frontend
- React
- React Router
- CSS

Backend
- Node.js
- Express
- Sequelize
- PostgreSQL
- Joi

## Instalación
Clonar el repositorio


```bash
git clone https://github.com/x-Madao/Galeria-de-Demonios-SMT-IV
```

Instalar dependencias del backend y ejecutar

```bash
cd '.\demons collection Backend\'
npm install
npm run dev
```

Regresar a la carpeta principal
```bash
cd ..
```

Instalar dependencias del frontend y ejecutar

```bash
cd '.\demons collection Frontend\'
npm install
npm run dev
```
La pagina se ejecuta en la URL: http://localhost:5173/

## API

| Método | Endpoint       | Descripción                    |
| ------ | -------------- | ------------------------------ |
| GET    | `/demons`      | Obtiene el listado de demonios |
| POST   | `/users`       | Registro de usuario            |
| POST   | `/users/login` | Inicio de sesión               |
| PATCH  | `/users/:id`   | Actualización de usuario       |
| DELETE | `/users/:id`   | Eliminación de usuario         |

## Despliegue

La API se ejecuta como una Neon Function y usa PostgreSQL del branch `production`.
Desde la carpeta del backend, ejecuta `neon deploy` para desplegarla. La URL se
puede consultar con `neon functions get api`.

En Vercel, configura `VITE_API_URL` con esa URL y vuelve a desplegar el frontend.
El frontend elimina automáticamente la barra final de la URL.

Esta API de portafolio no implementa autenticación de sesiones y almacena las
contraseñas sin hash. No la uses con cuentas ni contraseñas reales.


## Próximas mejoras

- Hash de contraseñas (bcrypt)
- JWT 
- Convertirlo en PWA

## Autor
Nombre: Nicolas Cao

GitHub: https://github.com/x-Madao

LinkedIn: https://www.linkedin.com/in/nicolas-cao/