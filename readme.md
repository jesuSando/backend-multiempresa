# Backend Multiempresa – Setup & Run

Backend Node.js + Express + Sequelize (MySQL)
Diseñado para sistemas multiempresa con roles, permisos, actividad y notificaciones.

## Setup en DEV

### 1. Instalar dependencias 

```bash
npm install
```

### 2. Crear la base de datos

```bash
npm run db:init
```

### 3. Crear las tablas

```bash
npm run db:sync
```
Este paso:
- solo se usa la primera vez
- crea las tablas desde los modelos
- no se usa en producción

### 4. Inyectar datos de prueba

```bash
npm run db:seed
```
Esto crea:
- empresa demo
- rol admin
- usuario admin
- Credenciales por defecto (dev):

    ```txt
    email: admin@demo.com
    password: admin123
    ```

### 5. Levantar el servidor

```bash
npm run dev
```

## Setup en PROD

### Orden correcto: 
```
npm install
npx sequelize-cli db:migrate
npm start
```
En producción:
- el schema se gestiona solo con migrations
- los datos iniciales se cargan con seeders controlados
- el server nunca modifica la DB