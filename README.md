<p align="center">
  <img src="docs/assets/banner.png" alt="QR IUTECP — Sistema de Control de Asistencia Universitaria" width="100%">
</p>

<p align="center">
  <a href="#vistas-del-sistema">Vistas</a> ·
  <a href="#portales-y-motor-antifraude">Portales</a> ·
  <a href="#desarrollo-local-ddev">Desarrollo local</a> ·
  <a href="#despliegue-en-producción">Producción</a> ·
  <a href="#identidad-visual">Identidad visual</a>
</p>

---

## Vistas del sistema

### Portal de Administración

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/1panel_principal.png" alt="Panel principal administrativo QR IUTECP">
      <p align="center"><sub>Dashboard semanal y alertas de inasistencia</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/2gestion_de_entidades.png" alt="Gestión de usuarios, materias e inscripciones">
      <p align="center"><sub>Gestión de entidades y carga masiva CSV</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/3reportes_y_datos.png" alt="Reportes de asistencia y métricas de riesgo">
      <p align="center"><sub>Reportes y seguimiento de riesgo académico</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/4seguridad_y_accesos.png" alt="Auditoría de seguridad y respaldos">
      <p align="center"><sub>Seguridad, bitácora de auditoría y respaldos</sub></p>
    </td>
  </tr>
</table>

### Portal del Profesor

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="docs/screenshots/profegenerar_qr.png" alt="Generación de QR dinámico por el docente">
      <p align="center"><sub>Generador de QR rotativo (15s)</sub></p>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/profeasistencias.png" alt="Listado de asistencias y justificaciones del docente">
      <p align="center"><sub>Asistencias y justificación auditada</sub></p>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/profeajustes.png" alt="Ajustes del docente">
      <p align="center"><sub>Ajustes de sesión y perfil</sub></p>
    </td>
  </tr>
</table>

### Portal del Estudiante

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="docs/screenshots/alumnoinicio.png" alt="Portal del estudiante QR IUTECP">
      <p align="center"><sub>Inicio: materias, racha y puntualidad</sub></p>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/alumnoescaneo.png" alt="Escáner QR con cámara en el navegador">
      <p align="center"><sub>Escáner QR en navegador (jsQR)</sub></p>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/alumnohistorial.png" alt="Historial de 12 semanas del estudiante">
      <p align="center"><sub>Historial de 12 semanas</sub></p>
    </td>
  </tr>
</table>

## Portales y motor antifraude

El sistema opera sobre un calendario académico de **12 semanas** (`America/Caracas`, UTC-4) con tokens QR firmados con **HMAC** que rotan cada **15 segundos** (`QR_ROTATION_SECONDS`) para evitar el reenvío de capturas. Al cerrar cada sesión, un barrido transaccional marca automáticamente como ausentes a los inscritos sin registro.

| Portal | Ruta | Capacidades principales |
| :--- | :--- | :--- |
| **Estudiante** | `/estudiante/` | Escáner QR con cámara (`jsQR` + `getUserMedia`), resumen de materias, racha y puntualidad, desglose de 12 semanas y cambio obligatorio de contraseña en primer ingreso. |
| **Profesor** | `/profesor/` | Emisión de QR dinámico (`phpqrcode`), ventanas de tolerancia/expiración (`hora_inicio`, `hora_tolerancia`, `hora_expiracion`), contador de escaneos en vivo, cierre de sesión y justificación manual auditada. |
| **Administración** | `/admin/` | Dashboard semanal de asistencia vs. inasistencia, alertas de riesgo (**≥25 % preventivo**, **≥30 % crítico**), carga masiva CSV/Terna.net, CRUD de usuarios/materias, actas de retiro (`actas.php`), respaldos de BD y bitácora de auditoría (`seguridad.php`). |

## Stack y estructura

- **Backend:** PHP nativo (**8.4** en DDEV / **8.2-FPM-alpine** en Docker de producción) con PDO (`pdo_mysql`, `gd`, `mbstring`, `zip`, `opcache`), MariaDB 11.8 y Nginx.
- **Frontend:** HTML5, CSS3 y JS vanilla (sin frameworks pesados para equipos móviles de gama baja), `jsQR`, `phpqrcode`, tour guiado (`tour.js`) y PWA (`manifest.php`, `sw.js`).

```text
qr_iutecp/
├── bin/               # migrate.php, seed.php, mode-dev.sh, mode-demo.sh
├── database/          # Esquema base y migraciones SQL
├── deploy/            # Dockerfiles, Nginx, Cloudflare Tunnel y scripts LAN offline
├── docs/              # Documentación, capturas y assets
├── includes/          # Sesión, PDO, helpers QR/HMAC, PWA head y utilidades
└── public/            # Document root: admin/, profesor/, estudiante/, assets/
```

## Desarrollo local (DDEV)

Requiere [Docker](https://docs.docker.com/) y [DDEV](https://ddev.readthedocs.io/).

```bash
git clone https://github.com/fernandorodriguezrada/qr_iutecp.git
cd qr_iutecp
git checkout dev
ddev start
ddev exec php bin/migrate.php
ddev exec php bin/seed.php
```

- **Aplicación (HTTPS):** `https://qr-iutecp.ddev.site` (HTTP: `http://localhost:8080`)
- **Adminer (BD):** `https://qr-iutecp.ddev.site:9101`

### Modos de ejecución rápidos

```bash
./bin/mode-dev.sh            # Entorno de desarrollo (DDEV)
./bin/mode-demo.sh           # Demo pública vía Cloudflare Tunnel
./bin/mode-demo.sh --local   # Demo local en http://localhost:8080
```

### Credenciales de prueba (seed)

| Rol | Usuario / Cédula | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin` | `admin123` |
| **Estudiante demo** | `30000001` | `123456` |
| **Profesores (5.º semestre)** | `prof_ingles` · `prof_estructura` · `prof_sistemas` · `prof_telematica` · `prof_investigacion` · `prof_proyecto` | `profe123` |

## Despliegue en producción

### Opción A: Web con HTTPS vía Cloudflare Tunnel (recomendado)

```bash
cp .env.web.example .env.web
# Completa DB_NAME, DB_USER, DB_PASS, DB_ROOT_PASSWORD, CLOUDFLARE_TUNNEL_TOKEN y QR_ROTATION_SECONDS
chmod +x deploy/setup_web_tunnel.sh
./deploy/setup_web_tunnel.sh
```

### Opción B: Red local institucional (LAN offline)

```bash
chmod +x deploy/setup_production.sh
./deploy/setup_production.sh
```

Consulta [INSTALLATION.md](INSTALLATION.md) para el detalle de red, `dnsmasq`, respaldos y operación.

## Flujo de ramas

- `main`: rama de producción estable.
- `dev`: rama de integración y pruebas.
- `feature/*`: funcionalidades nuevas antes de integrarse a `dev`.

## Identidad visual

<p align="center">
  <img src="docs/assets/palette.png" alt="Paleta institucional y semántica de QR IUTECP" width="100%">
</p>
