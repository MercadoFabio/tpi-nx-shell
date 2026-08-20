# TPI Nx Demo · Shell

Shell Angular 22 administrado con Nx para demostrar la arquitectura multirepo modular del TPI.

## Repositorios

| Repositorio | Responsabilidad |
| --- | --- |
| [tpi-nx-shell](https://github.com/MercadoFabio/tpi-nx-shell) | Layout, navegación y router |
| [tpi-nx-usuarios](https://github.com/MercadoFabio/tpi-nx-usuarios) | Librería publicable de Usuarios |
| [tpi-nx-productos](https://github.com/MercadoFabio/tpi-nx-productos) | Librería publicable de Productos |

## Nx en este repo

El Shell es un workspace Nx independiente. Sus tareas se ejecutan con:

```bash
npx nx serve tpi-nx-shell
npx nx build tpi-nx-shell
npx nx graph
```

Las librerías se consumen desde GitHub Packages y sus rutas se cargan con lazy loading:

```ts
loadChildren: () =>
  import('@mercadofabio/nx-usuarios-lib').then((module) => module.usuariosRoutes);
```

## Integración

El workflow `actualizar-shell.yml` instala las versiones publicadas y valida el Shell con `npx nx build tpi-nx-shell`.

Configurar `SHELL_DISPATCH_TOKEN` en los tres repositorios con un PAT que tenga permisos para leer paquetes y disparar workflows.
