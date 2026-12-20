<?php
/**
 * SECCIÓN 3: Carga de Profesores (Docentes, perfil académico y carga horaria)
 */
?>
<div class="card" style="margin-bottom:15px;padding:14px 16px;">
    <div class="filters">
        <input type="text" id="filtro-prof-texto" placeholder="Buscar por cédula, nombre o nivel académico..." oninput="renderProfesores()" />
        <select id="filtro-prof-turno" onchange="renderProfesores()">
            <option value="">Todos los turnos</option>
            <option value="DIURNO">DIURNO</option>
            <option value="MIXTO">MIXTO</option>
            <option value="DIURNO y MIXTO">DIURNO y MIXTO</option>
        </select>
        <button type="button" class="btn btn-primary" onclick="abrirModalProfesor()">+ Nuevo Profesor</button>
    </div>
</div>

<div class="card" style="overflow-x:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <div>
            <h3 style="color:var(--primary);margin:0;font-size:17px;">Carga de Profesores</h3>
            <p style="margin:2px 0 0 0;font-size:12.5px;color:#555555;">Registro de docentes, perfil académico, contacto y tope de horas semanales.</p>
        </div>
        <span id="prof-resumen" class="tabular-num" style="font-size:13px;color:#555555;"></span>
    </div>

    <table class="table-compact" style="font-size:13px;">
        <thead>
            <tr>
                <th>Cédula</th>
                <th>Nombre del Profesor</th>
                <th>Nivel Académico</th>
                <th>Contacto</th>
                <th>Carga Máx.</th>
                <th>Turno</th>
                <th>Estado</th>
                <th style="width:160px;">Acciones</th>
            </tr>
        </thead>
        <tbody id="tbody-profesores"></tbody>
    </table>
</div>

<div id="modal-profesor" class="modal-overlay" onclick="if(event.target===this)DMStore.closeModal('modal-profesor')">
    <div class="modal-card">
        <div class="modal-header">
            <h3 id="modal-prof-titulo">Nuevo Profesor</h3>
            <button type="button" class="modal-close" onclick="DMStore.closeModal('modal-profesor')">&times;</button>
        </div>
        <div class="modal-body">
            <form id="form-profesor" onsubmit="guardarProfesor(event)">
                <input type="hidden" id="prof-id" value="" />

                <div style="display:grid;grid-template-columns:1fr 2fr;gap:12px;">
                    <div>
                        <label for="prof-cedula">Cédula *</label>
                        <input type="text" id="prof-cedula" required pattern="[0-9]+" oninput="this.value=this.value.replace(/[^0-9]/g,'')" placeholder="Ej. 21134176" />
                    </div>
                    <div>
                        <label for="prof-nombre">Nombre del Profesor *</label>
                        <input type="text" id="prof-nombre" required placeholder="Ej. Goncalvez José" />
                    </div>
                </div>

                <label for="prof-nivel">Nivel Académico / Especialidad *</label>
                <input type="text" id="prof-nivel" required placeholder="Ej. ESPECIALISTA EN INFORMÁTICA" />

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="prof-telefono">Teléfono</label>
                        <input type="text" id="prof-telefono" placeholder="Ej. 0414-000-0000" />
                    </div>
                    <div>
                        <label for="prof-correo">Correo Electrónico</label>
                        <input type="email" id="prof-correo" placeholder="profesor@iutecp.edu.ve" />
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
                    <div>
                        <label for="prof-horas">Horas Máx./Sem *</label>
                        <input type="number" id="prof-horas" min="2" max="40" value="16" required />
                    </div>
                    <div>
                        <label for="prof-turno">Turno *</label>
                        <select id="prof-turno">
                            <option value="DIURNO">DIURNO</option>
                            <option value="MIXTO">MIXTO</option>
                            <option value="DIURNO y MIXTO">DIURNO y MIXTO</option>
                        </select>
                    </div>
                    <div>
                        <label for="prof-activo">Estado *</label>
                        <select id="prof-activo">
                            <option value="1">Activo</option>
                            <option value="0">Inactivo</option>
                        </select>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary">Guardar Profesor</button>
            </form>
        </div>
    </div>
</div>

