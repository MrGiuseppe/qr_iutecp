<?php
/**
 * SECCIÓN 4: Carga de Aulas (Salones, laboratorios y capacidad)
 */
?>
<div class="card" style="margin-bottom:15px;padding:14px 16px;">
    <div class="filters">
        <input type="text" id="filtro-aulas-texto" placeholder="Buscar por código (ej. A-01, LAB-01) o ubicación..." oninput="renderAulas()" />
        <select id="filtro-aulas-tipo" onchange="renderAulas()">
            <option value="">Todos los tipos</option>
            <option value="Aula">Aula</option>
            <option value="Laboratorio Informática">Laboratorio Informática</option>
            <option value="Taller / Auditorio">Taller / Auditorio</option>
        </select>
        <select id="filtro-aulas-estado" onchange="renderAulas()">
            <option value="">Todos los estados</option>
            <option value="Disponible">Disponible</option>
            <option value="Mantenimiento">Mantenimiento</option>
            <option value="Inactiva">Inactiva</option>
        </select>
        <button type="button" class="btn btn-primary" onclick="abrirModalAula()">+ Nueva Aula</button>
    </div>
</div>

<div class="card" style="overflow-x:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <div>
            <h3 style="color:var(--primary);margin:0;font-size:17px;">Carga de Aulas y Espacios</h3>
            <p style="margin:2px 0 0 0;font-size:12.5px;color:#555555;">Catálogo de salones teóricos y laboratorios disponibles en el instituto.</p>
        </div>
        <span id="aulas-resumen" class="tabular-num" style="font-size:13px;color:#555555;"></span>
    </div>

    <table class="table-compact" style="font-size:13px;">
        <thead>
            <tr>
                <th>Código</th>
                <th>Nombre del Espacio</th>
                <th>Tipo</th>
                <th>Capacidad</th>
                <th>Ubicación</th>
                <th>Estado</th>
                <th style="width:160px;">Acciones</th>
            </tr>
        </thead>
        <tbody id="tbody-aulas"></tbody>
    </table>
</div>

<div id="modal-aula" class="modal-overlay" onclick="if(event.target===this)DMStore.closeModal('modal-aula')">
    <div class="modal-card">
        <div class="modal-header">
            <h3 id="modal-aula-titulo">Nueva Aula</h3>
            <button type="button" class="modal-close" onclick="DMStore.closeModal('modal-aula')">&times;</button>
        </div>
        <div class="modal-body">
            <form id="form-aula" onsubmit="guardarAula(event)">
                <input type="hidden" id="aula-id" value="" />

                <div style="display:grid;grid-template-columns:1fr 2fr;gap:12px;">
                    <div>
                        <label for="aula-codigo">Código *</label>
                        <input type="text" id="aula-codigo" required placeholder="Ej. A-01 o LAB-01" style="text-transform:uppercase;" />
                    </div>
                    <div>
                        <label for="aula-nombre">Nombre del Espacio *</label>
                        <input type="text" id="aula-nombre" required placeholder="Ej. Aula 01 o Lab. Informática 1" />
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="aula-tipo">Tipo *</label>
                        <select id="aula-tipo">
                            <option value="Aula">Aula</option>
                            <option value="Laboratorio Informática">Laboratorio Informática</option>
                            <option value="Taller / Auditorio">Taller / Auditorio</option>
                        </select>
                    </div>
                    <div>
                        <label for="aula-capacidad">Capacidad (Estudiantes) *</label>
                        <input type="number" id="aula-capacidad" min="5" max="200" value="35" required />
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="aula-ubicacion">Ubicación / Piso *</label>
                        <input type="text" id="aula-ubicacion" required placeholder="Ej. Piso 1" />
                    </div>
                    <div>
                        <label for="aula-estado">Estado *</label>
                        <select id="aula-estado">
                            <option value="Disponible">Disponible</option>
                            <option value="Mantenimiento">Mantenimiento</option>
                            <option value="Inactiva">Inactiva</option>
                        </select>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary">Guardar Aula</button>
            </form>
        </div>
    </div>
</div>

