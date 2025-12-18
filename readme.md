## 1
```
src/
 ├── app.js
 ├── server.js
 ├── config/
 │    └── database.js
 ├── models/
 │    ├── index.js
 │    ├── User.js
 │    ├── Company.js
 │    ├── Role.js
 │    ├── Permission.js
 │    ├── CompanyUser.js
 │    ├── RolePermission.js
 │    ├── ActivityLog.js
 │    └── Notification.js
 ├── routes/
 ├── controllers/
 ├── middlewares/
 └── services/
```

## 2 
```
src/
 ├── app.js            # Express app
 ├── server.js         # arranque
 ├── config/           # DB, env
 ├── models/           # Sequelize models
 ├── migrations/       # schema versionado
 ├── seeders/          # datos iniciales
 ├── routes/           # endpoints
 ├── controllers/      # HTTP logic
 ├── services/         # lógica de negocio
 ├── middlewares/      # auth, permisos
 └── utils/            # helpers
```