<script>
(function () {
    window.renderProfesores = function () {
        const texto = (document.getElementById('filtro-prof-texto').value || '').trim().toLowerCase();
        const turno = document.getElementById('filtro-prof-turno').value;

        const todos = DMStore.getAll('profesores');
        const filtrados = todos.filter(function (p) {
            if (turno && p.turno !== turno) return false;
            if (texto) {
                const hay = (p.cedula + ' ' + p.nombre + ' ' + p.nivel_academico + ' ' + p.correo).toLowerCase();
                if (!hay.includes(texto)) return false;
            }
            return true;
        });

        filtrados.sort(function (a, b) {
            return String(a.nombre).localeCompare(String(b.nombre));
        });

        document.getElementById('prof-resumen').innerHTML =
            'Mostrando <strong>' + filtrados.length + '</strong> de ' + todos.length + ' profesor(es)';

        const tbody = document.getElementById('tbody-profesores');
        if (filtrados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#595959;padding:22px;">No hay profesores que coincidan con el filtro.</td></tr>';
            return;
        }

        tbody.innerHTML = filtrados.map(function (p) {
            const estadoBadge = p.activo
                ? '<span class="status-badge badge-ok">Activo</span>'
                : '<span class="status-badge badge-critico">Inactivo</span>';
            const contacto = [p.telefono, p.correo].filter(Boolean).map(DMStore.escapeHtml).join('<br>') || '-';
            return '<tr>' +
                '<td class="tabular-num">V-' + DMStore.escapeHtml(p.cedula) + '</td>' +
                '<td><strong>' + DMStore.escapeHtml(p.nombre) + '</strong></td>' +
                '<td style="font-size:12px;">' + DMStore.escapeHtml(p.nivel_academico || '-') + '</td>' +
                '<td style="font-size:11.5px;color:#555555;">' + contacto + '</td>' +
                '<td class="tabular-num"><span class="status-badge badge-neutral">' + DMStore.escapeHtml(p.horas_maximas) + ' hrs</span></td>' +
                '<td>' + DMStore.escapeHtml(p.turno) + '</td>' +
                '<td>' + estadoBadge + '</td>' +
                '<td>' +
                    '<div style="display:flex;gap:6px;">' +
                        '<button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" onclick="abrirModalProfesor(' + p.id + ')">Editar</button>' +
                        '<button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="eliminarProfesor(' + p.id + ')">Eliminar</button>' +
                    '</div>' +
                '</td>' +
            '</tr>';
        }).join('');
    };

    window.abrirModalProfesor = function (id) {
        document.getElementById('form-profesor').reset();
        if (id) {
            const p = DMStore.getById('profesores', id);
            if (!p) return;
            document.getElementById('modal-prof-titulo').textContent = 'Editar Profesor';
            document.getElementById('prof-id').value = p.id;
            document.getElementById('prof-cedula').value = p.cedula;
            document.getElementById('prof-nombre').value = p.nombre;
            document.getElementById('prof-nivel').value = p.nivel_academico || '';
            document.getElementById('prof-telefono').value = p.telefono || '';
            document.getElementById('prof-correo').value = p.correo || '';
            document.getElementById('prof-horas').value = p.horas_maximas;
            document.getElementById('prof-turno').value = p.turno;
            document.getElementById('prof-activo').value = p.activo ? '1' : '0';
        } else {
            document.getElementById('modal-prof-titulo').textContent = 'Nuevo Profesor';
            document.getElementById('prof-id').value = '';
            document.getElementById('prof-horas').value = '16';
            document.getElementById('prof-turno').value = 'DIURNO';
            document.getElementById('prof-activo').value = '1';
        }
        DMStore.openModal('modal-profesor');
    };

    window.guardarProfesor = function (e) {
        e.preventDefault();
        const id = document.getElementById('prof-id').value;
        const cedula = document.getElementById('prof-cedula').value.trim();
        const nombre = document.getElementById('prof-nombre').value.trim();
        const nivel = document.getElementById('prof-nivel').value.trim().toUpperCase();
        const telefono = document.getElementById('prof-telefono').value.trim();
        const correo = document.getElementById('prof-correo').value.trim();
        const horas = parseInt(document.getElementById('prof-horas').value, 10);
        const turno = document.getElementById('prof-turno').value;
        const activo = document.getElementById('prof-activo').value === '1';

        if (!cedula || !nombre) {
            mostrarAlerta('La cédula y el nombre son obligatorios.', 'Dato requerido');
            return;
        }
        if (DMStore.existsField('profesores', 'cedula', cedula, id)) {
            mostrarAlerta('Ya existe un profesor registrado con la cédula <strong>' + DMStore.escapeHtml(cedula) + '</strong>.', 'Cédula duplicada');
            return;
        }

        DMStore.upsert('profesores', {
            id: id ? Number(id) : null,
            cedula: cedula,
            nombre: nombre,
            nivel_academico: nivel,
            telefono: telefono,
            correo: correo,
            horas_maximas: horas,
            turno: turno,
            activo: activo
        });

        DMStore.closeModal('modal-profesor');
        renderProfesores();
        DMStore.showToast(id ? '✓ Datos del profesor actualizados.' : '✓ Profesor agregado correctamente.', 'ok');
    };

    window.eliminarProfesor = function (id) {
        const p = DMStore.getById('profesores', id);
        if (!p) return;
        mostrarConfirmacion(
            'Eliminar Profesor',
            '¿Deseas eliminar al profesor <strong>' + DMStore.escapeHtml(p.nombre) + '</strong> (V-' + DMStore.escapeHtml(p.cedula) + ') de la carga docente?',
            'Eliminar',
            true,
            function () {
                DMStore.remove('profesores', id);
                renderProfesores();
                DMStore.showToast('✓ Profesor eliminado.', 'ok');
            }
        );
    };

    window.renderSeccionActual = renderProfesores;
    document.addEventListener('DOMContentLoaded', renderProfesores);
})();
</script>
