# NutriTEC

Aplicación web de nutrición con tres roles: administrador, nutricionista y cliente. Proyecto académico del Instituto Tecnológico de Costa Rica.

> Respaldo sin historial de commits del repositorio del equipo (privado).

## Arquitectura

| Parte | Tecnología | Carpeta |
|---|---|---|
| Web | Angular 18 con SSR (Express) y Bootstrap 5 | `my-app/` |
| API REST | ASP.NET Core, controladores para administradores, nutricionistas, pacientes, productos y usuarios | `DB/JsonDatabaseAPI/` |
| Datos | Archivo JSON (`datastore.json`) manejado por `JsonDatabaseService` | `DB/JsonDatabaseAPI/Models/` |

Vistas por rol: inicio y bienvenida; administrador (general y reportes); nutricionista (gestión de platillos y asociación de clientes); cliente (general y planes).

## Cómo ejecutarlo

```
cd DB/JsonDatabaseAPI
dotnet run
```

```
cd my-app
npm install
ng serve
```

## Equipo

Randall Bryan Bolaños López (Randall-BL) y luisdi28. Randall hizo el inicio de sesión y el registro, los reportes, los platillos y la asociación de clientes con el nutricionista.
