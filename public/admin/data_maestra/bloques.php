<?php
/**
 * SECCIÓN 1: Carga Horaria (Bloques oficiales por día y turno)
 */
?>
<div class="card" style="margin-bottom:15px;padding:14px 16px;">
    <div class="filters">
        <input type="text" id="filtro-bloques-texto" placeholder="Buscar por código (ej. VI-B1) o día..." oninput="renderBloques()" />
        <select id="filtro-bloques-dia" onchange="renderBloques()">
            <option value="">Todos los días</option>
            <option value="Lunes">Lunes</option>
            <option value="Martes">Martes</option>
            <option value="Miércoles">Miércoles</option>
            <option value="Jueves">Jueves</option>
            <option value="Viernes">Viernes</option>
            <option value="Sábado">Sábado</option>
            <option value="Virtual">Virtual</option>
        </select>
        <select id="filtro-bloques-turno" onchange="renderBloques()">
            <option value="">Todos los turnos</option>
            <option value="DIURNO">DIURNO (Lun–Vie)</option>
            <option value="MIXTO">MIXTO (Sáb / Virtual)</option>
        </select>
        <button type="button" class="btn btn-primary" onclick="abrirModalBloque()">+ Habilitar Bloque</button>
    </div>
</div>

<div class="card" style="overflow-x:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <div>
            <h3 style="color:var(--primary);margin:0;font-size:17px;">Catálogo de Bloques Horarios</h3>
            <p style="margin:2px 0 0 0;font-size:12.5px;color:#555555;">Al elegir día y bloque fijo, el sistema genera automáticamente el código (ej. <strong>VI-B1</strong>) y asigna el turno permitido (<strong>DIURNO</strong> o <strong>MIXTO</strong>).</p>
        </div>
        <span id="bloques-resumen" class="tabular-num" style="font-size:13px;color:#555555;"></span>
    </div>

    <table class="table-compact" style="font-size:13px;">
        <thead>
            <tr>
                <th>Código</th>
                <th>Día</th>
                <th>Bloque</th>
                <th>Horario Fijo</th>
                <th>Turno Permitido</th>
                <th>Estado</th>
                <th style="width:160px;">Acciones</th>
            </tr>
        </thead>
        <tbody id="tbody-bloques"></tbody>
    </table>
</div>

<div id="modal-bloque" class="modal-overlay" onclick="if(event.target===this)DMStore.closeModal('modal-bloque')">
    <div class="modal-card">
        <div class="modal-header">
            <h3 id="modal-bloque-titulo">Habilitar Bloque Horario</h3>
            <button type="button" class="modal-close" onclick="DMStore.closeModal('modal-bloque')">&times;</button>
        </div>
        <div class="modal-body">
            <form id="form-bloque" onsubmit="guardarBloque(event)">
                <input type="hidden" id="bloque-id" value="" />

                <label for="bloque-dia">Día de la semana *</label>
                <select id="bloque-dia" required onchange="alCambiarDiaOBloque(true)">
                    <option value="Lunes">Lunes</option>
                    <option value="Martes">Martes</option>
                    <option value="Miércoles">Miércoles</option>
                    <option value="Jueves">Jueves</option>
                    <option value="Viernes">Viernes</option>
                    <option value="Sábado">Sábado</option>
                    <option value="Virtual">Virtual</option>
                </select>

                <label for="bloque-codigo-bloque">Bloque Horario Predefinido *</label>
                <select id="bloque-codigo-bloque" required onchange="alCambiarDiaOBloque(false)"></select>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="bloque-codigo">Código Generado</label>
                        <input type="text" id="bloque-codigo" readonly style="background:#f5f5f5;font-weight:bold;color:var(--primary);cursor:default;" />
                    </div>
                    <div>
                        <label for="bloque-turno">Turno Permitido</label>
                        <input type="text" id="bloque-turno" readonly style="background:#f5f5f5;font-weight:bold;color:var(--primary);cursor:default;" />
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:2fr 1fr;gap:12px;">
                    <div>
                        <label for="bloque-horario-fijo">Horario del Bloque</label>
                        <input type="text" id="bloque-horario-fijo" readonly style="background:#f5f5f5;cursor:default;" />
                    </div>
                    <div>
                        <label for="bloque-activo">Estado *</label>
                        <select id="bloque-activo">
                            <option value="1">Activo</option>
                            <option value="0">Inactivo</option>
                        </select>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary">Guardar Bloque</button>
            </form>
        </div>
    </div>
