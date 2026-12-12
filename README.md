<p align="center">
  <img src="docs/assets/banner.svg" alt="QR IUTECP — Sistema de Control de Asistencia Universitaria" width="100%">
</p>

<p align="center">
  <strong>Aplicación web progresiva (PWA) para el registro, gestión y auditoría de asistencia universitaria mediante códigos QR dinámicos rotativos en el IUTECP.</strong>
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

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/1panel_principal.png" alt="Panel principal administrativo QR IUTECP">
      <p align="center"><sub>Administración: dashboard semanal y alertas de inasistencia</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/profegenerar_qr.png" alt="Generación de QR dinámico por el docente">
      <p align="center"><sub>Profesor: generador de QR rotativo con contador en vivo</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/alumnoinicio.png" alt="Portal del estudiante QR IUTECP">
      <p align="center"><sub>Estudiante: materias inscritas, racha y puntualidad</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/alumnoescaneo.png" alt="Escáner QR con cámara en el navegador">
      <p align="center"><sub>Estudiante: escáner QR en navegador vía jsQR</sub></p>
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
  <img src="docs/assets/palette.svg" alt="Paleta institucional y semántica de QR IUTECP" width="100%">
</p>
