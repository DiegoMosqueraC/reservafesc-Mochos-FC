# Guion de la demostración · Sprint 1 · ReservaFESC

**Duración total:** 5 minutos
**Responsable del guion:** José Miguel

| Parte | Quién | Tiempo |
|---|---|---|
| 1. Meta del Sprint | José Miguel | 0:30 |
| 2. HU1 · Listado de aulas | [Manuel Suarez] | 1:00 |
| 3. HU5 · Filtro de aulas | [Diego Mosquera] | 1:00 |
| 4. HU3 · Formulario de reserva y datos de prueba | Camilo Jaimes | 1:30 |
| 5. Qué no quedó | Diego Mosquera | 0:30 |
| 6. Aprendizaje del equipo | Todo el equipo | 0:30 |
| **Total** | | **5:00** |

---

## 1. Meta del Sprint (0:00 – 0:30) · José Miguel

> "Nuestra meta en este Sprint era que un estudiante pudiera ver las aulas disponibles, filtrarlas y enviar una solicitud de reserva desde el navegador."

Mostrar la página de inicio de ReservaFESC.

## 2. HU1 · Listado de aulas (0:30 – 1:30) · Manuel Suarez

- Abrir `index.html`.
- Mostrar que aparecen las aulas con su nombre y capacidad (A103, B201, C305).
- Explicar en una frase de dónde salen los datos (`js/datos.js`).

## 3. HU5 · Filtro de aulas (1:30 – 2:30) · Diego Mosquera

- Usar el filtro para mostrar solo algunas aulas.
- Mostrar un caso en el que el filtro sí encuentra aulas y otro en el que no encuentra ninguna.

## 4. HU3 · Formulario de reserva (2:30 – 4:00) · Camilo Jaimes

- Abrir `reserva.html`.
- Llenar el formulario con los datos de prueba de la tabla del Lab 4 y mostrar el mensaje que aparece en cada caso:

| Caso | Aula | Personas | Resultado esperado |
|---|---|---|---|
| Aula ocupada | [aula marcada como no libre] | 10 | «Aula ocupada» |
| Sin cupo | B201 (20 puestos) | 25 | «Sin cupo» |
| Reserva correcta | A103 (30 puestos) | 25 | «Reserva enviada» |

- Resaltar que la página no se recarga al enviar (`evento.preventDefault()`).

## 5. Qué no quedó (4:00 – 4:30) · Diego Mosquera

- Las reservas no se guardan en un servidor: si se recarga la página, se pierden.
- No se valida que la fecha no haya pasado.
- El inicio de sesión (`login.html`) todavía no funciona.

## 6. Aprendizaje del equipo (4:30 – 5:00) · Todo el equipo

> "Aprendimos a trabajar con ramas y pull requests: cada uno trabajó en su propia rama y esperamos a que la base estuviera fusionada antes de empezar, lo que nos evitó conflictos."

---
