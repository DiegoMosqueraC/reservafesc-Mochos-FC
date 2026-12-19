# Pruebas funcionales - Día 4

Pruebas hechas en Chrome con todo fusionado en `main` y la consola abierta (F12).

## Buscador en `index.html`

| Caso | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- |
| Escribir `1` | A103, B201 y D110 | A103, B201 y D110 | Correcto |
| Escribir `b2` | B201 | B201 | Correcto |
| Escribir `zzz` | Lista vacía | Lista vacía | Correcto |

## Formulario en `reserva.html`

| Caso | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- |
| A103 con 20 personas | Reserva enviada | Reserva enviada | Correcto |
| A103 con 40 personas | Sin cupo | Sin cupo | Correcto |
| B201 con 5 personas | Aula ocupada | Aula ocupada | Correcto |

La página no se recarga al enviar el formulario.

## Consola

- `index.html` y `reserva.html` no muestran errores.

## Hallazgos

- En la revisión del PR #37 apareció el error `buscarAula is not defined`: el código usaba funciones que no están en `js/datos.js`. Se corrigió en el PR #38.
- El enlace "Ingresar" todavía no abre, porque `login.html` sigue en revisión en el PR #36.
- El archivo vacío `clar` sigue en la raíz del repositorio. Falta eliminarlo en una rama aparte.