<script>
(function () {
    window.renderAulas = function () {
        const texto = (document.getElementById('filtro-aulas-texto').value || '').trim().toLowerCase();
        const tipo = document.getElementById('filtro-aulas-tipo').value;
        const estado = document.getElementById('filtro-aulas-estado').value;

        const todos = DMStore.getAll('aulas');
        const filtrados = todos.filter(function (a) {
            if (tipo && a.tipo !== tipo) return false;
            if (estado && a.estado !== estado) return false;
            if (texto) {
                const hay = (a.codigo + ' ' + a.nombre + ' ' + a.ubicacion).toLowerCase();
                if (!hay.includes(texto)) return false;
            }
            return true;
        });

        filtrados.sort(function (a, b) {
            return String(a.codigo).localeCompare(String(b.codigo));
        });

        document.getElementById('aulas-resumen').innerHTML =
            'Mostrando <strong>' + filtrados.length + '</strong> de ' + todos.length + ' espacio(s)';

        const tbody = document.getElementById('tbody-aulas');
        if (filtrados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#595959;padding:22px;">No hay aulas que coincidan con el filtro.</td></tr>';
            return;
        }

        tbody.innerHTML = filtrados.map(function (a) {
            let badgeClass = 'badge-ok';
            if (a.estado === 'Mantenimiento') badgeClass = 'badge-riesgo';
            else if (a.estado === 'Inactiva') badgeClass = 'badge-critico';

            return '<tr>' +
                '<td><span class="status-badge badge-neutral tabular-num">' + DMStore.escapeHtml(a.codigo) + '</span></td>' +
                '<td><strong>' + DMStore.escapeHtml(a.nombre) + '</strong></td>' +
                '<td>' + DMStore.escapeHtml(a.tipo) + '</td>' +
                '<td class="tabular-num">' + DMStore.escapeHtml(a.capacidad) + ' puestos</td>' +
                '<td>' + DMStore.escapeHtml(a.ubicacion) + '</td>' +
                '<td><span class="status-badge ' + badgeClass + '">' + DMStore.escapeHtml(a.estado) + '</span></td>' +
                '<td>' +
                    '<div style="display:flex;gap:6px;">' +
                        '<button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" onclick="abrirModalAula(' + a.id + ')">Editar</button>' +
                        '<button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="eliminarAula(' + a.id + ')">Eliminar</button>' +
                    '</div>' +
                '</td>' +
            '</tr>';
        }).join('');
    };

    window.abrirModalAula = function (id) {
        document.getElementById('form-aula').reset();
        if (id) {
            const a = DMStore.getById('aulas', id);
            if (!a) return;
            document.getElementById('modal-aula-titulo').textContent = 'Editar Aula';
            document.getElementById('aula-id').value = a.id;
            document.getElementById('aula-codigo').value = a.codigo;
            document.getElementById('aula-nombre').value = a.nombre;
            document.getElementById('aula-tipo').value = a.tipo;
            document.getElementById('aula-capacidad').value = a.capacidad;
            document.getElementById('aula-ubicacion').value = a.ubicacion;
            document.getElementById('aula-estado').value = a.estado;
        } else {
            document.getElementById('modal-aula-titulo').textContent = 'Nueva Aula';
            document.getElementById('aula-id').value = '';
            document.getElementById('aula-capacidad').value = '35';
            document.getElementById('aula-estado').value = 'Disponible';
        }
        DMStore.openModal('modal-aula');
    };

    window.guardarAula = function (e) {
        e.preventDefault();
        const id = document.getElementById('aula-id').value;
        const codigo = document.getElementById('aula-codigo').value.trim().toUpperCase();
        const nombre = document.getElementById('aula-nombre').value.trim();
        const tipo = document.getElementById('aula-tipo').value;
        const capacidad = parseInt(document.getElementById('aula-capacidad').value, 10);
        const ubicacion = document.getElementById('aula-ubicacion').value.trim();
        const estado = document.getElementById('aula-estado').value;

        if (!codigo || !nombre) {
            mostrarAlerta('Código y nombre del aula son obligatorios.', 'Dato requerido');
            return;
        }
        if (DMStore.existsField('aulas', 'codigo', codigo, id)) {
            mostrarAlerta('Ya existe un espacio con el código <strong>' + DMStore.escapeHtml(codigo) + '</strong>.', 'Código duplicado');
            return;
        }

        DMStore.upsert('aulas', {
            id: id ? Number(id) : null,
            codigo: codigo,
            nombre: nombre,
            tipo: tipo,
            capacidad: capacidad,
            ubicacion: ubicacion,
            estado: estado
        });

        DMStore.closeModal('modal-aula');
        renderAulas();
        DMStore.showToast(id ? '✓ Aula actualizada correctamente.' : '✓ Aula agregada correctamente.', 'ok');
    };

    window.eliminarAula = function (id) {
        const a = DMStore.getById('aulas', id);
        if (!a) return;
        mostrarConfirmacion(
            'Eliminar Aula',
            '¿Deseas eliminar el espacio <strong>' + DMStore.escapeHtml(a.nombre) + '</strong> (' + DMStore.escapeHtml(a.codigo) + ')?',
            'Eliminar',
            true,
            function () {
                DMStore.remove('aulas', id);
                renderAulas();
                DMStore.showToast('✓ Aula eliminada.', 'ok');
            }
        );
    };

    window.renderSeccionActual = renderAulas;
    document.addEventListener('DOMContentLoaded', renderAulas);
})();
</script>
