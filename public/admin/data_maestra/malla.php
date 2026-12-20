<?php
/**
 * SECCIÓN 2: Malla Académica (Asignaturas del Pensum por código automático)
 */
?>
<div class="card" style="margin-bottom:15px;padding:14px 16px;">
    <div class="filters">
        <input type="text" id="filtro-malla-texto" placeholder="Buscar por código (ej. ISO1421) o nombre..." oninput="renderMalla()" />
        <select id="filtro-malla-carrera" onchange="renderMalla()">
            <option value="">Todas las carreras</option>
        </select>
        <select id="filtro-malla-nivel" onchange="renderMalla()">
            <option value="">Todos los niveles</option>
            <option value="1">Nivel I</option>
            <option value="2">Nivel II</option>
            <option value="3">Nivel III</option>
            <option value="4">Nivel IV</option>
            <option value="5">Nivel V</option>
            <option value="6">Nivel VI</option>
        </select>
        <button type="button" class="btn btn-primary" onclick="abrirModalMalla()">+ Nueva Asignatura</button>
    </div>
</div>

<div class="card" style="overflow-x:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
        <div>
            <h3 style="color:var(--primary);margin:0;font-size:17px;">Malla Académica (Pensum)</h3>
            <p style="margin:2px 0 0 0;font-size:12.5px;color:#555555;">Código automático según el Pensum: <strong>Siglas (3 letras) + Carrera + Nivel + Horas + U.C.</strong> (ej. <strong>ISO1421</strong>).</p>
        </div>
        <span id="malla-resumen" class="tabular-num" style="font-size:13px;color:#555555;"></span>
    </div>

    <table class="table-compact" style="font-size:13px;">
        <thead>
            <tr>
                <th>Código</th>
                <th>Asignatura</th>
                <th>Carrera</th>
                <th>Nivel</th>
                <th>Horas/Sem</th>
                <th>U.C.</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th style="width:160px;">Acciones</th>
            </tr>
        </thead>
        <tbody id="tbody-malla"></tbody>
    </table>
</div>

<div id="modal-malla" class="modal-overlay" onclick="if(event.target===this)DMStore.closeModal('modal-malla')">
    <div class="modal-card">
        <div class="modal-header">
            <h3 id="modal-malla-titulo">Nueva Asignatura</h3>
            <button type="button" class="modal-close" onclick="DMStore.closeModal('modal-malla')">&times;</button>
        </div>
        <div class="modal-body">
            <form id="form-malla" onsubmit="guardarMalla(event)">
                <input type="hidden" id="malla-id" value="" />

                <label for="malla-nombre">Nombre de Asignatura *</label>
                <input type="text" id="malla-nombre" required placeholder="Ej. INFORMÁTICA SOCIEDAD Y ORGANIZACIÓN" oninput="sugerirSiglasYCodigo()" />

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="malla-siglas">Siglas (3-6 letras) *</label>
                        <input type="text" id="malla-siglas" required maxlength="6" placeholder="Ej. ISO" style="text-transform:uppercase;" oninput="actualizarCodigoMalla()" />
                    </div>
                    <div>
                        <label for="malla-codigo">Código Generado (Pensum)</label>
                        <input type="text" id="malla-codigo" readonly style="background:#f5f5f5;font-weight:bold;color:var(--primary);cursor:default;" />
                    </div>
                </div>

                <label for="malla-carrera">Carrera / Especialidad *</label>
                <select id="malla-carrera" required onchange="actualizarCodigoMalla()"></select>

                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
                    <div>
                        <label for="malla-nivel">Nivel *</label>
                        <select id="malla-nivel" required onchange="actualizarCodigoMalla()">
                            <option value="1">Nivel I</option>
                            <option value="2">Nivel II</option>
                            <option value="3">Nivel III</option>
                            <option value="4">Nivel IV</option>
                            <option value="5">Nivel V</option>
                            <option value="6">Nivel VI</option>
                        </select>
                    </div>
                    <div>
                        <label for="malla-horas">Horas/Sem *</label>
                        <input type="number" id="malla-horas" min="1" max="20" value="3" required oninput="actualizarCodigoMalla()" />
                    </div>
                    <div>
                        <label for="malla-creditos">U.C. / Créditos *</label>
                        <input type="number" id="malla-creditos" min="0" max="9" value="2" required oninput="actualizarCodigoMalla()" />
                    </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div>
                        <label for="malla-tipo">Tipo *</label>
                        <select id="malla-tipo">
                            <option value="Obligatoria">Obligatoria</option>
                            <option value="Electiva">Electiva</option>
                        </select>
                    </div>
                    <div>
                        <label for="malla-activo">Estado *</label>
                        <select id="malla-activo">
                            <option value="1">Activa</option>
                            <option value="0">Inactiva</option>
                        </select>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary">Guardar Asignatura</button>
            </form>
        </div>
    </div>
</div>

