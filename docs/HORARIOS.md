# Horarios IUTECP — alcance en este fork

Este documento registra el trabajo de horarios en el fork `MrGiuseppe/qr_iutecp`, separado del repositorio original de asistencias.

## Sprint 1 (aceptado)

El sprint 1 cubrió el levantamiento de información y el workflow interactivo del panel administrativo. No incluye lógica de asignación, cruces de horario ni conexión con el código QR.

La pantalla **Data Maestra** (`/admin/data_maestra.php`) muestra cuatro catálogos:

1. Carga horaria (bloques por día y turno)
2. Malla académica (asignaturas, carrera, nivel, horas semanales, U.C. y tipo)
3. Carga de profesores
4. Carga de aulas

En esta fase los datos viven en el navegador (`localStorage`). Sirven para revisar el flujo, no para operar el instituto.

## Datos no oficiales

Las materias, aulas, profesores y bloques de demostración **no son los listados vigentes**. Se usaron para presentar la propuesta. Cuando existan catálogos oficiales, se cargarán sobre la base real. Hasta entonces no deben tratarse como información institucional.

En la malla, **tipo** significa `Obligatoria` o `Electiva`, igual que en la tabla `cursos`.

En aulas, el prototipo ya contempla código, tipo, capacidad, ubicación y estado. El **piso** formará parte de la base real. **Sede** no es un dato obligatorio mientras cada campus pueda operar por separado. Si más adelante se unifican todas las sedes en un solo sistema, se agregará sede para estadísticas generales.

## Asistencias

El sistema de asistencias no se modifica en esta fase:

- El profesor sigue generando el QR como hasta ahora.
- El estudiante sigue registrando asistencia con el flujo actual.
- `cursos.horario` y `cursos.aula` siguen siendo texto.
- Las pantallas de horario de estudiante y profesor permanecen como están.

El enlace entre horario y asistencia queda para un sprint posterior, cuando exista la asignación por bloque.

## Trabajo en el fork

Cada avance de horarios se hace en una rama propia y se integra a `dev` de este fork mediante Pull Request. El objetivo es poder unificar después con el proyecto original sin inconsistencias en asistencias.

La siguiente fase prevista es pasar Data Maestra a MariaDB, con catálogos listos para carga oficial y solo datos mínimos de prueba, marcados como no oficiales. Siguen fuera de esa fase la asignación de clases, la carga masiva desde Excel y cualquier cambio en el motor QR.