</div>

<script>
(function () {
    function poblarOpcionesBloque(dia, valorSeleccionado) {
        const select = document.getElementById('bloque-codigo-bloque');
        const esVirtual = dia === 'Virtual';
        const opciones = DMStore.CATALOGO_BLOQUES.filter(function (item) {
            return esVirtual ? item.codigo_bloque === 'VIRT' : item.codigo_bloque !== 'VIRT';
        });

        select.innerHTML = opciones.map(function (item) {
            const texto = item.codigo_bloque === 'VIRT'
                ? 'VIRT — Modalidad Virtual'
                : item.codigo_bloque + ' (' + item.etiqueta + (item.nota === 'Receso' ? ' · Receso' : '') + ')';
            return '<option value="' + item.codigo_bloque + '">' + DMStore.escapeHtml(texto) + '</option>';
        }).join('');

        if (valorSeleccionado && opciones.some(function (o) { return o.codigo_bloque === valorSeleccionado; })) {
            select.value = valorSeleccionado;
        } else if (opciones.length > 0) {
            select.value = opciones[0].codigo_bloque;
        }
    }

    window.alCambiarDiaOBloque = function (cambioDia) {
        const dia = document.getElementById('bloque-dia').value;
        const selectBloque = document.getElementById('bloque-codigo-bloque');
        if (cambioDia) {
            poblarOpcionesBloque(dia, selectBloque.value);
        }

        const codBloque = selectBloque.value;
        const diaCfg = DMStore.DIAS_CONFIG[dia] || { prefijo: 'LU', turno: 'DIURNO' };
        const bloqueCfg = DMStore.CATALOGO_BLOQUES.find(function (b) { return b.codigo_bloque === codBloque; }) || DMStore.CATALOGO_BLOQUES[0];

        document.getElementById('bloque-codigo').value = diaCfg.prefijo + '-' + bloqueCfg.codigo_bloque;
        document.getElementById('bloque-turno').value = diaCfg.turno;
        document.getElementById('bloque-horario-fijo').value = bloqueCfg.etiqueta + (bloqueCfg.nota === 'Receso' ? ' (Receso)' : '');
    };

    window.renderBloques = function () {
        const texto = (document.getElementById('filtro-bloques-texto').value || '').trim().toLowerCase();
        const dia = document.getElementById('filtro-bloques-dia').value;
        const turno = document.getElementById('filtro-bloques-turno').value;

        const todos = DMStore.getAll('bloques');
        const filtrados = todos.filter(function (b) {
            if (dia && b.dia !== dia) return false;
            if (turno && b.turno !== turno) return false;
            if (texto) {
                const hay = (b.codigo + ' ' + b.dia + ' ' + b.turno + ' ' + b.etiqueta).toLowerCase();
                if (!hay.includes(texto)) return false;
            }
            return true;
        });

        filtrados.sort(function (a, b) {
            const da = (DMStore.DIAS_CONFIG[a.dia] || { orden: 99 }).orden;
            const db = (DMStore.DIAS_CONFIG[b.dia] || { orden: 99 }).orden;
            if (da !== db) return da - db;
            return Number(a.numero) - Number(b.numero);
        });

        document.getElementById('bloques-resumen').innerHTML =
            'Mostrando <strong>' + filtrados.length + '</strong> de ' + todos.length + ' bloque(s)';

        const tbody = document.getElementById('tbody-bloques');
        if (filtrados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#595959;padding:22px;">No hay bloques horarios que coincidan con el filtro.</td></tr>';
            return;
        }

        tbody.innerHTML = filtrados.map(function (b) {
            const estadoBadge = b.activo
                ? '<span class="status-badge badge-ok">Activo</span>'
                : '<span class="status-badge badge-critico">Inactivo</span>';
            const turnoBadge = b.turno === 'MIXTO'
                ? '<span class="status-badge badge-riesgo">MIXTO</span>'
                : '<span class="status-badge badge-neutral">DIURNO</span>';
            return '<tr>' +
                '<td><span class="status-badge badge-neutral tabular-num">' + DMStore.escapeHtml(b.codigo) + '</span></td>' +
                '<td><strong>' + DMStore.escapeHtml(b.dia) + '</strong></td>' +
                '<td class="tabular-num">' + DMStore.escapeHtml(b.codigo_bloque) + '</td>' +
                '<td class="tabular-num">' + DMStore.escapeHtml(b.etiqueta) + '</td>' +
                '<td>' + turnoBadge + '</td>' +
                '<td>' + estadoBadge + '</td>' +
                '<td>' +
                    '<div style="display:flex;gap:6px;">' +
                        '<button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" onclick="abrirModalBloque(' + b.id + ')">Editar</button>' +
                        '<button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="eliminarBloque(' + b.id + ')">Eliminar</button>' +
                    '</div>' +
                '</td>' +
            '</tr>';
        }).join('');
    };

    window.abrirModalBloque = function (id) {
        document.getElementById('form-bloque').reset();
        if (id) {
            const b = DMStore.getById('bloques', id);
            if (!b) return;
            document.getElementById('modal-bloque-titulo').textContent = 'Editar Bloque Horario';
            document.getElementById('bloque-id').value = b.id;
            document.getElementById('bloque-dia').value = b.dia;
            poblarOpcionesBloque(b.dia, b.codigo_bloque);
            document.getElementById('bloque-activo').value = b.activo ? '1' : '0';
        } else {
            document.getElementById('modal-bloque-titulo').textContent = 'Habilitar Bloque Horario';
            document.getElementById('bloque-id').value = '';
            document.getElementById('bloque-dia').value = 'Lunes';
            poblarOpcionesBloque('Lunes', 'B1');
            document.getElementById('bloque-activo').value = '1';
        }
        alCambiarDiaOBloque(false);
        DMStore.openModal('modal-bloque');
    };

    window.guardarBloque = function (e) {
        e.preventDefault();
        const id = document.getElementById('bloque-id').value;
        const dia = document.getElementById('bloque-dia').value;
        const codBloque = document.getElementById('bloque-codigo-bloque').value;
        const diaCfg = DMStore.DIAS_CONFIG[dia];
        const bloqueCfg = DMStore.CATALOGO_BLOQUES.find(function (b) { return b.codigo_bloque === codBloque; });
        if (!diaCfg || !bloqueCfg) return;

        const codigo = diaCfg.prefijo + '-' + bloqueCfg.codigo_bloque;
        const activo = document.getElementById('bloque-activo').value === '1';

        if (DMStore.existsField('bloques', 'codigo', codigo, id)) {
            mostrarAlerta('El bloque <strong>' + DMStore.escapeHtml(codigo) + '</strong> ya está habilitado en la lista.', 'Bloque duplicado');
            return;
        }

        DMStore.upsert('bloques', {
            id: id ? Number(id) : null,
            codigo: codigo,
            dia: dia,
            codigo_bloque: bloqueCfg.codigo_bloque,
            numero: bloqueCfg.numero,
            hora_inicio: bloqueCfg.hora_inicio,
            hora_fin: bloqueCfg.hora_fin,
            etiqueta: bloqueCfg.etiqueta,
            turno: diaCfg.turno,
            activo: activo
        });

        DMStore.closeModal('modal-bloque');
        renderBloques();
        DMStore.showToast(id ? '✓ Bloque horario actualizado.' : '✓ Bloque ' + codigo + ' habilitado correctamente.', 'ok');
    };

    window.eliminarBloque = function (id) {
        const b = DMStore.getById('bloques', id);
        if (!b) return;
        mostrarConfirmacion(
            'Eliminar Bloque Horario',
            '¿Deseas eliminar el bloque <strong>' + DMStore.escapeHtml(b.codigo) + '</strong> (' + DMStore.escapeHtml(b.dia) + ' · ' + DMStore.escapeHtml(b.etiqueta) + ')?',
            'Eliminar',
            true,
            function () {
                DMStore.remove('bloques', id);
                renderBloques();
                DMStore.showToast('✓ Bloque horario eliminado.', 'ok');
            }
        );
    };

    window.renderSeccionActual = renderBloques;
    document.addEventListener('DOMContentLoaded', renderBloques);
})();
</script>
