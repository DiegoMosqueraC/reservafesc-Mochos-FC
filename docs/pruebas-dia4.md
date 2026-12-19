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

## Página `login.html`

Probada con los cambios del PR #36.

| Caso | Resultado esperado | Resultado obtenido | Estado |
| --- | --- | --- | --- |
| Enlace "Ingresar" desde las otras dos páginas | Abre `login.html` | Abre `login.html` | Correcto |
| Enlaces "Aulas" y "Reservar" desde `login.html` | Abren sus páginas | Abren sus páginas | Correcto |
| Vista a 390, 768 y 1280 px | Sin barra horizontal | Sin barra horizontal | Correcto |

Al enviar el formulario, el navegador va a `/login`, que todavía no existe porque no hay servidor.

## Consola

- `index.html`, `reserva.html` y `login.html` no muestran errores de JavaScript.

## Hallazgos

- En la revisión del PR #37 apareció el error `buscarAula is not defined`: el código usaba funciones que no están en `js/datos.js`. Se corrigió en el PR #38.
- En la primera revisión del PR #36, `login.html` cargaba `js/reserva.js`, que es del formulario de reserva y daba error al pulsar "Ingresar". Se corrigió en el mismo PR.
- El archivo vacío `clar` sigue en la raíz del repositorio. Falta eliminarlo en una rama aparte.