<script>
(function () {
    const ROMANOS = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI' };
    const STOPWORDS = ['DE', 'DEL', 'LA', 'LAS', 'LOS', 'Y', 'E', 'A', 'EN', 'PARA'];

    function poblarCarreras() {
        const filtro = document.getElementById('filtro-malla-carrera');
        const modalSelect = document.getElementById('malla-carrera');
        if (filtro && filtro.options.length <= 1) {
            DMStore.CARRERAS_CATALOGO.forEach(function (c) {
                const opt = document.createElement('option');
                opt.value = c.nombre;
                opt.textContent = c.nombre;
                filtro.appendChild(opt);
            });
        }
        if (modalSelect && modalSelect.options.length === 0) {
            DMStore.CARRERAS_CATALOGO.forEach(function (c) {
                const opt = document.createElement('option');
                opt.value = c.nombre;
                opt.textContent = c.nombre + ' (Cód. ' + c.codigo + ')';
                modalSelect.appendChild(opt);
            });
        }
    }

    function obtenerCodigoCarrera(nombreCarrera) {
        const found = DMStore.CARRERAS_CATALOGO.find(function (c) { return c.nombre === nombreCarrera; });
        return found ? found.codigo : '1';
    }

    function extraerSiglas(nombre) {
        const limpio = (nombre || '')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .toUpperCase()
            .replace(/[^A-Z0-9\s]/g, ' ')
            .trim();
        if (!limpio) return '';
        const palabras = limpio.split(/\s+/).filter(function (w) { return w && !STOPWORDS.includes(w); });
        if (palabras.length >= 3) {
            return (palabras[0][0] + palabras[1][0] + palabras[2][0]).slice(0, 3);
        }
        if (palabras.length === 2) {
            return (palabras[0].slice(0, 2) + palabras[1][0]).slice(0, 3);
        }
        return (palabras[0] || limpio).slice(0, 3);
    }

    window.sugerirSiglasYCodigo = function () {
        const nombre = document.getElementById('malla-nombre').value;
        document.getElementById('malla-siglas').value = extraerSiglas(nombre);
        actualizarCodigoMalla();
    };

    window.actualizarCodigoMalla = function () {
        const siglas = (document.getElementById('malla-siglas').value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        const carrera = document.getElementById('malla-carrera').value;
        const carreraCod = obtenerCodigoCarrera(carrera);
        const nivel = document.getElementById('malla-nivel').value || '1';
        const horas = document.getElementById('malla-horas').value || '0';
        const creditos = document.getElementById('malla-creditos').value || '0';

        document.getElementById('malla-codigo').value = siglas
            ? (siglas + carreraCod + nivel + horas + creditos)
            : '';
    };

    window.renderMalla = function () {
        poblarCarreras();
        const texto = (document.getElementById('filtro-malla-texto').value || '').trim().toLowerCase();
        const carrera = document.getElementById('filtro-malla-carrera').value;
        const nivel = document.getElementById('filtro-malla-nivel').value;

        const todos = DMStore.getAll('malla');
        const filtrados = todos.filter(function (m) {
            if (carrera && m.carrera !== carrera) return false;
            if (nivel && String(m.nivel) !== nivel) return false;
            if (texto) {
                const hay = (m.codigo + ' ' + m.nombre + ' ' + m.carrera).toLowerCase();
                if (!hay.includes(texto)) return false;
            }
            return true;
        });

        filtrados.sort(function (a, b) {
            if (a.carrera !== b.carrera) return String(a.carrera).localeCompare(String(b.carrera));
            if (Number(a.nivel) !== Number(b.nivel)) return Number(a.nivel) - Number(b.nivel);
            return String(a.codigo).localeCompare(String(b.codigo));
        });

        document.getElementById('malla-resumen').innerHTML =
            'Mostrando <strong>' + filtrados.length + '</strong> de ' + todos.length + ' asignatura(s)';

        const tbody = document.getElementById('tbody-malla');
        if (filtrados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#595959;padding:22px;">No hay asignaturas que coincidan con el filtro.</td></tr>';
            return;
        }

        tbody.innerHTML = filtrados.map(function (m) {
            const estadoBadge = m.activo
                ? '<span class="status-badge badge-ok">Activa</span>'
                : '<span class="status-badge badge-critico">Inactiva</span>';
            const tipoBadge = m.tipo === 'Electiva'
                ? '<span class="status-badge badge-riesgo">Electiva</span>'
                : '<span class="status-badge badge-neutral">Obligatoria</span>';
            const nivelRom = ROMANOS[m.nivel] || m.nivel;
            return '<tr>' +
                '<td><span class="status-badge badge-neutral tabular-num">' + DMStore.escapeHtml(m.codigo) + '</span></td>' +
                '<td><strong>' + DMStore.escapeHtml(m.nombre) + '</strong></td>' +
                '<td style="font-size:12px;">' + DMStore.escapeHtml(m.carrera) + '</td>' +
                '<td class="tabular-num">Nivel ' + DMStore.escapeHtml(nivelRom) + '</td>' +
                '<td class="tabular-num">' + DMStore.escapeHtml(m.horas_semanales) + ' hrs</td>' +
                '<td class="tabular-num">' + DMStore.escapeHtml(m.creditos) + '</td>' +
                '<td>' + tipoBadge + '</td>' +
                '<td>' + estadoBadge + '</td>' +
                '<td>' +
                    '<div style="display:flex;gap:6px;">' +
                        '<button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" onclick="abrirModalMalla(' + m.id + ')">Editar</button>' +
                        '<button type="button" class="btn btn-danger" style="padding:5px 10px;font-size:12px;" onclick="eliminarMalla(' + m.id + ')">Eliminar</button>' +
                    '</div>' +
                '</td>' +
            '</tr>';
        }).join('');
    };

    window.abrirModalMalla = function (id) {
        poblarCarreras();
        document.getElementById('form-malla').reset();
        if (id) {
            const m = DMStore.getById('malla', id);
            if (!m) return;
            document.getElementById('modal-malla-titulo').textContent = 'Editar Asignatura';
            document.getElementById('malla-id').value = m.id;
            document.getElementById('malla-nombre').value = m.nombre;
            document.getElementById('malla-siglas').value = m.siglas || String(m.codigo).slice(0, 3);
            document.getElementById('malla-carrera').value = m.carrera;
            document.getElementById('malla-nivel').value = m.nivel;
            document.getElementById('malla-horas').value = m.horas_semanales;
            document.getElementById('malla-creditos').value = m.creditos;
            document.getElementById('malla-tipo').value = m.tipo;
            document.getElementById('malla-activo').value = m.activo ? '1' : '0';
        } else {
            document.getElementById('modal-malla-titulo').textContent = 'Nueva Asignatura';
            document.getElementById('malla-id').value = '';
            document.getElementById('malla-carrera').value = 'TSU INFORMÁTICA';
            document.getElementById('malla-nivel').value = '1';
            document.getElementById('malla-horas').value = '3';
            document.getElementById('malla-creditos').value = '2';
            document.getElementById('malla-activo').value = '1';
        }
        actualizarCodigoMalla();
        DMStore.openModal('modal-malla');
    };

    window.guardarMalla = function (e) {
        e.preventDefault();
        const id = document.getElementById('malla-id').value;
        const nombre = document.getElementById('malla-nombre').value.trim().toUpperCase();
        const siglas = document.getElementById('malla-siglas').value.trim().toUpperCase();
        const codigo = document.getElementById('malla-codigo').value.trim().toUpperCase();
        const carrera = document.getElementById('malla-carrera').value;
        const carreraCod = obtenerCodigoCarrera(carrera);
        const nivel = parseInt(document.getElementById('malla-nivel').value, 10);
        const horas = parseInt(document.getElementById('malla-horas').value, 10);
        const creditos = parseInt(document.getElementById('malla-creditos').value, 10);
        const tipo = document.getElementById('malla-tipo').value;
        const activo = document.getElementById('malla-activo').value === '1';

        if (!nombre || !siglas || !codigo) {
            mostrarAlerta('Debes completar el nombre y las siglas de la asignatura.', 'Dato requerido');
            return;
        }
        if (DMStore.existsField('malla', 'codigo', codigo, id)) {
            mostrarAlerta('Ya existe una asignatura con el código <strong>' + DMStore.escapeHtml(codigo) + '</strong>. Ajusta las siglas si se repiten iniciales.', 'Código duplicado');
            return;
        }

        DMStore.upsert('malla', {
            id: id ? Number(id) : null,
            codigo: codigo,
            siglas: siglas,
            nombre: nombre,
            carrera: carrera,
            carrera_cod: carreraCod,
            nivel: nivel,
            horas_semanales: horas,
            creditos: creditos,
            tipo: tipo,
            activo: activo
        });

        DMStore.closeModal('modal-malla');
        renderMalla();
        DMStore.showToast(id ? '✓ Asignatura actualizada correctamente.' : '✓ Asignatura ' + codigo + ' agregada correctamente.', 'ok');
    };

    window.eliminarMalla = function (id) {
        const m = DMStore.getById('malla', id);
        if (!m) return;
        mostrarConfirmacion(
            'Eliminar Asignatura',
            '¿Deseas eliminar <strong>' + DMStore.escapeHtml(m.nombre) + '</strong> (' + DMStore.escapeHtml(m.codigo) + ') de la malla académica?',
            'Eliminar',
            true,
            function () {
                DMStore.remove('malla', id);
                renderMalla();
                DMStore.showToast('✓ Asignatura eliminada.', 'ok');
            }
        );
    };

    window.renderSeccionActual = renderMalla;
    document.addEventListener('DOMContentLoaded', renderMalla);
})();
</script>
