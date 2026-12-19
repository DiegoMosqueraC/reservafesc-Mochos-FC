# reservafesc-Mochos-FC
Aplicación web para reservar aulas y equipos del programa.

Integrantes: Jose Vera, Manuel Suárez, Camilo Jaimes, Diego Mosquera


## Reglas del equipo

1. `main` siempre debe funcionar: nadie hace commit directo a `main`.
2. Cada tarea vive en una rama `feature/<tema>`.
3. Nadie fusiona su propio pull request; se necesita al menos una aprobación.
4. Los mensajes de commit van en inglés con la forma `tipo: descripción` (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`).
5. Nunca se suben contraseñas, claves ni archivos `.env`.

## Cómo ejecutar el proyecto

1. Clonar el repositorio: `git clone <url-del-repositorio>`
2. Abrir la carpeta del proyecto en VS Code y ejecutar `index.html` en el navegador (o usar Live Server).

## Nota sobre conflictos de fusión (Merge Conflicts)

* **¿Por qué ocurrió el conflicto?** Varios integrantes modificamos exactamente la misma línea (`Integrantes:`) del archivo `README.md` en ramas distintas de forma paralela, por lo que Git no podía decidir automáticamente qué versión conservar al fusionar hacia `main`.
* **¿Cómo evitarlo?** Dividiendo el trabajo por archivos o componentes distintos para cada integrante, comunicando en el equipo qué archivo está editando cada uno y ejecutando `git pull origin main` con frecuencia antes de abrir un Pull Request.

## Diseño

Las pantallas de ReservaFESC (listado de aulas y formulario de reserva) están diseñadas en Figma:

[Ver el diseño en Figma](https://www.figma.com/design/GjPFLiwoUqB9MzCcZE4Aep/Sin-t%C3%ADtulo?node-id=0-1&t=IPUkOR3oeDKORMkr-1)

## Sitio publicado

Sitio publicado: <https://diegomosquerac.github.io/reservafesc-Mochos-FC/>
