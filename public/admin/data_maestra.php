<?php
require_once __DIR__ . '/includes/header.php';

$secciones_validas = ['bloques', 'malla', 'profesores', 'aulas'];
$seccion = $_GET['seccion'] ?? 'bloques';
if (!in_array($seccion, $secciones_validas, true)) {
    $seccion = 'bloques';
}
?>
<div>
    <div class="admin-page-header">
        <div>
            <h2>Data maestra</h2>
            <p>Gestión centralizada de bloques horarios, malla académica, carga docente y aulas</p>
        </div>
        <button type="button" class="btn btn-ghost" onclick="reiniciarDataMaestraDemo()" style="padding:8px 14px;font-size:13px;">
            Restaurar datos demo
        </button>
    </div>

    <div class="card" style="margin-bottom:15px;padding:12px 16px;border-left:4px solid var(--secondary);background:#fffdf2;">
        <p style="margin:0;font-size:13.5px;line-height:1.45;color:#555555;">
            <strong style="color:var(--primary);">Prototipo del sprint 1.</strong>
            Esta pantalla muestra el flujo aceptado de Data Maestra. Los datos se guardan solo en este navegador y <strong>no son oficiales</strong>: materias, aulas y profesores de demostración no corresponden a los listados vigentes del instituto. El sistema de asistencias no usa esta información.
        </p>
    </div>

    <div class="admin-stat-tiles" style="margin-bottom:18px;">
        <div class="stat-tile" style="background:#ffffff;">
            <div class="stat-tile-value" id="tile-count-bloques" style="color:var(--primary);">0</div>
            <div class="stat-tile-label">Carga Horaria</div>
            <div class="stat-tile-sub">Bloques por día y turno</div>
        </div>
        <div class="stat-tile" style="background:#ffffff;">
            <div class="stat-tile-value" id="tile-count-malla" style="color:var(--primary);">0</div>
            <div class="stat-tile-label">Malla Académica</div>
            <div class="stat-tile-sub">Asignaturas registradas</div>
        </div>
        <div class="stat-tile" style="background:#ffffff;">
            <div class="stat-tile-value" id="tile-count-profesores" style="color:var(--primary);">0</div>
            <div class="stat-tile-label">Carga de Profesores</div>
            <div class="stat-tile-sub">Docentes y disponibilidad</div>
        </div>
        <div class="stat-tile" style="background:#ffffff;">
            <div class="stat-tile-value" id="tile-count-aulas" style="color:var(--primary);">0</div>
            <div class="stat-tile-label">Carga de Aulas</div>
            <div class="stat-tile-sub">Salones y laboratorios</div>
        </div>
    </div>

    <div class="admin-tabs">
        <a class="admin-tab <?= $seccion === 'bloques' ? 'active' : '' ?>" href="data_maestra.php?seccion=bloques">
            <span>1. Carga Horaria</span>
            <span class="tab-count" id="count-bloques">0</span>
        </a>
        <a class="admin-tab <?= $seccion === 'malla' ? 'active' : '' ?>" href="data_maestra.php?seccion=malla">
            <span>2. Malla Académica</span>
            <span class="tab-count" id="count-malla">0</span>
        </a>
        <a class="admin-tab <?= $seccion === 'profesores' ? 'active' : '' ?>" href="data_maestra.php?seccion=profesores">
            <span>3. Carga de Profesores</span>
            <span class="tab-count" id="count-profesores">0</span>
        </a>
        <a class="admin-tab <?= $seccion === 'aulas' ? 'active' : '' ?>" href="data_maestra.php?seccion=aulas">
            <span>4. Carga de Aulas</span>
            <span class="tab-count" id="count-aulas">0</span>
        </a>
    </div>

    <div id="dm-feedback" style="display:none;padding:10px 14px;border-radius:4px;margin-bottom:15px;border:1px solid transparent;font-size:13.5px;font-weight:600;"></div>

    <script src="/admin/data_maestra/store.js?v=<?= filemtime(__DIR__ . '/data_maestra/store.js') ?>"></script>

    <?php
    require_once __DIR__ . '/data_maestra/' . $seccion . '.php';
    ?>
</div>

<script>
function reiniciarDataMaestraDemo() {
    mostrarConfirmacion(
        'Restaurar Datos Demo',
        '¿Deseas restablecer los datos de prueba de las 4 secciones de Data Maestra? Se perderán los cambios temporales guardados en este navegador.',
        'Restaurar',
        false,
        function () {
            DMStore.resetDemo();
            DMStore.showToast('✓ Datos de demostración restaurados correctamente.', 'ok');
            if (typeof window.renderSeccionActual === 'function') {
                window.renderSeccionActual();
            }
        }
    );
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
