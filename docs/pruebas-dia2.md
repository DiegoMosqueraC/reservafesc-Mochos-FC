# Pruebas funcionales - Día 2

## Pruebas en `index.html`
- **Enlace "Aulas":** Recarga correctamente `index.html`.
- **Enlace "Reservar" (menú y botones de tarjetas):** Redirigen correctamente a `reserva.html`.
- **Enlace "Ingresar":** Muestra error de archivo no encontrado (`ERR_FILE_NOT_FOUND`), comportamiento esperado porque `login.html` se desarrolla en una siguiente sesión.

## Pruebas en `reserva.html`
- **Enlace "Aulas":** Regresa correctamente a `index.html`.
- **Validación de formulario:** El campo fecha bloquea el envío si está vacío (`required`). Al enviar con datos completos apunta a `/reservas` por método `POST` (sin servidor activo aún).

## Hallazgos
- Existe un archivo vacío llamado `clar` en la raíz del repositorio, que no corresponde a ninguna página del proyecto. Se recomienda eliminarlo en una rama aparte mediante PR.