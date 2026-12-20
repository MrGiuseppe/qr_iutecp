(function () {
    const STORAGE_KEY = 'qr_iutecp_data_maestra_v2';

    const CATALOGO_BLOQUES = [
        { codigo_bloque: 'B1',   numero: 1,  hora_inicio: '07:00', hora_fin: '07:45', etiqueta: '7:00am - 7:45am',   nota: 'Clase' },
        { codigo_bloque: 'B2',   numero: 2,  hora_inicio: '07:45', hora_fin: '08:30', etiqueta: '7:45am - 8:30am',   nota: 'Clase' },
        { codigo_bloque: 'B3',   numero: 3,  hora_inicio: '08:30', hora_fin: '08:45', etiqueta: '8:30am - 8:45am',   nota: 'Receso' },
        { codigo_bloque: 'B4',   numero: 4,  hora_inicio: '08:45', hora_fin: '09:30', etiqueta: '8:45am - 9:30am',   nota: 'Clase' },
        { codigo_bloque: 'B5',   numero: 5,  hora_inicio: '09:30', hora_fin: '10:15', etiqueta: '9:30am - 10:15am',  nota: 'Clase' },
        { codigo_bloque: 'B6',   numero: 6,  hora_inicio: '10:15', hora_fin: '11:00', etiqueta: '10:15am - 11:00am', nota: 'Clase' },
        { codigo_bloque: 'B7',   numero: 7,  hora_inicio: '11:00', hora_fin: '11:45', etiqueta: '11:00am - 11:45am', nota: 'Clase' },
        { codigo_bloque: 'B8',   numero: 8,  hora_inicio: '11:45', hora_fin: '12:30', etiqueta: '11:45am - 12:30pm', nota: 'Clase' },
        { codigo_bloque: 'B9',   numero: 9,  hora_inicio: '12:30', hora_fin: '13:15', etiqueta: '12:30pm - 1:15pm',  nota: 'Clase' },
        { codigo_bloque: 'B10',  numero: 10, hora_inicio: '13:15', hora_fin: '14:00', etiqueta: '1:15pm - 2:00pm',   nota: 'Clase' },
        { codigo_bloque: 'B11',  numero: 11, hora_inicio: '14:00', hora_fin: '14:45', etiqueta: '2:00pm - 2:45pm',   nota: 'Clase' },
        { codigo_bloque: 'B12',  numero: 12, hora_inicio: '14:45', hora_fin: '15:30', etiqueta: '2:45pm - 3:30pm',   nota: 'Clase' },
        { codigo_bloque: 'B13',  numero: 13, hora_inicio: '15:30', hora_fin: '15:45', etiqueta: '3:30pm - 3:45pm',   nota: 'Receso' },
        { codigo_bloque: 'B14',  numero: 14, hora_inicio: '15:45', hora_fin: '16:30', etiqueta: '3:45pm - 4:30pm',   nota: 'Clase' },
        { codigo_bloque: 'B15',  numero: 15, hora_inicio: '16:30', hora_fin: '17:15', etiqueta: '4:30pm - 5:15pm',   nota: 'Clase' },
        { codigo_bloque: 'VIRT', numero: 99, hora_inicio: 'VIRT',  hora_fin: 'VIRT',  etiqueta: 'Modalidad Virtual', nota: 'Virtual' }
    ];

    const DIAS_CONFIG = {
        'Lunes':     { prefijo: 'LU',  turno: 'DIURNO', orden: 1 },
        'Martes':    { prefijo: 'MA',  turno: 'DIURNO', orden: 2 },
        'Miércoles': { prefijo: 'MI',  turno: 'DIURNO', orden: 3 },
        'Jueves':    { prefijo: 'JU',  turno: 'DIURNO', orden: 4 },
        'Viernes':   { prefijo: 'VI',  turno: 'DIURNO', orden: 5 },
        'Sábado':    { prefijo: 'SAB', turno: 'MIXTO',  orden: 6 },
        'Virtual':   { prefijo: 'SAB', turno: 'MIXTO',  orden: 7 }
    };

    const CARRERAS_CATALOGO = [
        { codigo: '1', nombre: 'TSU INFORMÁTICA' },
        { codigo: '2', nombre: 'TSU ADMINISTRACIÓN DE EMPRESAS' },
        { codigo: '7', nombre: 'TSU CONTADURÍA' },
        { codigo: '3', nombre: 'TSU RELACIONES INDUSTRIALES' },
        { codigo: '5', nombre: 'TSU ENFERMERÍA' },
        { codigo: '6', nombre: 'TSU FISIOTERAPIA' },
        { codigo: '4', nombre: 'TSU DISEÑO GRÁFICO' },
        { codigo: '8', nombre: 'TSU GASTRONOMÍA' },
        { codigo: '9', nombre: 'TSU TURISMO' }
    ];

    const SEED_DATA = {
        bloques: [
            { id: 1,   codigo: 'LU-B1',    dia: 'Lunes',     codigo_bloque: 'B1',    numero: 1,   hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',    turno: 'DIURNO', activo: true },
            { id: 2,   codigo: 'LU-B2',    dia: 'Lunes',     codigo_bloque: 'B2',    numero: 2,   hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',    turno: 'DIURNO', activo: true },
            { id: 3,   codigo: 'LU-B3',    dia: 'Lunes',     codigo_bloque: 'B3',    numero: 3,   hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',    turno: 'DIURNO', activo: true },
            { id: 4,   codigo: 'LU-B4',    dia: 'Lunes',     codigo_bloque: 'B4',    numero: 4,   hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',    turno: 'DIURNO', activo: true },
            { id: 5,   codigo: 'LU-B5',    dia: 'Lunes',     codigo_bloque: 'B5',    numero: 5,   hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',   turno: 'DIURNO', activo: true },
            { id: 6,   codigo: 'LU-B6',    dia: 'Lunes',     codigo_bloque: 'B6',    numero: 6,   hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',  turno: 'DIURNO', activo: true },
            { id: 7,   codigo: 'LU-B7',    dia: 'Lunes',     codigo_bloque: 'B7',    numero: 7,   hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',  turno: 'DIURNO', activo: true },
            { id: 8,   codigo: 'LU-B8',    dia: 'Lunes',     codigo_bloque: 'B8',    numero: 8,   hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',  turno: 'DIURNO', activo: true },
            { id: 9,   codigo: 'LU-B9',    dia: 'Lunes',     codigo_bloque: 'B9',    numero: 9,   hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',   turno: 'DIURNO', activo: true },
            { id: 10,  codigo: 'LU-B10',   dia: 'Lunes',     codigo_bloque: 'B10',   numero: 10,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',    turno: 'DIURNO', activo: true },
            { id: 11,  codigo: 'LU-B11',   dia: 'Lunes',     codigo_bloque: 'B11',   numero: 11,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',  turno: 'DIURNO', activo: true },
            { id: 12,  codigo: 'LU-B12',   dia: 'Lunes',     codigo_bloque: 'B12',   numero: 12,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',  turno: 'DIURNO', activo: true },
            { id: 13,  codigo: 'LU-B13',   dia: 'Lunes',     codigo_bloque: 'B13',   numero: 13,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',  turno: 'DIURNO', activo: true },
            { id: 14,  codigo: 'LU-B14',   dia: 'Lunes',     codigo_bloque: 'B14',   numero: 14,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',  turno: 'DIURNO', activo: true },
            { id: 15,  codigo: 'LU-B15',   dia: 'Lunes',     codigo_bloque: 'B15',   numero: 15,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',  turno: 'DIURNO', activo: true },
            { id: 16,  codigo: 'MA-B1',    dia: 'Martes',    codigo_bloque: 'B1',    numero: 16,  hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',    turno: 'DIURNO', activo: true },
            { id: 17,  codigo: 'MA-B2',    dia: 'Martes',    codigo_bloque: 'B2',    numero: 17,  hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',   turno: 'DIURNO', activo: true },
            { id: 18,  codigo: 'MA-B3',    dia: 'Martes',    codigo_bloque: 'B3',    numero: 18,  hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',   turno: 'DIURNO', activo: true },
            { id: 19,  codigo: 'MA-B4',    dia: 'Martes',    codigo_bloque: 'B4',    numero: 19,  hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',   turno: 'DIURNO', activo: true },
            { id: 20,  codigo: 'MA-B5',    dia: 'Martes',    codigo_bloque: 'B5',    numero: 20,  hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',  turno: 'DIURNO', activo: true },
            { id: 21,  codigo: 'MA-B6',    dia: 'Martes',    codigo_bloque: 'B6',    numero: 21,  hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',  turno: 'DIURNO', activo: true },
            { id: 22,  codigo: 'MA-B7',    dia: 'Martes',    codigo_bloque: 'B7',    numero: 22,  hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',  turno: 'DIURNO', activo: true },
            { id: 23,  codigo: 'MA-B8',    dia: 'Martes',    codigo_bloque: 'B8',    numero: 23,  hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',  turno: 'DIURNO', activo: true },
            { id: 24,  codigo: 'MA-B9',    dia: 'Martes',    codigo_bloque: 'B9',    numero: 24,  hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',  turno: 'DIURNO', activo: true },
            { id: 25,  codigo: 'MA-B10',   dia: 'Martes',    codigo_bloque: 'B10',   numero: 25,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',    turno: 'DIURNO', activo: true },
            { id: 26,  codigo: 'MA-B11',   dia: 'Martes',    codigo_bloque: 'B11',   numero: 26,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',  turno: 'DIURNO', activo: true },
            { id: 27,  codigo: 'MA-B12',   dia: 'Martes',    codigo_bloque: 'B12',   numero: 27,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',  turno: 'DIURNO', activo: true },
            { id: 28,  codigo: 'MA-B13',   dia: 'Martes',    codigo_bloque: 'B13',   numero: 28,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',  turno: 'DIURNO', activo: true },
            { id: 29,  codigo: 'MA-B14',   dia: 'Martes',    codigo_bloque: 'B14',   numero: 29,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',  turno: 'DIURNO', activo: true },
            { id: 30,  codigo: 'MA-B15',   dia: 'Martes',    codigo_bloque: 'B15',   numero: 30,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',  turno: 'DIURNO', activo: true },
            { id: 31,  codigo: 'MI-B1',    dia: 'Miércoles', codigo_bloque: 'B1',    numero: 31,  hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',   turno: 'DIURNO', activo: true },
            { id: 32,  codigo: 'MI-B2',    dia: 'Miércoles', codigo_bloque: 'B2',    numero: 32,  hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',   turno: 'DIURNO', activo: true },
            { id: 33,  codigo: 'MI-B3',    dia: 'Miércoles', codigo_bloque: 'B3',    numero: 33,  hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',   turno: 'DIURNO', activo: true },
            { id: 34,  codigo: 'MI-B4',    dia: 'Miércoles', codigo_bloque: 'B4',    numero: 34,  hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',   turno: 'DIURNO', activo: true },
            { id: 35,  codigo: 'MI-B5',    dia: 'Miércoles', codigo_bloque: 'B5',    numero: 35,  hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',  turno: 'DIURNO', activo: true },
            { id: 36,  codigo: 'MI-B6',    dia: 'Miércoles', codigo_bloque: 'B6',    numero: 36,  hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',  turno: 'DIURNO', activo: true },
            { id: 37,  codigo: 'MI-B7',    dia: 'Miércoles', codigo_bloque: 'B7',    numero: 37,  hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',  turno: 'DIURNO', activo: true },
            { id: 38,  codigo: 'MI-B8',    dia: 'Miércoles', codigo_bloque: 'B8',    numero: 38,  hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',  turno: 'DIURNO', activo: true },
            { id: 39,  codigo: 'MI-B9',    dia: 'Miércoles', codigo_bloque: 'B9',    numero: 39,  hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',   turno: 'DIURNO', activo: true },
            { id: 40,  codigo: 'MI-B10',   dia: 'Miércoles', codigo_bloque: 'B10',   numero: 40,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',    turno: 'DIURNO', activo: true },
            { id: 41,  codigo: 'MI-B11',   dia: 'Miércoles', codigo_bloque: 'B11',   numero: 41,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',  turno: 'DIURNO', activo: true },
            { id: 42,  codigo: 'MI-B12',   dia: 'Miércoles', codigo_bloque: 'B12',   numero: 42,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',  turno: 'DIURNO', activo: true },
            { id: 43,  codigo: 'MI-B13',   dia: 'Miércoles', codigo_bloque: 'B13',   numero: 43,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',  turno: 'DIURNO', activo: true },
            { id: 44,  codigo: 'MI-B14',   dia: 'Miércoles', codigo_bloque: 'B14',   numero: 44,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',  turno: 'DIURNO', activo: true },
            { id: 45,  codigo: 'MI-B15',   dia: 'Miércoles', codigo_bloque: 'B15',   numero: 45,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',  turno: 'DIURNO', activo: true },
            { id: 46,  codigo: 'JU-B1',    dia: 'Jueves',    codigo_bloque: 'B1',    numero: 46,  hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',   turno: 'DIURNO', activo: true },
            { id: 47,  codigo: 'JU-B2',    dia: 'Jueves',    codigo_bloque: 'B2',    numero: 47,  hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',   turno: 'DIURNO', activo: true },
            { id: 48,  codigo: 'JU-B3',    dia: 'Jueves',    codigo_bloque: 'B3',    numero: 48,  hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',   turno: 'DIURNO', activo: true },
            { id: 49,  codigo: 'JU-B4',    dia: 'Jueves',    codigo_bloque: 'B4',    numero: 49,  hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',   turno: 'DIURNO', activo: true },
            { id: 50,  codigo: 'JU-B5',    dia: 'Jueves',    codigo_bloque: 'B5',    numero: 50,  hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',   turno: 'DIURNO', activo: true },
            { id: 51,  codigo: 'JU-B6',    dia: 'Jueves',    codigo_bloque: 'B6',    numero: 51,  hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',   turno: 'DIURNO', activo: true },
            { id: 52,  codigo: 'JU-B7',    dia: 'Jueves',    codigo_bloque: 'B7',    numero: 52,  hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',   turno: 'DIURNO', activo: true }, 
            { id: 53,  codigo: 'JU-B8',    dia: 'Jueves',    codigo_bloque: 'B8',    numero: 53,  hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',   turno: 'DIURNO', activo: true },
            { id: 54,  codigo: 'JU-B9',    dia: 'Jueves',    codigo_bloque: 'B9',    numero: 54,  hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',   turno: 'DIURNO', activo: true },
            { id: 55,  codigo: 'JU-B10',   dia: 'Jueves',    codigo_bloque: 'B10',   numero: 55,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',   turno: 'DIURNO', activo: true },
            { id: 56,  codigo: 'JU-B11',   dia: 'Jueves',    codigo_bloque: 'B11',   numero: 56,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',   turno: 'DIURNO', activo: true },
            { id: 57,  codigo: 'JU-B12',   dia: 'Jueves',    codigo_bloque: 'B12',   numero: 57,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',   turno: 'DIURNO', activo: true },
            { id: 58,  codigo: 'JU-B13',   dia: 'Jueves',    codigo_bloque: 'B13',   numero: 58,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',   turno: 'DIURNO', activo: true },
            { id: 59,  codigo: 'JU-B14',   dia: 'Jueves',    codigo_bloque: 'B14',   numero: 59,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',   turno: 'DIURNO', activo: true },
            { id: 60,  codigo: 'JU-B15',   dia: 'Jueves',    codigo_bloque: 'B15',   numero: 60,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',   turno: 'DIURNO', activo: true },
            { id: 61,  codigo: 'VI-B1',    dia: 'Viernes',   codigo_bloque: 'B1',    numero: 61,  hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',   turno: 'DIURNO', activo: true },
            { id: 62,  codigo: 'VI-B2',    dia: 'Viernes',   codigo_bloque: 'B2',    numero: 62,  hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',   turno: 'DIURNO', activo: true },
            { id: 63,  codigo: 'VI-B3',    dia: 'Viernes',   codigo_bloque: 'B3',    numero: 63,  hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',   turno: 'DIURNO', activo: true },
            { id: 64,  codigo: 'VI-B4',    dia: 'Viernes',   codigo_bloque: 'B4',    numero: 64,  hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',   turno: 'DIURNO', activo: true },
            { id: 65,  codigo: 'VI-B5',    dia: 'Viernes',   codigo_bloque: 'B5',    numero: 65,  hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',   turno: 'DIURNO', activo: true },
            { id: 66,  codigo: 'VI-B6',    dia: 'Viernes',   codigo_bloque: 'B6',    numero: 66,  hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',   turno: 'DIURNO', activo: true },
            { id: 67,  codigo: 'VI-B7',    dia: 'Viernes',   codigo_bloque: 'B7',    numero: 67,  hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',   turno: 'DIURNO', activo: true },
            { id: 68,  codigo: 'VI-B8',    dia: 'Viernes',   codigo_bloque: 'B8',    numero: 68,  hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',   turno: 'DIURNO', activo: true },
            { id: 69,  codigo: 'VI-B9',    dia: 'Viernes',   codigo_bloque: 'B9',    numero: 69,  hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',   turno: 'DIURNO', activo: true },
            { id: 70,  codigo: 'VI-B10',   dia: 'Viernes',   codigo_bloque: 'B10',   numero: 70,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',   turno: 'DIURNO', activo: true },
            { id: 71,  codigo: 'VI-B11',   dia: 'Viernes',   codigo_bloque: 'B11',   numero: 71,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',   turno: 'DIURNO', activo: true },
            { id: 72,  codigo: 'VI-B12',   dia: 'Viernes',   codigo_bloque: 'B12',   numero: 72,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',   turno: 'DIURNO', activo: true },
            { id: 73,  codigo: 'VI-B13',   dia: 'Viernes',   codigo_bloque: 'B13',   numero: 73,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',   turno: 'DIURNO', activo: true },
            { id: 74,  codigo: 'VI-B14',   dia: 'Viernes',   codigo_bloque: 'B14',   numero: 74,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',   turno: 'DIURNO', activo: true },
            { id: 75,  codigo: 'VI-B15',   dia: 'Viernes',   codigo_bloque: 'B15',   numero: 75,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',   turno: 'DIURNO', activo: true },
            { id: 76,  codigo: 'SAB-B1',   dia: 'Sábado',    codigo_bloque: 'B1',    numero: 76,  hora_inicio: '07:00',   hora_fin: '07:45',   etiqueta: '7:00am - 7:45am',   turno: 'MIXTO',  activo: true },
            { id: 77,  codigo: 'SAB-B2',   dia: 'Sábado',    codigo_bloque: 'B2',    numero: 77,  hora_inicio: '07:45',   hora_fin: '08:30',   etiqueta: '7:45am - 8:30am',   turno: 'MIXTO',  activo: true },
            { id: 78,  codigo: 'SAB-B3',   dia: 'Sábado',    codigo_bloque: 'B3',    numero: 78,  hora_inicio: '08:30',   hora_fin: '08:45',   etiqueta: '8:30am - 8:45am',   turno: 'MIXTO',  activo: true },
            { id: 79,  codigo: 'SAB-B4',   dia: 'Sábado',    codigo_bloque: 'B4',    numero: 79,  hora_inicio: '08:45',   hora_fin: '09:30',   etiqueta: '8:45am - 9:30am',   turno: 'MIXTO',  activo: true },
            { id: 80,  codigo: 'SAB-B5',   dia: 'Sábado',    codigo_bloque: 'B5',    numero: 80,  hora_inicio: '09:30',   hora_fin: '10:15',   etiqueta: '9:30am - 10:15am',   turno: 'MIXTO',  activo: true },
            { id: 81,  codigo: 'SAB-B6',   dia: 'Sábado',    codigo_bloque: 'B6',    numero: 81,  hora_inicio: '10:15',   hora_fin: '11:00',   etiqueta: '10:15am - 11:00am',   turno: 'MIXTO',  activo: true },
            { id: 82,  codigo: 'SAB-B7',   dia: 'Sábado',    codigo_bloque: 'B7',    numero: 82,  hora_inicio: '11:00',   hora_fin: '11:45',   etiqueta: '11:00am - 11:45am',   turno: 'MIXTO',  activo: true },
            { id: 83,  codigo: 'SAB-B8',   dia: 'Sábado',    codigo_bloque: 'B8',    numero: 83,  hora_inicio: '11:45',   hora_fin: '12:30',   etiqueta: '11:45am - 12:30pm',   turno: 'MIXTO',  activo: true },
            { id: 84,  codigo: 'SAB-B9',   dia: 'Sábado',    codigo_bloque: 'B9',    numero: 84,  hora_inicio: '12:30',   hora_fin: '13:15',   etiqueta: '12:30pm - 1:15pm',   turno: 'MIXTO',  activo: true },
            { id: 85,  codigo: 'SAB-B10',  dia: 'Sábado',    codigo_bloque: 'B10',   numero: 85,  hora_inicio: '13:15',   hora_fin: '14:00',   etiqueta: '1:15pm - 2:00pm',   turno: 'MIXTO',  activo: true },
            { id: 86,  codigo: 'SAB-B11',  dia: 'Sábado',    codigo_bloque: 'B11',   numero: 86,  hora_inicio: '14:00',   hora_fin: '14:45',   etiqueta: '2:00pm - 2:45pm',   turno: 'MIXTO',  activo: true },
            { id: 87,  codigo: 'SAB-B12',  dia: 'Sábado',    codigo_bloque: 'B12',   numero: 87,  hora_inicio: '14:45',   hora_fin: '15:30',   etiqueta: '2:45pm - 3:30pm',   turno: 'MIXTO',  activo: true },
            { id: 88,  codigo: 'SAB-B13',  dia: 'Sábado',    codigo_bloque: 'B13',   numero: 88,  hora_inicio: '15:30',   hora_fin: '15:45',   etiqueta: '3:30pm - 3:45pm',   turno: 'MIXTO',  activo: true },
            { id: 89,  codigo: 'SAB-B14',  dia: 'Sábado',    codigo_bloque: 'B14',   numero: 89,  hora_inicio: '15:45',   hora_fin: '16:30',   etiqueta: '3:45pm - 4:30pm',   turno: 'MIXTO',  activo: true },
            { id: 90,  codigo: 'SAB-B15',  dia: 'Sábado',    codigo_bloque: 'B15',   numero: 90,  hora_inicio: '16:30',   hora_fin: '17:15',   etiqueta: '4:30pm - 5:15pm',   turno: 'MIXTO',  activo: true },
            { id: 91,  codigo: 'SAB-VIRT', dia: 'Virtual',   codigo_bloque: 'VIRT',  numero: 99,  hora_inicio: 'VIRT',    hora_fin: 'VIRT',    etiqueta: 'Modalidad Virtual', turno: 'MIXTO',  activo: true }
        ],
        malla: [
            { id: 1,    codigo: 'IIN1132',     siglas: 'IIN',    nombre: 'INTRODUCCIÓN A LA INFORMÁTICA',                                              carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 2,    codigo: 'ALG1132',     siglas: 'ALG',    nombre: 'ALGORITMICA',                                                                carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 3,    codigo: 'LCO1132',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 4,    codigo: 'LMA1132',     siglas: 'LMA',    nombre: 'LÓGICA MATEMÁTICA',                                                          carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 5,    codigo: 'MAT1132',     siglas: 'MAT',    nombre: 'MATEMÁTICA I',                                                               carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 6,    codigo: 'EFD1121',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 7,    codigo: 'ITE1122',     siglas: 'ITE',    nombre: 'INGLÉS TÉCNICO I',                                                           carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 8,    codigo: 'TEI1122',     siglas: 'TEI',    nombre: 'TÉCNICAS DE ESTUDIO E INVESTIGACIÓN',                                        carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 9,    codigo: 'EDA1243',     siglas: 'EDA',    nombre: 'ESTRUCTURAS DE DATOS',                                                       carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 10,   codigo: 'ITE1222',     siglas: 'ITE',    nombre: 'INGLÉS TÉCNICO II',                                                          carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 11,   codigo: 'MAT1234',     siglas: 'MAT',    nombre: 'MATEMÁTICA II',                                                              carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 12,   codigo: 'MIN1232',     siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 13,   codigo: 'OSI1232',     siglas: 'OSI',    nombre: 'ORGANIZACIÓN Y SISTEMAS',                                                    carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 14,   codigo: 'PRO1254',     siglas: 'PRO',    nombre: 'PROGRAMACIÓN I',                                                             carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 15,   codigo: 'SIN1232',     siglas: 'SIN',    nombre: 'SISTEMAS DE INFORMACIÓN',                                                    carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 16,   codigo: 'ACO1343',     siglas: 'ACO',    nombre: 'ARQUITECTURA DEL COMPUTADOR',                                                carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 17,   codigo: 'ADS1343',     siglas: 'ADS',    nombre: 'ANÁLISIS Y DISEÑO DE SISTEMAS I',                                            carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 18,   codigo: 'BDA1343',     siglas: 'BDA',    nombre: 'BASE DE DATOS',                                                              carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 19,   codigo: 'CMA1332',     siglas: 'CMA',    nombre: 'CÁLCULO MATRICIAL',                                                          carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 20,   codigo: 'EGE1332',     siglas: 'EGE',    nombre: 'ESTADÍSTICA GENERAL',                                                        carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 21,   codigo: 'PRO1354',     siglas: 'PRO',    nombre: 'PROGRAMACIÓN II',                                                            carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 22,   codigo: 'TEL1322',     siglas: 'TEL',    nombre: 'TELECOMUNICACIONES',                                                         carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 23,   codigo: 'ADS1443',     siglas: 'ADS',    nombre: 'ANÁLISIS Y DISEÑO DE SISTEMAS II',                                           carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 24,   codigo: 'EPR1432',     siglas: 'EPR',    nombre: 'ESTADÍSTICA PROBABILÍSTICA',                                                 carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 25,   codigo: 'ISO1421',     siglas: 'ISO',    nombre: 'INFORMÁTICA SOCIEDAD Y ORGANIZACIÓN',                                        carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 26,   codigo: 'MDA1432',     siglas: 'MDA',    nombre: 'MODELO DE DATOS',                                                            carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 27,   codigo: 'PRO1454',     siglas: 'PRO',    nombre: 'PROGRAMACIÓN III',                                                           carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 28,   codigo: 'RED1432',     siglas: 'RED',    nombre: 'REDES I',                                                                    carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 29,   codigo: 'SERCOM01',    siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 30,   codigo: 'SOP1432',     siglas: 'SOP',    nombre: 'SISTEMAS OPERATIVOS',                                                        carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 31,   codigo: 'ASC1532',     siglas: 'ASC',    nombre: 'AUDITORÍA DE SISTEMAS COMPUTARIZADOS',                                       carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 32,   codigo: 'IET1522',     siglas: 'IET',    nombre: 'INFORMÁTICA Y ÉTICA',                                                        carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 33,   codigo: 'IOP1522',     siglas: 'IOP',    nombre: 'INVESTIGACIÓN DE OPERACIONES',                                               carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 34,   codigo: 'PDA1542',     siglas: 'PDA',    nombre: 'PROCESAMIENTO DE DATOS',                                                     carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 35,   codigo: 'PPR1532',     siglas: 'PPR',    nombre: 'PLANIFICACIÓN DE PROYECTOS',                                                 carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 36,   codigo: 'PRO1554',     siglas: 'PRO',    nombre: 'PROGRAMACIÓN IV',                                                            carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 37,   codigo: 'RED1532',     siglas: 'RED',    nombre: 'REDES II',                                                                   carrera: 'TSU INFORMÁTICA',                carrera_cod: '1', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 38,   codigo: 'ADM2133',     siglas: 'ADM',    nombre: 'ADMINISTRACIÓN',                                                             carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 39,   codigo: 'CON2143',     siglas: 'CON',    nombre: 'CONTABILIDAD I',                                                             carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 40,   codigo: 'EFD2121',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 41,   codigo: 'IBA2133',     siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA',                                                         carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 42,   codigo: 'ING2142',     siglas: 'ING',    nombre: 'INGLÉS I',                                                                   carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 43,   codigo: 'LCO2142',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 44,   codigo: 'MAT2143',     siglas: 'MAT',    nombre: 'MATEMÁTICA I',                                                               carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 45,   codigo: 'TEI2143',     siglas: 'TEI',    nombre: 'TÉCNICAS DE ESTUDIO E INVESTIGACIÓN',                                        carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 46,   codigo: 'CBO2231',     siglas: 'CBO',    nombre: 'CÁTEDRA BOLIVARIANA',                                                        carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 47,   codigo: 'CON2243',     siglas: 'CON',    nombre: 'CONTABILIDAD II',                                                            carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 48,   codigo: 'COR2233',     siglas: 'COR',    nombre: 'COMPORTAMIENTO ORGANIZACIONAL',                                              carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 49,   codigo: 'ECO2233',     siglas: 'ECO',    nombre: 'ECONOMÍA',                                                                   carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 50,   codigo: 'ING2242',     siglas: 'ING',    nombre: 'INGLÉS II',                                                                  carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 51,   codigo: 'MAT2243',     siglas: 'MAT',    nombre: 'MATEMÁTICA II',                                                              carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 52,   codigo: 'MIN2243',     siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 53,   codigo: 'PCT2223',     siglas: 'PCT',    nombre: 'PROBLEMÁTICA CONTEMPORANEA DE LA CIENCIA Y TECNOLOGÍA',                      carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 54,   codigo: 'AEM2343',     siglas: 'AEM',    nombre: 'ADMINISTRACIÓN DE EMPRESAS',                                                 carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 55,   codigo: 'APE2343',     siglas: 'APE',    nombre: 'ADMINISTRACIÓN DE PERSONAL',                                                 carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 56,   codigo: 'CCO2343',     siglas: 'CCO',    nombre: 'CONTABILIDAD DE COSTOS',                                                     carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 57,   codigo: 'CON2343',     siglas: 'CON',    nombre: 'CONTABILIDAD III',                                                           carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 58,   codigo: 'EAM2321',     siglas: 'EAM',    nombre: 'EDUCACIÓN AMBIENTAL',                                                        carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 59,   codigo: 'EGE2343',     siglas: 'EGE',    nombre: 'ESTADÍSTICA GENERAL',                                                        carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 60,   codigo: 'MER2343',     siglas: 'MER',    nombre: 'MERCADEO',                                                                   carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 61,   codigo: 'PDS2322',     siglas: 'PDS',    nombre: 'PROBLEMÁTICA DEL DESARROLLO SOCIAL Y ECONÓMICO',                             carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 62,   codigo: 'AEF2443',     siglas: 'AEF',    nombre: 'ANÁLISIS DE ESTADOS FINANCIEROS',                                            carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 63,   codigo: 'APU2443',     siglas: 'APU',    nombre: 'ADMINISTRACIÓN PÚBLICA',                                                     carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 64,   codigo: 'DME2443',     siglas: 'DME',    nombre: 'DERECHO MERCANTIL',                                                          carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 65,   codigo: 'EST2442',     siglas: 'EST',    nombre: 'ESTADÍSTICA I',                                                              carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 66,   codigo: 'OIN2443',     siglas: 'OIN',    nombre: 'ORGANIZACIÓN INDUSTRIAL',                                                    carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 67,   codigo: 'PCP2443',     siglas: 'PCP',    nombre: 'PRESUPUESTO Y CONTROL PRESUPUESTARIO',                                       carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 68,   codigo: 'PDI2443',     siglas: 'PDI',    nombre: 'PROGRAMACIÓN Y DIAGRAMACIÓN',                                                carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 69,   codigo: 'SERCOM02',    siglas: 'SERCOM',    nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 70,   codigo: 'DLA2543',     siglas: 'DLA',    nombre: 'DERECHO LABORAL',                                                            carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 71,   codigo: 'IME2543',     siglas: 'IME',    nombre: 'INVESTIGACIÓN DE MERCADO',                                                   carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 72,   codigo: 'MFI2543',     siglas: 'MFI',    nombre: 'MATEMÁTICA FINANCIERA',                                                      carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 73,   codigo: 'PPR2543',     siglas: 'PPR',    nombre: 'PLANIFICACIÓN DE PROYECTOS',                                                 carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 74,   codigo: 'RIN2543',     siglas: 'RIN',    nombre: 'RELACIONES INDUSTRIALES',                                                    carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 75,   codigo: 'SPA2543',     siglas: 'SPA',    nombre: 'SISTEMAS Y PROCEDIMIENTOS ADMINISTRATIVOS',                                  carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 76,   codigo: 'TAU2543',     siglas: 'TAU',    nombre: 'TÉCNICAS DE AUDITORÍAS',                                                     carrera: 'TSU ADMINISTRACIÓN DE EMPRESAS', carrera_cod: '2', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 77,   codigo: 'ADM7133',     siglas: 'ADM',    nombre: 'ADMINISTRACIÓN',                                                             carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 78,   codigo: 'CON7143',     siglas: 'CON',    nombre: 'CONTABILIDAD I',                                                             carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 79,   codigo: 'ECO7142',     siglas: 'ECO',    nombre: 'ECONOMÍA I',                                                                 carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 80,   codigo: 'EFD7121',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 81,   codigo: 'IBA7132',     siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA',                                                         carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 82,   codigo: 'ING7142',     siglas: 'ING',    nombre: 'INGLÉS I',                                                                   carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 83,   codigo: 'LCO7142',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 84,   codigo: 'MAT7143',     siglas: 'MAT',    nombre: 'MATEMÁTICA I',                                                               carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 85,   codigo: 'CON7243',     siglas: 'CON',    nombre: 'CONTABILIDAD II',                                                            carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 86,   codigo: 'COR7232',     siglas: 'COR',    nombre: 'COMPORTAMIENTO ORGANIZACIONAL',                                              carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 87,   codigo: 'DME7242',     siglas: 'DME',    nombre: 'DERECHO MERCANTIL',                                                          carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 88,   codigo: 'ECO7242',     siglas: 'ECO',    nombre: 'ECONOMÍA II',                                                                carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 89,   codigo: 'IBA7232',     siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA II',                                                      carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 90,   codigo: 'ING7242',     siglas: 'ING',    nombre: 'INGLÉS II',                                                                  carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 91,   codigo: 'MAT7243',     siglas: 'MAT',    nombre: 'MATEMÁTICA II',                                                              carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 92,   codigo: 'MIN7243',     siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 93,   codigo: 'AEM7343',     siglas: 'AEM',    nombre: 'ADMINISTRACIÓN DE EMPRESAS',                                                 carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 94,   codigo: 'CCO7343',     siglas: 'CCO',    nombre: 'CONTABILIDAD DE COSTOS I',                                                   carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 95,   codigo: 'CIN7343',     siglas: 'CIN',    nombre: 'CONTABILIDAD INTERMEDIA',                                                    carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 96,   codigo: 'DLA7342',     siglas: 'DLA',    nombre: 'DERECHO LABORAL',                                                            carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 97,   codigo: 'EAM7321',     siglas: 'EAM',    nombre: 'EDUCACIÓN AMBIENTAL',                                                        carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 98,   codigo: 'EST7343',     siglas: 'EST',    nombre: 'ESTADÍSTICA I',                                                              carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 99,   codigo: 'MFI7343',     siglas: 'MFI',    nombre: 'MATEMÁTICA FINANCIERA',                                                      carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 100,  codigo: 'PDS7322',     siglas: 'PDS',    nombre: 'PROBLEMÁTICA DEL DESARROLLO SOCIAL Y ECONÓMICO',                             carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 3, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 101,  codigo: 'AEF7443',     siglas: 'AEF',    nombre: 'ANÁLISIS DE ESTADOS FINANCIEROS',                                            carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 102,  codigo: 'CAV7443',     siglas: 'CAV',    nombre: 'CONTABILIDAD AVANZADA',                                                      carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 103,  codigo: 'CCO7443',     siglas: 'CCO',    nombre: 'CONTABILIDAD DE COSTOS II',                                                  carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 104,  codigo: 'DTR7442',     siglas: 'DTR',    nombre: 'DERECHO TRIBUTARIO',                                                         carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 105,  codigo: 'EST7443',     siglas: 'EST',    nombre: 'ESTADÍSTICA II',                                                             carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 106,  codigo: 'FDA7442',     siglas: 'FDA',    nombre: 'FUNDAMENTOS DE LA AUDITORÍA',                                                carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 107,  codigo: 'PCP7443',     siglas: 'PCP',    nombre: 'PRESUPUESTO Y CONTROL PRESUPUESTARIO',                                       carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 108,  codigo: 'SERCOM07',    siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 109,  codigo: 'AFI7543',     siglas: 'AFI',    nombre: 'AUDITORÍA FINANCIERA',                                                       carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 110,  codigo: 'CFI7543',     siglas: 'CFI',    nombre: 'CONTABILIDAD FISCAL',                                                        carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 111,  codigo: 'EPR7542',     siglas: 'EPR',    nombre: 'ÉTICA PROFESIONAL',                                                          carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 112,  codigo: 'IOP7543',     siglas: 'IOP',    nombre: 'INVESTIGACIÓN DE OPERACIONES',                                               carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 113,  codigo: 'PPR7543',     siglas: 'PPR',    nombre: 'PLANIFICACIÓN DE PROYECTOS',                                                 carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 114,  codigo: 'RIN7543',     siglas: 'RIN',    nombre: 'RELACIONES INDUSTRIALES',                                                    carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 115,  codigo: 'SPA7543',     siglas: 'SPA',    nombre: 'SISTEMAS Y PROCEDIMIENTOS ADMINISTRATIVOS',                                  carrera: 'TSU CONTADURÍA',                 carrera_cod: '7', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 116,  codigo: 'CON8154',     siglas: 'CON',    nombre: 'CONTABILIDAD I',                                                             carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 5, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 117,  codigo: 'EFD8121',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 118,  codigo: 'FAD8123',     siglas: 'FAD',    nombre: 'FUNDAMENTOS DE ADMINISTRACIÓN',                                              carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 2, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 119,  codigo: 'ING8132',     siglas: 'ING',    nombre: 'INGLÉS I',                                                                   carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 120,  codigo: 'IRI8133',     siglas: 'IRI',    nombre: 'INTRODUCCIÓN A LAS RELACIONES INDUSTRIALES',                                 carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 121,  codigo: 'LCO8122',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 122,  codigo: 'MAT8143',     siglas: 'MAT',    nombre: 'MATEMÁTICA I',                                                               carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 123,  codigo: 'MIN8122',     siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 124,  codigo: 'CON8243',     siglas: 'CON',    nombre: 'CONTABILIDAD II',                                                            carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 125,  codigo: 'FEC8222',     siglas: 'FEC',    nombre: 'FUNDAMENTOS DE ECONOMÍA',                                                    carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 126,  codigo: 'ING8232',     siglas: 'ING',    nombre: 'INGLÉS II',                                                                  carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 127,  codigo: 'INI8243',     siglas: 'INI',    nombre: 'INTRODUCCIÓN A LA INFORMÁTICA',                                              carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 128,  codigo: 'LOR8233',     siglas: 'LOR',    nombre: 'LEGISLACIÓN ORGANIZACIONAL',                                                 carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 129,  codigo: 'MAT8243',     siglas: 'MAT',    nombre: 'MATEMÁTICA II',                                                              carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 130,  codigo: 'PSG8233',     siglas: 'PSG',    nombre: 'PSICOLOGÍA GENERAL Y SOCIAL',                                                carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 131,  codigo: 'ATR8332',     siglas: 'ATR',    nombre: 'ADMINISTRACIÓN TRIBUTARIA',                                                  carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 132,  codigo: 'EGE8343',     siglas: 'EGE',    nombre: 'ESTADÍSTICA GENERAL',                                                        carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 133,  codigo: 'HSI8333',     siglas: 'HSI',    nombre: 'HIGIENE Y SEGURIDAD INDUSTRIAL',                                             carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 134,  codigo: 'ING8332',     siglas: 'ING',    nombre: 'INGLÉS III',                                                                 carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 135,  codigo: 'LLA8343',     siglas: 'LLA',    nombre: 'LEGISLACIÓN LABORAL',                                                        carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 136,  codigo: '2349880',     siglas: 'OCT',    nombre: 'ORGANIZACIÓN CIENTÍFICA DEL TRABAJO',                                        carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 137,  codigo: 'PSI8333',     siglas: 'PSI',    nombre: 'PSICOLOGÍA INDUSTRIAL',                                                      carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 138,  codigo: 'ACC8443',     siglas: 'ACC',    nombre: 'ANÁLISIS Y CLASIFICACIÓN DE CARGOS',                                         carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 139,  codigo: 'OMT8443',     siglas: 'OMT',    nombre: 'ORGANIZACIÓN Y MÉTODOS DEL TRABAJO',                                         carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 140,  codigo: 'PLP8443',     siglas: 'PLP',    nombre: 'PLANIFICACIÓN Y PRESUPUESTO',                                                carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 141,  codigo: 'RLA8433',     siglas: 'RLA',    nombre: 'RELACIONES LABORALES',                                                       carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 142,  codigo: 'RSP8433',     siglas: 'RSP',    nombre: 'RECLUTAMIENTO Y SELECCIÓN DE PERSONAL',                                      carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 143,  codigo: 'SERCOM08',    siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 144,  codigo: 'SES8433',     siglas: 'SES',    nombre: 'SEGURIDAD SOCIAL',                                                           carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 145,  codigo: 'SPE8433',     siglas: 'SPE',    nombre: 'SUPERVISIÓN DE PERSONAL',                                                    carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 146,  codigo: 'ADN8543',     siglas: 'ADN',    nombre: 'ADMINISTRACIÓN DE NÓMINA',                                                   carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 147,  codigo: 'CAD8533',     siglas: 'CAD',    nombre: 'CAPACITACIÓN Y ADIESTRAMIENTO',                                              carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 148,  codigo: 'ERH8533',     siglas: 'ERH',    nombre: 'EVALUACIÓN DE LOS RECURSOS HUMANOS',                                         carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 149,  codigo: 'PES8522',     siglas: 'PES',    nombre: 'PLANIFICACIÓN ESTRATÉGICA DE RECURSOS HUMANOS',                              carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 150,  codigo: 'PPL8543',     siglas: 'PPL',    nombre: 'PROCEDIMIENTOS Y PRÁCTICAS LABORALES',                                       carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 151,  codigo: 'PPR8522',     siglas: 'PPR',    nombre: 'PLANIFICACIÓN DE PROYECTOS',                                                 carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 152,  codigo: 'RCO8543',     siglas: 'RCO',    nombre: 'REGISTRO Y CONTROL',                                                         carrera: 'TSU RELACIONES INDUSTRIALES',    carrera_cod: '3', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 153,  codigo: 'AUD51021',    siglas: 'AUD',    nombre: 'AUTODESARROLLO',                                                             carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 154,  codigo: 'BIO51022',    siglas: 'BIO',    nombre: 'BIOQUÍMICA',                                                                 carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 155,  codigo: 'EFD51021',    siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 156,  codigo: 'ENB51129',    siglas: 'ENB',    nombre: 'ENFERMERÍA BÁSICA',                                                          carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 157,  codigo: 'ING51042',    siglas: 'ING',    nombre: 'INGLÉS INSTRUMENTAL',                                                        carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 158,  codigo: 'LCO51042',    siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 159,  codigo: 'MOR51044',    siglas: 'MOR',    nombre: 'MORFOLOGÍA',                                                                 carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 1, horas_semanales: 4, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 160,  codigo: 'ANH52042',    siglas: 'ANH',    nombre: 'ANATOMÍA HUMANA',                                                            carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 161,  codigo: 'EMI52129',    siglas: 'EMI',    nombre: 'ENFERMERÍA MATERNO INFANTIL I',                                              carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 162,  codigo: 'EPE52022',    siglas: 'EPE',    nombre: 'ÉTICA PROFESIONAL DE ENFERMERÍA',                                            carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 163,  codigo: 'IBA52022',    siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA',                                                         carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 164,  codigo: 'NUD52021',    siglas: 'NUD',    nombre: 'NUTRICIÓN Y DIETÉTICA',                                                      carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 165,  codigo: 'PSG52042',    siglas: 'PSG',    nombre: 'PSICOLOGÍA GENERAL',                                                         carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 166,  codigo: 'SAP52021',    siglas: 'SAP',    nombre: 'SOCIOANTROPOLOGÍA',                                                          carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 167,  codigo: 'ESE53021',    siglas: 'ESE',    nombre: 'ESTADÍSTICA DE SALUD Y EPIDEMIOLOGÍA',                                       carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 168,  codigo: 'ESP53129',    siglas: 'ESP',    nombre: 'ENFERMERÍA EN SALUD MENTAL Y PSIQUIATRÍA',                                   carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 169,  codigo: 'FAR53042',    siglas: 'FAR',    nombre: 'FARMACOLOGÍA',                                                               carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 170,  codigo: 'FFP53042',    siglas: 'FFP',    nombre: 'FISIOLOGÍA Y FISIOPATOLOGÍA I',                                              carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 171,  codigo: 'MIN53042',    siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 172,  codigo: 'MIP53042',    siglas: 'MIP',    nombre: 'MICROBIOLOGÍA Y PARASITOLOGÍA',                                              carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 173,  codigo: 'SDE53042',    siglas: 'SDE',    nombre: 'SALUD Y DESARROLLO ECONÓMICO-SOCIAL',                                        carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 174,  codigo: 'EMI54129',    siglas: 'EMI',    nombre: 'ENFERMERÍA MATERNO INFANTIL II',                                             carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 4, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 175,  codigo: 'EMQ54129',    siglas: 'EMQ',    nombre: 'ENFERMERÍA MÉDICO QUIRÚRGICO I',                                             carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 4, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 176,  codigo: 'FFP54042',    siglas: 'FFP',    nombre: 'FISIOLOGÍA Y FISIOPATOLOGÍA II',                                             carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 4, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 177,  codigo: 'SERCOM54020', siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 4, horas_semanales: 2, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 178,  codigo: 'AAE55063',    siglas: 'AAE',    nombre: 'ADMINISTRACIÓN DE LA ATENCIÓN DE ENFERMERÍA',                                carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 5, horas_semanales: 6, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 179,  codigo: 'ECI55129',    siglas: 'ECI',    nombre: 'ENFERMERÍA COMUNITARIA E INVESTIGACIÓN APLICADA',                            carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 5, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 180,  codigo: 'EMQ55129',    siglas: 'EMQ',    nombre: 'ENFERMERÍA MÉDICO QUIRÚRGICO II',                                            carrera: 'TSU ENFERMERÍA',                 carrera_cod: '5', nivel: 5, horas_semanales: 12, creditos: 9, tipo: 'Obligatoria', activo: true },
            { id: 181,  codigo: 'BIO61032',    siglas: 'BIO',    nombre: 'BIOQUÍMICA',                                                                 carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 182,  codigo: 'EDR61021',    siglas: 'EDR',    nombre: 'EDUCACIÓN FÍSICA, DEPORTE Y RECREACIÓN',                                     carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 183,  codigo: 'EMO61064',    siglas: 'EMO',    nombre: 'ESTRUCTURAS DEL MOVIMIENTO I',                                               carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 184,  codigo: 'FIS61064',    siglas: 'FIS',    nombre: 'FISIOLOGÍA',                                                                 carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 185,  codigo: 'INF61021',    siglas: 'INF',    nombre: 'INTRODUCCIÓN A LA FISIOTERAPIA',                                             carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 186,  codigo: 'LYC61021',    siglas: 'LYC',    nombre: 'LECTURA Y COMPRENSIÓN',                                                      carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 187,  codigo: 'PBM61043',    siglas: 'PBM',    nombre: 'PRINCIPIOS DE BIOMECÁNICA',                                                  carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 188,  codigo: 'AMC62064',    siglas: 'AMC',    nombre: 'ANÁLISIS DEL MOVIMIENTO CORPORAL HUMANO',                                    carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 189,  codigo: 'EMO62064',    siglas: 'EMO',    nombre: 'ESTRUCTURAS DEL MOVIMIENTO II',                                              carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 190,  codigo: 'NEA62054',    siglas: 'NEA',    nombre: 'NEUROANATOMÍA',                                                              carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 5, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 191,  codigo: 'NEF62043',    siglas: 'NEF',    nombre: 'NEUROFISIOLOGÍA',                                                            carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 192,  codigo: 'PCR62021',    siglas: 'PCR',    nombre: 'PENSAMIENTO CRÍTICO REFLEXIVO',                                              carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 193,  codigo: 'PSG62021',    siglas: 'PSG',    nombre: 'PSICOLOGÍA GENERAL',                                                         carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 194,  codigo: 'AEF63064',    siglas: 'AEF',    nombre: 'ALTERACIONES EN LA ESTRUCTURA Y LA FUNCIÓN DEL SISTEMA OSTEOMIOARTICULAR',   carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 195,  codigo: 'EFC63043',    siglas: 'EFC',    nombre: 'ESTRUCTURA Y FUNCIÓN CARDIOVASCULAR Y RESPIRATORIA',                         carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 196,  codigo: 'FEJ63032',    siglas: 'FEJ',    nombre: 'FISIOLOGÍA DEL EJERCICIO',                                                   carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 197,  codigo: 'NEU63042',    siglas: 'NEU',    nombre: 'NEURODESARROLLO',                                                            carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 4, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 198,  codigo: 'PDH63021',    siglas: 'PDH',    nombre: 'PSICOLOGÍA DEL DESARROLLO HUMANO',                                           carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 199,  codigo: 'VAT63043',    siglas: 'VAT',    nombre: 'VALORACIÓN TERAPÉUTICA I',                                                   carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 200,  codigo: 'AEC64043',    siglas: 'AEC',    nombre: 'ALTERACIONES EN LA ESTRUCTURA Y FUNCIÓN CARDIOVASCULAR Y RESPIRATORIA',      carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 201,  codigo: 'AEN64043',    siglas: 'AEN',    nombre: 'ALTERACIONES EN LA ESTRUCTURA Y LA FUNCIÓN DEL SISTEMA NERVIOSO',            carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 202,  codigo: 'MEF64064',    siglas: 'MEF',    nombre: 'MEDIOS FÍSICOS',                                                             carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 203,  codigo: 'PEF64032',    siglas: 'PEF',    nombre: 'PRESCRIPCIÓN DEL EJERCICIO FÍSICO',                                          carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 204,  codigo: 'SAP64021',    siglas: 'SAP',    nombre: 'SALUD PÚBLICA Y EPIDEMIOLOGÍA',                                              carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 205,  codigo: 'VAT64043',    siglas: 'VAT',    nombre: 'VALORACIÓN TERAPÉUTICA II',                                                  carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 206,  codigo: 'EIC65032',    siglas: 'EIC',    nombre: 'ESTRATEGIAS DE INTERVENCIÓN COMUNITARIA',                                    carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 207,  codigo: 'EJT65053',    siglas: 'EJT',    nombre: 'EJERCICIOS TERAPÉUTICOS',                                                    carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 208,  codigo: 'INF65043',    siglas: 'INF',    nombre: 'INTERVENCIÓN EN FISIOTERAPIA CARDIOVASCULAR Y RESPIRATORIA',                 carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 209,  codigo: 'NER65064',    siglas: 'NER',    nombre: 'NEUROREHABILITACIÓN',                                                        carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 210,  codigo: 'RAC65032',    siglas: 'RAC',    nombre: 'RAZONAMIENTO CLÍNICO',                                                       carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 211,  codigo: 'TEF65053',    siglas: 'TEF',    nombre: 'TÉCNICAS ESPECÍFICAS EN FISIOTERAPIA',                                       carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 5, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 212,  codigo: 'SERCOM660',   siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 6, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 213,  codigo: 'ING66021',    siglas: 'ING',    nombre: 'INGLÉS INSTRUMENTAL',                                                        carrera: 'TSU FISIOTERAPIA',               carrera_cod: '6', nivel: 6, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 214,  codigo: 'TDI4164',     siglas: 'TDI',    nombre: 'TEORÍA DEL DISEÑO',                                                          carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 215,  codigo: 'DIB4132',     siglas: 'DIB',    nombre: 'DIBUJO BÁSICO',                                                              carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 216,  codigo: 'TEI4143',     siglas: 'TEI',    nombre: 'TÉCNICAS DE ESTUDIOS',                                                       carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 217,  codigo: 'LCO4143',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 218,  codigo: 'PDS4122',     siglas: 'PDS',    nombre: 'PROBLEMÁTICA DEL DESARROLLO SOCIOECONÓMICO',                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 219,  codigo: 'MAT4143',     siglas: 'MAT',    nombre: 'MATEMÁTICAS',                                                                carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 220,  codigo: 'IBA4132',     siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA',                                                         carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 221,  codigo: 'EFD4121',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTE',                                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 1, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 222,  codigo: 'TDI4264',     siglas: 'TDI',    nombre: 'TALLER DE DISEÑO INTEGRAL',                                                  carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 223,  codigo: 'DIA4253',     siglas: 'DIA',    nombre: 'DIBUJO AVANZADO',                                                            carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 224,  codigo: 'HAR4222',     siglas: 'HAR',    nombre: 'HISTORIA DEL ARTE',                                                          carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 225,  codigo: 'ING4233',     siglas: 'ING',    nombre: 'INGLÉS',                                                                     carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 226,  codigo: 'SIM4243',     siglas: 'SIM',    nombre: 'SEMIÓTICA DE LA IMAGEN',                                                     carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 227,  codigo: 'GEO4243',     siglas: 'GEO',    nombre: 'GEOMETRÍA',                                                                  carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 228,  codigo: 'CGR4243',     siglas: 'CGR',    nombre: 'COMPUTACIÓN GRÁFICA I',                                                      carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 229,  codigo: 'TFC4332',     siglas: 'TFC',    nombre: 'TEORÍA Y FUNDAMENTOS DEL COLOR',                                             carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 230,  codigo: 'DGP4333',     siglas: 'DGP',    nombre: 'DISEÑO GRÁFICO PUBLICITARIO',                                                carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 231,  codigo: 'HDI4322',     siglas: 'HDI',    nombre: 'HISTORIA DEL DISEÑO',                                                        carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 232,  codigo: 'DED4343',     siglas: 'DED',    nombre: 'DISEÑO EDITORIAL',                                                           carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 233,  codigo: 'FOT4343',     siglas: 'FOT',    nombre: 'FOTOGRAFÍA',                                                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 234,  codigo: 'TIP4343',     siglas: 'TIP',    nombre: 'TIPOGRAFÍA',                                                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 235,  codigo: 'CGR4353',     siglas: 'CGR',    nombre: 'COMPUTACIÓN GRÁFICA II',                                                     carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 3, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 236,  codigo: 'MIN4432',     siglas: 'MIN',    nombre: 'METODOLOGÍA DE LA INVESTIGACIÓN',                                            carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 237,  codigo: 'PPR4433',     siglas: 'PPR',    nombre: 'PLANIFICACIÓN DE PROYECTOS',                                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 238,  codigo: 'DEA4433',     siglas: 'DEA',    nombre: 'DISEÑO EDITORIAL AVANZADO',                                                  carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 239,  codigo: 'SIM4422',     siglas: 'SIM',    nombre: 'SISTEMAS DE IMPRESIÓN',                                                      carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 240,  codigo: 'MAQ4443',     siglas: 'MAQ',    nombre: 'MAQUETERÍA',                                                                 carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 241,  codigo: 'CGR4443',     siglas: 'CGR',    nombre: 'COMPUTACIÓN GRÁFICA III',                                                    carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 242,  codigo: 'SERCOM440',   siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 243,  codigo: 'EAM4522',     siglas: 'EAM',    nombre: 'ECOLOGÍA Y AMBIENTE',                                                        carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 244,  codigo: 'TFO4543',     siglas: 'TFO',    nombre: 'TEORÍA DE LA FORMA',                                                         carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 245,  codigo: 'TDI4533',     siglas: 'TDI',    nombre: 'TENDENCIAS DEL DISEÑO',                                                      carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 246,  codigo: 'IVC4564',     siglas: 'IVC',    nombre: 'IDENTIDAD VISUAL CORPORATIVA',                                               carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 6, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 247,  codigo: 'DEM4543',     siglas: 'DEM',    nombre: 'DISEÑO DE EMPAQUES',                                                         carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 248,  codigo: 'DID4543',     siglas: 'DID',    nombre: 'DISEÑO DE INTERFACES DIGITALES',                                             carrera: 'TSU DISEÑO GRÁFICO',             carrera_cod: '4', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 249,  codigo: 'IGA8143',     siglas: 'IGA',    nombre: 'INTRODUCCIÓN A LA GASTRONOMÍA',                                              carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 250,  codigo: 'HGU8122',     siglas: 'HGU',    nombre: 'HISTORIA DE LA GASTRONOMÍA UNIVERSAL',                                       carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 251,  codigo: 'IBA8132',     siglas: 'IBA',    nombre: 'INFORMÁTICA BÁSICA',                                                         carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 252,  codigo: 'ING8122',     siglas: 'ING',    nombre: 'INGLÉS I',                                                                   carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 253,  codigo: 'ORI8122',     siglas: 'ORI',    nombre: 'ORIENTACIÓN',                                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 254,  codigo: 'LCO8133',     siglas: 'LCO',    nombre: 'LENGUAJE Y COMUNICACIÓN',                                                    carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 255,  codigo: 'MTG8143',     siglas: 'MAT',    nombre: 'MATEMÁTICAS',                                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 1, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 256,  codigo: 'GAS8253',     siglas: 'GAS',    nombre: 'GASTRONOMÍA I',                                                              carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 257,  codigo: 'EPR8232',     siglas: 'EPR',    nombre: 'ETIQUETA Y PROTOCOLO',                                                       carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 3, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 258,  codigo: 'EFD8221',     siglas: 'EFD',    nombre: 'EDUCACIÓN FÍSICA Y DEPORTES',                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 2, creditos: 1, tipo: 'Obligatoria', activo: true },
            { id: 259,  codigo: 'ING8233',     siglas: 'ING',    nombre: 'INGLÉS II',                                                                  carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 260,  codigo: 'CDE8243',     siglas: 'CDE',    nombre: 'CÁRNICOS Y DERIVADOS',                                                       carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 261,  codigo: 'BNU8233',     siglas: 'BNU',    nombre: 'BASES DE LA NUTRICIÓN',                                                      carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 262,  codigo: 'QAL8243',     siglas: 'QAL',    nombre: 'QUÍMICA DE LOS ALIMENTOS',                                                   carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 263,  codigo: 'EST8243',     siglas: 'EST',    nombre: 'ESTADÍSTICA',                                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 2, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 264,  codigo: 'GAS8353',     siglas: 'GAS',    nombre: 'GASTRONOMÍA II',                                                             carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 265,  codigo: 'PBA8343',     siglas: 'PBA',    nombre: 'PANADERÍA BÁSICA',                                                           carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 266,  codigo: 'FCO8322',     siglas: 'FCO',    nombre: 'FRANCÉS EN LA COCINA',                                                       carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 267,  codigo: 'AOV8333',     siglas: 'AOV',    nombre: 'ALIMENTOS DE ORIGEN VEGETAL',                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 268,  codigo: 'BAL8333',     siglas: 'BAL',    nombre: 'BROMATOLOGÍA DE LOS ALIMENTOS',                                              carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 269,  codigo: 'MIG8343',     siglas: 'MIG',    nombre: 'MERMA DE LA INDUSTRIA GASTRONÓMICA',                                         carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 270,  codigo: 'AEM8322',     siglas: 'AEM',    nombre: 'ADMINISTRACIÓN DE EMPRESAS',                                                 carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 3, horas_semanales: 2, creditos: 2, tipo: 'Obligatoria', activo: true },
            { id: 271,  codigo: 'GAS8453',     siglas: 'GAS',    nombre: 'GASTRONOMÍA III',                                                            carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 272,  codigo: 'PAV8443',     siglas: 'PAV',    nombre: 'PANADERÍA AVANZADA',                                                         carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 273,  codigo: 'PAS8443',     siglas: 'PAS',    nombre: 'PASTELERÍA BÁSICA',                                                          carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 274,  codigo: 'TMC8443',     siglas: 'TMC',    nombre: 'TÉCNICAS DE MIXOLOGÍA Y COCTELERÍA',                                         carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 275,  codigo: 'TAL8433',     siglas: 'TAL',    nombre: 'TECNOLOGÍA DE LOS ALIMENTOS',                                                carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 276,  codigo: 'DIM8443',     siglas: 'DIM',    nombre: 'DISEÑO E INGENIERÍA DEL MENÚ',                                               carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 277,  codigo: 'SERCOM840',   siglas: 'SERCOM', nombre: 'SERVICIO COMUNITARIO',                                                       carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 4, horas_semanales: 3, creditos: 0, tipo: 'Obligatoria', activo: true },
            { id: 278,  codigo: 'GAS8553',     siglas: 'GAS',    nombre: 'GASTRONOMÍA IV',                                                             carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 5, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 279,  codigo: 'PGA8534',     siglas: 'PGA',    nombre: 'PROYECTO GASTRONÓMICO',                                                      carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 3, creditos: 4, tipo: 'Obligatoria', activo: true },
            { id: 280,  codigo: 'MLG8543',     siglas: 'MLG',    nombre: 'MARCO LEGAL EN LA GASTRONOMÍA',                                              carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 281,  codigo: 'PAA8543',     siglas: 'PAA',    nombre: 'PASTELERÍA AVANZADA',                                                        carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 282,  codigo: 'VCA8543',     siglas: 'VCA',    nombre: 'VINICULTURA Y CATA',                                                         carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 283,  codigo: 'HSA8533',     siglas: 'HSA',    nombre: 'HIGIENE Y SEGURIDAD ALIMENTARIA',                                            carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 3, creditos: 3, tipo: 'Obligatoria', activo: true },
            { id: 284,  codigo: 'ERE8543',     siglas: 'ERE',    nombre: 'ESTANDARIZACIÓN DE RECETAS',                                                 carrera: 'TSU GASTRONOMÍA',                carrera_cod: '8', nivel: 5, horas_semanales: 4, creditos: 3, tipo: 'Obligatoria', activo: true }
        ],
        profesores: [
            { id: 1, cedula: '21134176', nombre: 'Goncalvez José',      nivel_academico: 'TSU ADMINISTRACIÓN MENCIÓN INFORMÁTICA', telefono: '0414-000-0001', correo: 'jgoncalvez@iutecp.edu.ve', horas_maximas: 16, turno: 'DIURNO', activo: true },
            { id: 2, cedula: '6863338',  nombre: 'Briceño Vicente',     nivel_academico: 'ESPECIALISTA EN INFORMÁTICA',            telefono: '0414-000-0002', correo: 'vbriceno@iutecp.edu.ve',   horas_maximas: 18, turno: 'DIURNO', activo: true },
            { id: 3, cedula: '12255869', nombre: 'Fuenmayor Yajes',     nivel_academico: 'LICENCIADO EN EDUCACIÓN / MATEMÁTICA',   telefono: '0414-000-0003', correo: 'yfuenmayor@iutecp.edu.ve', horas_maximas: 14, turno: 'DIURNO', activo: true },
            { id: 4, cedula: '23256698', nombre: 'Yanez Pedro',         nivel_academico: 'INGENIERO EN INFORMÁTICA',               telefono: '0414-000-0004', correo: 'pyanez@iutecp.edu.ve',     horas_maximas: 16, turno: 'DIURNO y MIXTO', activo: true },
            { id: 5, cedula: '12256336', nombre: 'Delgado Lourdes',     nivel_academico: 'LICENCIADA EN COMUNICACIÓN',             telefono: '0414-000-0005', correo: 'ldelgado@iutecp.edu.ve',   horas_maximas: 12, turno: 'DIURNO', activo: true },
            { id: 6, cedula: '12345612', nombre: 'Fernandez Rosangela', nivel_academico: 'ESPECIALISTA EN METODOLOGÍA',            telefono: '0414-000-0006', correo: 'rfernandez@iutecp.edu.ve', horas_maximas: 14, turno: 'DIURNO', activo: true },
            { id: 7, cedula: '24996236', nombre: 'Trujillo Hector',     nivel_academico: 'LICENCIADO EN EDUCACIÓN FÍSICA',         telefono: '0414-000-0007', correo: 'htrujillo@iutecp.edu.ve',  horas_maximas: 12, turno: 'DIURNO', activo: true },
            { id: 8,  cedula: '15420311', nombre: 'Mendoza Carolina',    nivel_academico: 'ESPECIALISTA EN CONTADURÍA PÚBLICA',     telefono: '0412-000-0008', correo: 'cmendoza@iutecp.edu.ve',   horas_maximas: 14, turno: 'MIXTO',          activo: true },
            { id: 9,  cedula: '18765432', nombre: 'Rojas Alejandro',     nivel_academico: 'LICENCIADO EN ADMINISTRACIÓN',           telefono: '0424-000-0009', correo: 'arojas@iutecp.edu.ve',     horas_maximas: 16, turno: 'DIURNO y MIXTO', activo: true },
            { id: 10, cedula: '14987654', nombre: 'Salazar Patricia',    nivel_academico: 'LICENCIADA EN ENFERMERÍA',               telefono: '0416-000-0010', correo: 'psalazar@iutecp.edu.ve',   horas_maximas: 12, turno: 'MIXTO',          activo: true }
        ],
        aulas: [
            { id: 1, codigo: 'LAB-01', nombre: 'Laboratorio Informática 1', tipo: 'Laboratorio Informática', capacidad: 20, ubicacion: 'Piso 1',      estado: 'Disponible' },
            { id: 2, codigo: 'LAB-02', nombre: 'Laboratorio Informática 2', tipo: 'Laboratorio Informática', capacidad: 20, ubicacion: 'Piso 1',      estado: 'Disponible' },
            { id: 3, codigo: 'A-01',   nombre: 'Aula 01',                   tipo: 'Aula',                    capacidad: 35, ubicacion: 'Planta Baja', estado: 'Disponible' },
            { id: 4, codigo: 'A-02',   nombre: 'Aula 02',                   tipo: 'Aula',                    capacidad: 40, ubicacion: 'Planta Baja', estado: 'Disponible' },
            { id: 5, codigo: 'A-03',   nombre: 'Aula 03',                   tipo: 'Aula',                    capacidad: 22, ubicacion: 'Piso 1',      estado: 'Disponible' },
            { id: 6, codigo: 'A-04',   nombre: 'Aula 04',                   tipo: 'Aula',                    capacidad: 20, ubicacion: 'Piso 1',      estado: 'Disponible' },
            { id: 7, codigo: 'A-05',   nombre: 'Aula 05',                   tipo: 'Aula',                    capacidad: 30, ubicacion: 'Piso 2',      estado: 'Mantenimiento' },
            { id: 8, codigo: 'TAL-01', nombre: 'Taller de Gastronomía',     tipo: 'Taller / Auditorio',      capacidad: 24, ubicacion: 'Planta Baja', estado: 'Disponible' },
            { id: 9, codigo: 'AUD-01', nombre: 'Auditorio Principal',       tipo: 'Taller / Auditorio',      capacidad: 90, ubicacion: 'Planta Baja', estado: 'Disponible' }
        ]
    };

    function cloneSeed() {
        return JSON.parse(JSON.stringify(SEED_DATA));
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const initial = cloneSeed();
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
                return initial;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.bloques || !parsed.malla || !parsed.profesores || !parsed.aulas) {
                const initial = cloneSeed();
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
                return initial;
            }
            return parsed;
        } catch (e) {
            return cloneSeed();
        }
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            // Ignora errores de cuota en navegadores restringidos
        }
        refreshCounts();
    }

    function refreshCounts() {
        const state = loadState();
        ['bloques', 'malla', 'profesores', 'aulas'].forEach(function (key) {
            const total = (state[key] || []).length;
            const tabEl = document.getElementById('count-' + key);
            const tileEl = document.getElementById('tile-count-' + key);
            if (tabEl) tabEl.textContent = total;
            if (tileEl) tileEl.textContent = total;
        });
    }

    window.DMStore = {
        CATALOGO_BLOQUES: CATALOGO_BLOQUES,
        DIAS_CONFIG: DIAS_CONFIG,
        CARRERAS_CATALOGO: CARRERAS_CATALOGO,

        getAll: function (coleccion) {
            const state = loadState();
            return Array.isArray(state[coleccion]) ? state[coleccion] : [];
        },

        getById: function (coleccion, id) {
            const list = this.getAll(coleccion);
            return list.find(function (item) { return Number(item.id) === Number(id); }) || null;
        },

        existsField: function (coleccion, field, value, excludeId) {
            const target = String(value || '').trim().toUpperCase();
            if (!target) return false;
            return this.getAll(coleccion).some(function (item) {
                if (excludeId && Number(item.id) === Number(excludeId)) return false;
                return String(item[field] || '').trim().toUpperCase() === target;
            });
        },

        upsert: function (coleccion, item) {
            const state = loadState();
            const list = state[coleccion] || [];
            if (item.id) {
                const idx = list.findIndex(function (x) { return Number(x.id) === Number(item.id); });
                if (idx !== -1) {
                    list[idx] = Object.assign({}, list[idx], item, { id: Number(item.id) });
                    state[coleccion] = list;
                    saveState(state);
                    return list[idx];
                }
            }
            const maxId = list.reduce(function (m, x) { return Math.max(m, Number(x.id) || 0); }, 0);
            const created = Object.assign({}, item, { id: maxId + 1 });
            list.push(created);
            state[coleccion] = list;
            saveState(state);
            return created;
        },

        remove: function (coleccion, id) {
            const state = loadState();
            const list = state[coleccion] || [];
            state[coleccion] = list.filter(function (x) { return Number(x.id) !== Number(id); });
            saveState(state);
        },

        resetDemo: function () {
            const fresh = cloneSeed();
            saveState(fresh);
            return fresh;
        },

        refreshCounts: refreshCounts,

        escapeHtml: function (str) {
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },

        openModal: function (modalId) {
            const el = document.getElementById(modalId);
            if (el) el.classList.add('active');
        },

        closeModal: function (modalId) {
            const el = document.getElementById(modalId);
            if (el) el.classList.remove('active');
        },

        showToast: function (mensaje, tipo) {
            const box = document.getElementById('dm-feedback');
            if (!box) return;
            const isErr = tipo === 'error';
            box.style.display = 'block';
            box.style.background = isErr ? '#f8d7da' : '#d4edda';
            box.style.color = isErr ? '#721c24' : '#155724';
            box.style.borderColor = isErr ? '#f5c6cb' : '#c3e6cb';
            box.textContent = mensaje;
            clearTimeout(box._timer);
            box._timer = setTimeout(function () {
                box.style.display = 'none';
            }, 4000);
        }
    };

    document.addEventListener('DOMContentLoaded', refreshCounts);
})();
