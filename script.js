/* ── Services Accordion ── */
function toggleServiceAccordion(el) {
    const items = document.querySelectorAll('.srv-accordion-item');
    const isActive = el.classList.contains('active');
    items.forEach(item => item.classList.remove('active'));
    if (!isActive) el.classList.add('active');
}

/* ── FAQ Accordion ── */
function toggleFaqAccordion(el) {
    const items = document.querySelectorAll('.faq-acc-item');
    const isActive = el.classList.contains('active');
    items.forEach(item => item.classList.remove('active'));
    if (!isActive) el.classList.add('active');
}

// Default Furniture Configuration (will be synced with localStorage)
const DEFAULT_FURNITURE_CONFIG = {
    "sections": [
        {
            "id": "dormitorio",
            "name": "Dormitorio",
            "icon": "bed",
            "items": [
                { "id": "cama_individual_y_colchon", "name": "Cama Individual y Colchón", "volumen_m3": 1.2, "apilable": false },
                { "id": "cama_doble_y_colchon", "name": "Cama Doble y Colchón", "volumen_m3": 1.8, "apilable": false },
                { "id": "cama_king_size_y_colchon", "name": "Cama King Size y Colchón", "volumen_m3": 2.2, "apilable": false },
                { "id": "cama_nido___litera", "name": "Cama Nido / Litera", "volumen_m3": 2.5, "apilable": false },
                { "id": "colchon_individual", "name": "Colchón Individual", "volumen_m3": 0.4, "apilable": true },
                { "id": "colchon_doble", "name": "Colchón Doble", "volumen_m3": 0.8, "apilable": true },
                { "id": "canape_con_almacenaje", "name": "Canapé / Base con almacenaje", "volumen_m3": 1.5, "apilable": false },
                { "id": "somier___base_tapizada", "name": "Somier / Base Tapizada", "volumen_m3": 0.3, "apilable": true },
                { "id": "cuna", "name": "Cuna", "volumen_m3": 0.6, "apilable": false },
                { "id": "armario_individual", "name": "Armario Individual", "volumen_m3": 1.0, "apilable": false },
                { "id": "armario_doble", "name": "Armario Doble", "volumen_m3": 2.0, "apilable": false },
                { "id": "armario_grande", "name": "Armario Grande", "volumen_m3": 3.0, "apilable": false },
                { "id": "comoda___sinfonier", "name": "Cómoda / Sinfonier", "volumen_m3": 0.6, "apilable": true },
                { "id": "cajonera_de_armario", "name": "Cajonera de Armario", "volumen_m3": 0.3, "apilable": true },
                { "id": "mesilla_de_noche", "name": "Mesilla de Noche", "volumen_m3": 0.15, "apilable": true },
                { "id": "tocador", "name": "Tocador", "volumen_m3": 0.8, "apilable": false },
                { "id": "zapatero", "name": "Zapatero", "volumen_m3": 0.4, "apilable": true },
                { "id": "cabecero_suelto", "name": "Cabecero Suelto", "volumen_m3": 0.3, "apilable": true },
                { "id": "banco___pie_de_cama", "name": "Banco / Pie de Cama", "volumen_m3": 0.3, "apilable": true },
                { "id": "baul___arca", "name": "Baúl / Arca", "volumen_m3": 0.5, "apilable": true },
                { "id": "espejo_vestidor_o_pared", "name": "Espejo (Vestidor o Pared)", "volumen_m3": 0.3, "apilable": false },
                { "id": "galan_de_noche___perchero", "name": "Galán de Noche / Perchero", "volumen_m3": 0.15, "apilable": false },
                { "id": "perchero_burro", "name": "Perchero Burro", "volumen_m3": 0.4, "apilable": true },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "volumen_m3": 0.1, "apilable": true },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "volumen_m3": 0.15, "apilable": false },
                { "id": "lampara_de_mesita", "name": "Lámpara de mesita", "volumen_m3": 0.05, "apilable": true },
                { "id": "lampara_de_techo", "name": "Lámpara de techo", "volumen_m3": 0.1, "apilable": true },
                { "id": "cortinas___estores", "name": "Cortinas / Estores", "volumen_m3": 0.05, "apilable": true },
                { "id": "cuadro___decoracion_pared", "name": "Cuadro / Decoración de Pared", "volumen_m3": 0.05, "apilable": true },
                { "id": "alfombra", "name": "Alfombra", "volumen_m3": 0.15, "apilable": true },
                { "id": "cesto_de_ropa_sucia", "name": "Cesto de Ropa Sucia", "volumen_m3": 0.15, "apilable": true }
            ]
        },
        {
            "id": "salon_comedor",
            "name": "Salón",
            "icon": "couch",
            "items": [
                { "id": "sofa_de_2_plazas", "name": "Sofá de 2 plazas", "volumen_m3": 1.5, "apilable": false },
                { "id": "sofa_de_3_plazas", "name": "Sofá de 3 plazas", "volumen_m3": 2.0, "apilable": false },
                { "id": "sofa_con_chaise_longue", "name": "Sofá con Chaise Longue", "volumen_m3": 3.0, "apilable": false },
                { "id": "sofa_cama", "name": "Sofá Cama", "volumen_m3": 2.2, "apilable": false },
                { "id": "sillon___butaca", "name": "Sillón / Butaca", "volumen_m3": 0.8, "apilable": false },
                { "id": "puff___reposapies", "name": "Puff / Reposapiés", "volumen_m3": 0.2, "apilable": true },
                { "id": "puf_gigante", "name": "Puf Gigante", "volumen_m3": 0.6, "apilable": false },
                { "id": "mesa_de_centro", "name": "Mesa de Centro", "volumen_m3": 0.4, "apilable": true },
                { "id": "mesa_auxiliar", "name": "Mesa Auxiliar", "volumen_m3": 0.2, "apilable": true },
                { "id": "mesa_de_television___mueble", "name": "Mesa de Televisión / Mueble", "volumen_m3": 0.8, "apilable": true },
                { "id": "mesa_de_comedor_pequeña", "name": "Mesa de Comedor Pequeña", "volumen_m3": 1.0, "apilable": true },
                { "id": "mesa_de_comedor_grande", "name": "Mesa de Comedor Grande", "volumen_m3": 1.5, "apilable": true },
                { "id": "silla_de_comedor", "name": "Silla de Comedor", "volumen_m3": 0.25, "apilable": true },
                { "id": "vitrina___aparador", "name": "Vitrina / Aparador", "volumen_m3": 1.5, "apilable": false },
                { "id": "estanteria", "name": "Estantería", "volumen_m3": 0.8, "apilable": false },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "volumen_m3": 0.1, "apilable": true },
                { "id": "televisor_grande", "name": "Televisor Grande", "volumen_m3": 0.3, "apilable": false },
                { "id": "barra_de_sonido___home_cinema", "name": "Barra de Sonido / Home Cinema", "volumen_m3": 0.15, "apilable": true },
                { "id": "piano_de_pared", "name": "Piano de Pared", "volumen_m3": 1.5, "apilable": false },
                { "id": "piano_de_cola", "name": "Piano de Cola", "volumen_m3": 3.5, "apilable": false },
                { "id": "reloj_de_pie", "name": "Reloj de Pie", "volumen_m3": 0.8, "apilable": false },
                { "id": "estufa", "name": "Estufa", "volumen_m3": 0.4, "apilable": false },
                { "id": "ventilador_de_techo_o_pie", "name": "Ventilador de Techo o Pie", "volumen_m3": 0.2, "apilable": false },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "volumen_m3": 0.15, "apilable": false },
                { "id": "alfombra", "name": "Alfombra", "volumen_m3": 0.15, "apilable": true },
                { "id": "obra_de_arte___cuadro_grande", "name": "Obra de arte / Cuadro Grande", "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "bano",
            "name": "Baño",
            "icon": "bath",
            "items": [
                { "id": "mueble_de_baño", "name": "Mueble de baño", "volumen_m3": 0.4, "apilable": true },
                { "id": "espejo_grande", "name": "Espejo Grande", "volumen_m3": 0.1, "apilable": false },
                { "id": "espejo_pequeño", "name": "Espejo Pequeño", "volumen_m3": 0.05, "apilable": true },
                { "id": "mampara_de_ducha", "name": "Mampara de Ducha", "volumen_m3": 0.3, "apilable": false },
                { "id": "columna_de_hidromasaje", "name": "Columna de Hidromasaje", "volumen_m3": 0.2, "apilable": false },
                { "id": "cesto_de_ropa_sucia", "name": "Cesto de Ropa Sucia", "volumen_m3": 0.15, "apilable": true },
                { "id": "cubo_de_basura", "name": "Cubo de Basura", "volumen_m3": 0.1, "apilable": true },
                { "id": "estanteria_auxiliar_pequeña", "name": "Estantería auxiliar pequeña", "volumen_m3": 0.2, "apilable": true }
            ]
        },
        {
            "id": "electrodomesticos",
            "name": "Cocina",
            "icon": "fridge",
            "items": [
                { "id": "mesa_de_cocina", "name": "Mesa de Cocina", "volumen_m3": 0.6, "apilable": true },
                { "id": "mesa_de_comedor_pequeña", "name": "Mesa de Comedor Pequeña", "volumen_m3": 1.0, "apilable": true },
                { "id": "silla_de_cocina___comedor", "name": "Silla de Cocina / Comedor", "volumen_m3": 0.25, "apilable": true },
                { "id": "carrito_verdulero___auxiliar", "name": "Carrito Verdulero / Auxiliar", "volumen_m3": 0.3, "apilable": false },
                { "id": "frigorifico_combi", "name": "Frigorífico Combi", "volumen_m3": 1.0, "apilable": false },
                { "id": "frigorifico_americano", "name": "Frigorífico Americano", "volumen_m3": 2.0, "apilable": false },
                { "id": "congelador_tipo_arcon", "name": "Congelador tipo Arcón", "volumen_m3": 1.2, "apilable": false },
                { "id": "lavadora", "name": "Lavadora", "volumen_m3": 0.4, "apilable": false },
                { "id": "lavavajillas", "name": "Lavavajillas", "volumen_m3": 0.4, "apilable": false },
                { "id": "secadora", "name": "Secadora", "volumen_m3": 0.4, "apilable": false },
                { "id": "horno", "name": "Horno", "volumen_m3": 0.3, "apilable": false },
                { "id": "microondas", "name": "Microondas", "volumen_m3": 0.1, "apilable": true },
                { "id": "vinoteca", "name": "Vinoteca", "volumen_m3": 0.4, "apilable": false },
                { "id": "cafetera_espresso", "name": "Cafetera Espresso", "volumen_m3": 0.1, "apilable": true },
                { "id": "arrocera___pequeño_electrodomestico", "name": "Arrocera / Pequeño electrodoméstico", "volumen_m3": 0.05, "apilable": true },
                { "id": "cubo_de_basura", "name": "Cubo de Basura", "volumen_m3": 0.1, "apilable": true },
                { "id": "tabla_de_planchar", "name": "Tabla de Planchar", "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "despacho",
            "name": "Despacho",
            "icon": "briefcase",
            "items": [
                { "id": "escritorio_de_oficina___estudio", "name": "Escritorio de Oficina / Estudio", "volumen_m3": 0.7, "apilable": false },
                { "id": "mesa_de_dibujo", "name": "Mesa de Dibujo", "volumen_m3": 0.8, "apilable": false },
                { "id": "silla_de_oficina", "name": "Silla de Oficina", "volumen_m3": 0.3, "apilable": false },
                { "id": "estanteria", "name": "Estantería", "volumen_m3": 0.8, "apilable": false },
                { "id": "ordenador", "name": "Ordenador", "volumen_m3": 0.15, "apilable": true },
                { "id": "monitor", "name": "Monitor", "volumen_m3": 0.05, "apilable": true },
                { "id": "impresora_multifuncion", "name": "Impresora Multifunción", "volumen_m3": 0.2, "apilable": true },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "volumen_m3": 0.1, "apilable": true },
                { "id": "archivador_metalico", "name": "Archivador Metálico", "volumen_m3": 0.6, "apilable": false },
                { "id": "pizarra", "name": "Pizarra", "volumen_m3": 0.2, "apilable": true },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "volumen_m3": 0.15, "apilable": false },
                { "id": "cubo_de_basura___papelera", "name": "Cubo de Basura / Papelera", "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "terraza_jardin",
            "name": "Terraza",
            "icon": "sun",
            "items": [
                { "id": "mesa_de_jardin", "name": "Mesa de Jardín", "volumen_m3": 0.8, "apilable": true },
                { "id": "silla_de_jardin", "name": "Silla de Jardín", "volumen_m3": 0.2, "apilable": true },
                { "id": "conjunto_sofas_exterior", "name": "Conjunto Sofás Exterior", "volumen_m3": 3.0, "apilable": false },
                { "id": "tumbona", "name": "Tumbona", "volumen_m3": 0.4, "apilable": true },
                { "id": "sombrilla_con_base", "name": "Sombrilla con Base", "volumen_m3": 0.3, "apilable": false },
                { "id": "barbacoa", "name": "Barbacoa", "volumen_m3": 0.6, "apilable": false },
                { "id": "armario_de_exterior", "name": "Armario de Exterior", "volumen_m3": 1.0, "apilable": false },
                { "id": "maceta_grande___jardinera", "name": "Maceta Grande / Jardinera", "volumen_m3": 0.3, "apilable": false },
                { "id": "cortacesped", "name": "Cortacésped", "volumen_m3": 0.5, "apilable": false },
                { "id": "bicicleta", "name": "Bicicleta", "volumen_m3": 0.4, "apilable": false }
            ]
        },
        {
            "id": "varios",
            "name": "Cajas y varios",
            "icon": "box",
            "items": [
                { "id": "caja_grande", "name": "Caja Grande", "volumen_m3": 0.15, "apilable": true },
                { "id": "caja_mediana", "name": "Caja Mediana", "volumen_m3": 0.1, "apilable": true },
                { "id": "caja_pequeña", "name": "Caja Pequeña", "volumen_m3": 0.05, "apilable": true },
                { "id": "maleta_grande", "name": "Maleta Grande", "volumen_m3": 0.1, "apilable": true },
                { "id": "maleta_mediana", "name": "Maleta Mediana", "volumen_m3": 0.06, "apilable": true },
                { "id": "maleta_pequena", "name": "Maleta Pequeña / Cabina", "volumen_m3": 0.04, "apilable": true },
                { "id": "bolsa_de_viaje___deporte", "name": "Bolsa de Viaje / Deporte", "volumen_m3": 0.05, "apilable": true },
                { "id": "trona_de_bebe", "name": "Trona de Bebé", "volumen_m3": 0.3, "apilable": false },
                { "id": "cambiador", "name": "Cambiador", "volumen_m3": 0.5, "apilable": false },
                { "id": "cochecito___carrito_de_bebe", "name": "Cochecito / Carrito de Bebé", "volumen_m3": 0.3, "apilable": true },
                { "id": "parque_infantil___cuna_parque", "name": "Parque Infantil / Cuna parque", "volumen_m3": 0.2, "apilable": true },
                { "id": "caja_de_juguetes_grande", "name": "Caja de Juguetes Grande", "volumen_m3": 0.25, "apilable": true },
                { "id": "cinta_de_correr", "name": "Cinta de Correr", "volumen_m3": 1.5, "apilable": false },
                { "id": "bicicleta_estatica___eliptica", "name": "Bicicleta Estática / Elíptica", "volumen_m3": 1.0, "apilable": false },
                { "id": "banco_de_pesas", "name": "Banco de Pesas", "volumen_m3": 0.5, "apilable": true },
                { "id": "saco_de_boxeo", "name": "Saco de Boxeo", "volumen_m3": 0.3, "apilable": false },
                { "id": "mesa_de_ping_pong", "name": "Mesa de Ping-Pong", "volumen_m3": 1.2, "apilable": true },
                { "id": "futbolin", "name": "Futbolín", "volumen_m3": 1.5, "apilable": false },
                { "id": "guitarra", "name": "Guitarra", "volumen_m3": 0.1, "apilable": true },
                { "id": "escalera_de_mano", "name": "Escalera de Mano", "volumen_m3": 0.3, "apilable": true },
                { "id": "caseta_de_perro", "name": "Caseta de Perro", "volumen_m3": 0.8, "apilable": false },
                { "id": "tabla_de_surf___paddle_surf", "name": "Tabla de Surf / Paddle Surf", "volumen_m3": 0.3, "apilable": true },
                { "id": "esquis___snowboard", "name": "Esquís / Snowboard", "volumen_m3": 0.1, "apilable": true },
                { "id": "juego_de_4_neumaticos", "name": "Juego de 4 Neumáticos", "volumen_m3": 0.8, "apilable": true },
                { "id": "caja_de_herramientas_grande", "name": "Caja de Herramientas Grande", "volumen_m3": 0.15, "apilable": false },
                { "id": "carretilla", "name": "Carretilla", "volumen_m3": 0.4, "apilable": false }
            ]
        }
    ]
};

// Predefined dimension options for items with has_dimensions: true
const DIMENSION_OPTIONS = {
    // ── Dormitorio ──
    'cama': [
        { label: '90 cm', multiplier: 0.8 },
        { label: 'Cama Nido', multiplier: 0.9 },
        { label: 'Litera', multiplier: 1.3 },
        { label: '135 cm', multiplier: 1.0 },
        { label: '150 cm', multiplier: 1.1 },
        { label: '180 cm', multiplier: 1.3 }
    ],
    'armario': [
        { label: 'Individual (hasta 1m)', multiplier: 0.8 },
        { label: 'Doble (más de 1m)', multiplier: 1.0 },
        { label: 'Triple', multiplier: 1.4 },
        { label: 'Esquinero', multiplier: 1.6 },
        { label: 'Hecho a medida / L gigante', multiplier: 2.0 }
    ],
    // ── Salón y Comedor ──
    'sofa': [
        { label: 'Sillón (1 plaza)', multiplier: 0.6 },
        { label: '2 plazas estándar', multiplier: 1.0 },
        { label: '3 plazas', multiplier: 1.3 },
        { label: 'Chaise Longue', multiplier: 1.5 },
        { label: '4 plazas', multiplier: 1.6 }
    ],
    'mesa_comedor': [
        { label: '4 comensales', multiplier: 0.8 },
        { label: '6 comensales', multiplier: 1.0 },
        { label: '8 comensales', multiplier: 1.3 }
    ],
    'mueble_comedor': [
        { label: 'Estándar', multiplier: 1.0 },
        { label: 'Gigante (más de 3 metros)', multiplier: 1.8 }
    ],
    'estanteria': [
        { label: 'Fina o pequeña', multiplier: 0.7 },
        { label: 'Grande (tipo Kallax 2×1.50m)', multiplier: 1.0 },
        { label: 'Atornillada a la pared', multiplier: 1.3 }
    ],
    'complementos_salon': [
        { label: 'Mesa de centro', multiplier: 1.0 },
        { label: 'Alfombra grande', multiplier: 0.8 },
        { label: 'Cuadro grande / Espejo delicado', multiplier: 1.2 }
    ],
    // ── Recibidor y Pasillo ──
    'espejo': [
        { label: 'Pequeño', multiplier: 0.6 },
        { label: 'Mediano', multiplier: 1.0 },
        { label: 'De pie (cuerpo entero)', multiplier: 1.3 }
    ],
    'mueble_entrada': [
        { label: 'Estándar', multiplier: 1.0 },
        { label: 'Antiguo/Clásico con espejo grande (1.50m–2m)', multiplier: 1.5 }
    ],
    // ── Electrodomésticos y Cocina ──
    'frigorifico': [
        { label: 'Estándar', multiplier: 1.0 },
        { label: 'Americano (Doble puerta)', multiplier: 1.4 }
    ],
    'lavado': [
        { label: 'Lavadora', multiplier: 1.0 },
        { label: 'Secadora', multiplier: 1.0 },
        { label: 'Lavavajillas', multiplier: 0.9 }
    ],
    'otros_cocina': [
        { label: 'Microondas', multiplier: 1.0 },
        { label: 'Horno portátil', multiplier: 1.2 }
    ],
    // ── Despacho y Entretenimiento ──
    'escritorio': [
        { label: 'Estándar', multiplier: 1.0 },
        { label: 'Grande / Esquinero', multiplier: 1.4 }
    ],
    'silla_oficina': [
        { label: 'Silla de oficina / Estudio', multiplier: 1.0 }
    ],
    'television': [
        { label: 'Pequeña/Mediana', multiplier: 1.0 },
        { label: 'Grande (Más de 50 pulgadas)', multiplier: 1.5 }
    ],
    // ── Terraza y Jardín ──
    'conjunto_jardin': [
        { label: 'Completo', multiplier: 1.0 }
    ],
    'mesa_jardin': [
        { label: 'Suelta', multiplier: 1.0 }
    ],
    'sillas_exterior': [
        { label: 'De jardín', multiplier: 1.0 },
        { label: 'De playa', multiplier: 0.6 },
        { label: 'Plegables', multiplier: 0.5 }
    ],
    'maceta': [
        { label: 'Pequeña', multiplier: 0.5 },
        { label: 'Mediana', multiplier: 1.0 },
        { label: 'Gigante', multiplier: 3.0 }
    ],
    // ── Varios, Cajas, Deporte e Infantil ──
    'bolsas': [
        { label: 'De vacío', multiplier: 0.8 },
        { label: 'De plástico', multiplier: 1.0 },
        { label: 'De rafia', multiplier: 1.2 }
    ],
    'equipaje': [
        { label: 'Maletas', multiplier: 1.0 },
        { label: 'Mochilas', multiplier: 0.6 }
    ],
    'cajas': [
        { label: 'De plástico', multiplier: 1.0 },
        { label: 'Caja de cartón premium mudanza', multiplier: 1.8 }
    ],
    'infantil': [
        { label: 'Cuna', multiplier: 1.0 },
        { label: 'Cambiador', multiplier: 0.8 }
    ],
    'deporte_vehiculos': [
        { label: 'Bicicleta', multiplier: 1.0 },
        { label: 'Patinete eléctrico', multiplier: 0.7 },
        { label: 'Máquina de gimnasio', multiplier: 2.5 }
    ],
    'iluminacion': [
        { label: 'Lámpara de pie', multiplier: 1.0 }
    ],
    'especiales': [
        { label: 'Piano', multiplier: 3.0 },
        { label: 'Caja fuerte', multiplier: 2.0 }
    ]
};

function hasDimensions(itemId) {
    return Object.prototype.hasOwnProperty.call(DIMENSION_OPTIONS, itemId);
}

// Versión del catálogo → al cambiarla, se fuerza la recarga de los datos por defecto
const CATALOG_VERSION = '2.3.0';

let furnitureConfig = JSON.parse(JSON.stringify(DEFAULT_FURNITURE_CONFIG));
let ITEM_RATES = {};
let BASE_FEE = 150;

function loadAdminData() {
    // Si la versión del catálogo cambió, limpiamos los datos cacheados
    const savedVersion = localStorage.getItem('pompa_catalog_version');
    if (savedVersion !== CATALOG_VERSION) {
        localStorage.removeItem('pompa_furniture_config');
        localStorage.removeItem('pompa_muebles');
        localStorage.removeItem('pompa_variantes');
        localStorage.setItem('pompa_catalog_version', CATALOG_VERSION);
    }

    const savedPrices = localStorage.getItem('pompa_prices');
    if (savedPrices) {
        const p = JSON.parse(savedPrices);
        if (p.base_fee) BASE_FEE = p.base_fee;
    }

    const savedConfig = localStorage.getItem('pompa_furniture_config');
    if (savedConfig) {
        furnitureConfig = JSON.parse(savedConfig);
    } else {
        syncOldPricesToConfig();
    }

    updateItemRates();
}

function syncOldPricesToConfig() {
    const savedPrices = localStorage.getItem('pompa_prices');
    if (!savedPrices) return;
    const p = JSON.parse(savedPrices);

    furnitureConfig.sections.forEach(sec => {
        sec.items.forEach(item => {
            const priceKey = `price_${item.id}`;
            if (p[priceKey]) item.price = p[priceKey];
        });
    });
}

function updateItemRates() {
    ITEM_RATES = {};
    furnitureConfig.sections.forEach(sec => {
        sec.items.forEach(item => {
            ITEM_RATES[item.id] = item.price;
        });
    });
}

loadAdminData();

const SECTION_ICONS = {
    bed: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"></path><path d="M2 8h18a2 2 0 0 1 2 2v10"></path><path d="M2 17h20"></path><path d="M6 8v9"></path></svg>`,
    couch: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"></path><rect width="16" height="8" x="4" y="9" rx="2"></rect><path d="M2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9"></path></svg>`,
    sofa: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"></path><rect width="16" height="8" x="4" y="9" rx="2"></rect><path d="M2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9"></path></svg>`,
    utensils: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
    fridge: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="20" x="6" y="2" rx="2"></rect><path d="M6 10h12"></path><path d="M9 14v2"></path><path d="M9 6v2"></path></svg>`,
    box: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    boxes: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    lamp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"></path><path d="M12 18v4"></path><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M6.34 17.66l-1.41 1.41"></path><path d="M19.07 4.93l-1.41 1.41"></path></svg>`,
    tv: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="15" x="2" y="3" rx="2"></rect><path d="M12 18v4"></path><path d="M8 21h8"></path></svg>`,
    table: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12V4h16v8M4 12h16M4 12l-2 8M20 12l2 8"></path></svg>`,
    bath: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11V5h18v6c0 3.3-2.7 6-6 6H9c-3.3 0-6-2.7-6-6zM3 11h18M5 11v6M19 11v6"></path></svg>`,
    briefcase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
};

const UI_ICONS = {
    mapPin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    package: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
};

function isWizardMobileView() {
    return window.innerWidth <= 768;
}

function formatRouteAddress(address, fallback = 'Pendiente', maxLength = 24) {
    if (!address || address === 'Pendiente') return fallback;
    const shortAddress = address.split(',')[0].trim();
    if (shortAddress.length <= maxLength) return shortAddress;
    return `${shortAddress.slice(0, Math.max(0, maxLength - 3)).trim()}...`;
}

function getPropertyTypeLabel(type) {
    if (!type) return 'Pendiente';
    const normalized = String(type).toLowerCase();
    
    // Si contiene habitación, devolver tal cual pero más legible
    if (normalized.includes('hab')) return type;
    
    // Casos especiales
    if (normalized.includes('compartido')) return 'Piso Comp.';
    if (normalized.includes('guardamuebles')) return 'Guardamuebles';
    if (normalized.includes('estudio')) return 'Estudio';
    if (normalized.includes('piso') || normalized.includes('apartamento')) return 'Piso';
    if (normalized.includes('casa') || normalized.includes('chalet')) return 'Casa';
    if (normalized.includes('oficina') || normalized.includes('local')) return 'Oficina';
    
    return type;
}

function getFloorLabel(floorVal) {
    return Number(floorVal) === 0 ? 'Bajo' : `${floorVal}ª`;
}

function getAccessSummaryText(type, floorVal, hasElevator) {
    const typeLabel = getPropertyTypeLabel(type);
    const floorLabel = getFloorLabel(floorVal);
    
    // Si es una casa, no solemos mostrar planta calle/ascensor si es redundante
    if (type.toLowerCase().includes('casa')) {
        return `${typeLabel} · Planta calle`;
    }
    
    const parts = [typeLabel, floorLabel];
    parts.push(Number(floorVal) === 0 ? 'Acceso directo' : (hasElevator ? 'Con ascensor' : 'Sin ascensor'));
    return parts.join(' · ');
}

function getRouteStageConfig(stage = state.routeStepStage) {
    const isDest = stage === 'dest';

    return {
        stage: isDest ? 'dest' : 'origin',
        title: isDest ? 'Entrega' : 'Recogida',
        pointLabel: isDest ? 'Punto de entrega' : 'Punto de recogida',
        address: isDest ? state.dest : state.origin,
        propType: isDest ? state.accesses.destPropType : state.accesses.originPropType,
        floor: isDest ? state.accesses.destFloor : state.accesses.originFloor,
        elevator: isDest ? state.accesses.destElevator : state.accesses.originElevator,
        stepIndex: isDest ? 2 : 1,
        intro: isDest
            ? 'Confirma el acceso final para cerrar la maniobra de entrega.'
            : 'Define primero la maniobra real en la recogida.',
        floorQuestion: isDest ? 'Planta de entrega' : 'Planta de recogida',
        propertySetter: isDest ? 'destPropType' : 'originPropType',
        floorSetter: isDest ? 'destFloor' : 'originFloor',
        elevatorSetter: isDest ? 'dest' : 'origin'
    };
}

let mobileRouteSheetHideTimer = null;

function setResponsiveButtonLabel(button, desktopLabel, mobileLabel) {
    if (!button) return;
    button.innerHTML = `
        <span class="btn-label-desktop">${desktopLabel}</span>
        <span class="btn-label-mobile">${mobileLabel}</span>
    `;
    button.setAttribute('aria-label', desktopLabel);
}

function initSwipeToClose(sheet) {
    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    let isClosing = false;
    
    const handle = sheet.querySelector('.mobile-route-sheet-handle');
    const threshold = 100; // Distancia mínima para cerrar
    const opacityThreshold = 50; // Distancia para empezar a desvanecer
    
    function startDrag(e) {
        if (isClosing) return;
        
        isDragging = true;
        startY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        sheet.classList.add('dragging');
        sheet.style.transition = 'none';
    }
    
    function drag(e) {
        if (!isDragging || isClosing) return;
        
        e.preventDefault();
        currentY = e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
        const deltaY = currentY - startY;
        
        if (deltaY > 0) { // Solo permitir arrastrar hacia abajo
            const percentage = Math.min(deltaY / window.innerHeight, 0.5);
            const transform = `translateY(${deltaY}px)`;
            const opacity = Math.max(1 - (deltaY / 200), 0.3);
            
            sheet.style.transform = transform;
            sheet.style.opacity = opacity;
            
            // Cambiar cursor del handle
            if (handle) {
                handle.style.cursor = deltaY > 10 ? 'grabbing' : 'grab';
            }
        }
    }
    
    function endDrag() {
        if (!isDragging || isClosing) return;
        
        isDragging = false;
        const deltaY = currentY - startY;
        
        sheet.classList.remove('dragging');
        sheet.style.transition = '';
        
        if (deltaY > threshold) {
            // Cerrar el panel
            isClosing = true;
            closeMobileRouteSheet(true);
        } else {
            // Volver a la posición original
            sheet.style.transform = '';
            sheet.style.opacity = '';
        }
        
        if (handle) {
            handle.style.cursor = '';
        }
        
        currentY = 0;
        startY = 0;
    }

    // Expose state for reset
    sheet._swipeState = {
        get isClosing() { return isClosing; },
        set isClosing(v) { isClosing = v; }
    };
    
    // Eventos para mouse
    handle.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    
    // Eventos para touch
    handle.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', endDrag);
    
    // Prevenir scroll mientras se arrastra
    handle.addEventListener('touchmove', (e) => {
        if (isDragging) {
            e.preventDefault();
        }
    }, { passive: false });
}

function ensureMobileRouteSheetScaffold() {
    const container = document.querySelector('.wizard-container');
    if (!container) return {};

    let backdrop = document.getElementById('mobile-route-sheet-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'mobile-route-sheet-backdrop';
        backdrop.className = 'mobile-route-sheet-backdrop hidden';
        backdrop.addEventListener('click', () => closeMobileRouteSheet());
        container.appendChild(backdrop);
    }

    let sheet = document.getElementById('mobile-route-sheet');
    if (!sheet) {
        sheet = document.createElement('div');
        sheet.id = 'mobile-route-sheet';
        sheet.className = 'mobile-route-sheet hidden';
        sheet.setAttribute('aria-hidden', 'true');
        sheet.setAttribute('role', 'dialog');
        sheet.setAttribute('aria-modal', 'true');
        sheet.setAttribute('aria-labelledby', 'mobile-route-sheet-title');
        sheet.innerHTML = `
            <div class="mobile-route-sheet-handle" aria-hidden="true"></div>
            <div class="mobile-route-sheet-body" id="mobile-route-sheet-body"></div>
        `;
        sheet.querySelector('.mobile-route-sheet-close')?.addEventListener('click', () => closeMobileRouteSheet());
        container.appendChild(sheet);
        
        // Agregar funcionalidad de swipe para cerrar
        initSwipeToClose(sheet);
    }

    return {
        backdrop,
        sheet,
        body: sheet.querySelector('#mobile-route-sheet-body')
    };
}

function ensureRouteStepFooterScaffold() {
    const footer = document.getElementById('wizard-footer');
    if (!footer) return {};

    const nextBtn = document.getElementById('btn-footer-next');
    let sheetBtn = document.getElementById('btn-route-sheet');
    if (!sheetBtn) {
        sheetBtn = document.createElement('button');
        sheetBtn.type = 'button';
        sheetBtn.id = 'btn-route-sheet';
        sheetBtn.className = 'btn route-sheet-toggle';
        sheetBtn.setAttribute('aria-label', 'Abrir Mi ruta');
        sheetBtn.setAttribute('aria-expanded', 'false');
        sheetBtn.innerHTML = `
            <span class="route-sheet-toggle-icon truck-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="1" y="3" width="15" height="13"/>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
            </span>
            <span class="route-sheet-toggle-icon close-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </span>
            <span class="route-sheet-badge" id="route-sheet-count"></span>
        `;
        sheetBtn.addEventListener('click', () => toggleMobileRouteSheet());
        if (nextBtn) {
            footer.insertBefore(sheetBtn, nextBtn);
        } else {
            footer.appendChild(sheetBtn);
        }
    }

    const backBtn = document.getElementById('btn-footer-back');
    return { footer, backBtn, nextBtn, sheetBtn };
}

function getRouteSummaryMarkup(prefix, options = {}) {
    const routeStats = getRouteStatsText();
    const description = options.description ? `<p>${options.description}</p>` : '';

    return `
        <div class="route-summary-card ${options.className || ''}">
            <div class="route-summary-card-head">
                <div class="route-summary-card-copy">
                    <span class="route-step-eyebrow">${options.eyebrow || 'Tu ruta'}</span>
                    <h3>${options.title || 'Resumen del trayecto'}</h3>
                    ${description}
                </div>
            </div>

            <div class="route-summary-card-stops">
                <div class="route-step-stop">
                    <span class="route-step-stop-mark">A</span>
                    <div class="route-step-stop-copy">
                        <span class="route-step-stop-label">Recogida</span>
                        <strong id="${prefix}-origin-lbl">${formatRouteAddress(state.origin, 'Pendiente', 40)}</strong>
                        <span id="${prefix}-origin-meta">${getAccessSummaryText(state.accesses.originPropType, state.accesses.originFloor, state.accesses.originElevator)}</span>
                    </div>
                </div>

                <div class="route-step-divider" aria-hidden="true">
                    <span></span>
                </div>

                <div class="route-step-stop">
                    <span class="route-step-stop-mark route-step-stop-mark--dest">B</span>
                    <div class="route-step-stop-copy">
                        <span class="route-step-stop-label">Entrega</span>
                        <strong id="${prefix}-dest-lbl">${formatRouteAddress(state.dest, 'Pendiente', 40)}</strong>
                        <span id="${prefix}-dest-meta">${getAccessSummaryText(state.accesses.destPropType, state.accesses.destFloor, state.accesses.destElevator)}</span>
                    </div>
                </div>
            </div>

            <div class="route-step-stats">
                <span class="route-step-stat" id="${prefix}-distance">${routeStats.distance}</span>
                <span class="route-step-stat route-step-stat--soft" id="${prefix}-time">${routeStats.time}</span>
            </div>
        </div>
    `;
}

function getInventorySectionMarkup() {
    let totalItems = 0;
    for (const qty of Object.values(state.inventory)) {
        if (qty > 0) totalItems += qty;
    }
    if (totalItems === 0) return '';

    let html = '<div class="mobile-inventory-section">';
    html += '<div class="mobile-inventory-header">';
    html += '<span class="route-step-eyebrow">Inventario</span>';
    html += `<span class="mobile-inventory-count">${totalItems} ${totalItems === 1 ? 'objeto' : 'objetos'}</span>`;
    html += '</div>';
    
    const grouped = {};
    furnitureConfig.sections.forEach(section => {
        section.items.forEach(item => {
            // Check if item has dimensions and entries
            if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                const room = section.name;
                if (!grouped[room]) grouped[room] = [];
                
                // Add each dimension entry as a separate item
                state.itemDimensions[item.id].forEach((dim, dimIdx) => {
                    grouped[room].push({ 
                        id: item.id, 
                        name: item.name, 
                        qty: 1, // Each dimension entry is 1 item
                        section: section.id,
                        dimIdx: dimIdx,
                        dimLabel: dim.label,
                        dimMultiplier: dim.multiplier
                    });
                });
            } else {
                // Handle items without dimensions (legacy or non-dimensional items)
                const qty = state.inventory[item.id] || 0;
                if (qty > 0) {
                    const room = section.name;
                    if (!grouped[room]) grouped[room] = [];
                    grouped[room].push({ 
                        id: item.id, 
                        name: item.name, 
                        qty: qty, 
                        section: section.id,
                        dimIdx: null,
                        dimLabel: null,
                        dimMultiplier: null
                    });
                }
            }
        });
    });
    
    for (const [room, items] of Object.entries(grouped)) {
        html += `<div class="mobile-inventory-room">`;
        html += `<div class="mobile-inventory-room-header">`;
        html += `<h5 class="mobile-inventory-room-title">${room}</h5>`;
        html += `<span class="mobile-inventory-room-count">${items.length} ${items.length === 1 ? 'objeto' : 'objetos'}</span>`;
        html += `</div>`;
        html += '<div class="mobile-inventory-items">';
        items.forEach(item => {
            const icon = SECTION_ICONS[item.section] || SECTION_ICONS.box;
            
            let sizeInfo = '';
            if (item.dimLabel) {
                sizeInfo = item.dimLabel;
            } else {
                const itemHasDimensions = hasDimensions(item.id);
                if (itemHasDimensions) {
                    const defaultOption = DIMENSION_OPTIONS[item.id]?.find(opt => opt.multiplier === 1.0);
                    sizeInfo = defaultOption ? defaultOption.label : 'Especificar tamaño';
                }
            }
            
            const cleanItemName = getCleanItemName(item.name);
            // Create unique identifier for deletion
            const deleteId = item.dimIdx !== null ? `${item.id}_${item.dimIdx}` : item.id;
            const deleteLabel = item.dimIdx !== null ? 
                `Eliminar ${cleanItemName} (${item.dimLabel})` : 
                `Eliminar ${cleanItemName}`;
            
            html += `
                <div class="mobile-inventory-item">
                    <div class="mobile-inventory-item-icon">${icon}</div>
                    <div class="mobile-inventory-item-info">
                        <div class="mobile-inventory-item-name">${cleanItemName}</div>
                        <div class="mobile-inventory-item-details">
                            <span class="mobile-inventory-item-qty">×${item.qty}</span>
                            ${sizeInfo ? `<span class="mobile-inventory-item-size">${sizeInfo}</span>` : ''}
                        </div>
                    </div>
                    <div class="mobile-inventory-actions">
                        <button class="mobile-inventory-edit" data-item-id="${item.id}" data-item-name="${item.name.replace(/'/g, "\\'")}" data-dim-idx="${item.dimIdx || '0'}" aria-label="Editar ${cleanItemName}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </button>
                        <button class="mobile-inventory-delete" data-id="${deleteId}" data-item-id="${item.id}" data-dim-idx="${item.dimIdx || ''}" aria-label="${deleteLabel}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        html += '</div>';
    }
    html += '</div>';
    return html;
}

function renderMobileRouteSheet() {
    const stage = getRouteStageConfig();
    const existingBody = document.getElementById('mobile-route-sheet-body');
    const isRouteStep = document.querySelector('.wizard-container')?.dataset.step === '2';
    if (!existingBody && !isWizardMobileView() && !isRouteStep) return;

    const { body } = existingBody
        ? { body: existingBody }
        : ensureMobileRouteSheetScaffold();
    if (!body) return;

    body.innerHTML = getRouteSummaryMarkup('route-sheet', {
        className: 'route-summary-card--sheet',
        eyebrow: 'Tu ruta',
        title: 'Resumen del trayecto',
        description: ''
    }) + getInventorySectionMarkup();

    // Add event listeners for edit buttons
    body.querySelectorAll('.mobile-inventory-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const itemId = btn.dataset.itemId;
            const itemName = btn.dataset.itemName;
            const dimIdx = parseInt(btn.dataset.dimIdx);
            openAddDimModal(itemId, itemName, dimIdx);
        });
    });

    // Add event listeners for delete buttons
    body.querySelectorAll('.mobile-inventory-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const button = e.currentTarget;
            const deleteId = button.dataset.id;
            const itemId = button.dataset.itemId;
            const dimIdx = button.dataset.dimIdx;
            
            console.log('Delete clicked:', { deleteId, itemId, dimIdx }); // Debug log
            
            // Validate required data
            if (!itemId) {
                console.error('No itemId found for delete operation');
                return;
            }
            
            if (dimIdx !== '' && dimIdx !== null && dimIdx !== undefined) {
                // Remove specific dimension
                const dimIndex = parseInt(dimIdx);
                if (!isNaN(dimIndex) && state.itemDimensions[itemId] && state.itemDimensions[itemId][dimIndex]) {
                    console.log('Removing dimension:', itemId, dimIndex);
                    removeItemWithDim(itemId, dimIndex);
                } else {
                    console.error('Invalid dimension index:', itemId, dimIndex);
                }
            } else {
                // Remove entire item
                console.log('Removing item:', itemId);
                removeInventoryItem(itemId);
            }
            renderMobileRouteSheet(); // re-render the sheet
        });
    });
}

function isMobileRouteSheetOpen() {
    return document.getElementById('mobile-route-sheet')?.classList.contains('active') || false;
}

function setMobileRouteSheetState(shouldOpen, immediate = false) {
    const wizardContainer = document.querySelector('.wizard-container');
    const currentStep = wizardContainer?.dataset.step;
    // Desktop and mobile can now open it, as a popup for desktop
    const nextState = Boolean(shouldOpen);
    const existingBackdrop = document.getElementById('mobile-route-sheet-backdrop');
    const existingSheet = document.getElementById('mobile-route-sheet');
    const { backdrop, sheet } = nextState
        ? ensureMobileRouteSheetScaffold()
        : { backdrop: existingBackdrop, sheet: existingSheet };
    const toggleBtn = document.getElementById('btn-route-sheet');

    if (!backdrop || !sheet) return;

    if (mobileRouteSheetHideTimer) {
        clearTimeout(mobileRouteSheetHideTimer);
        mobileRouteSheetHideTimer = null;
    }

    // Clear any existing animation states
    sheet.style.transition = '';
    backdrop.style.transition = '';

    if (nextState) {
        renderMobileRouteSheet();
        
        // Ensure clean state before opening: remove hidden immediately
        backdrop.classList.remove('hidden');
        sheet.classList.remove('hidden');
        
        // Force reflow
        sheet.offsetHeight;
        
        requestAnimationFrame(() => {
            backdrop.classList.add('active');
            sheet.classList.add('active');
        });
    } else {
        backdrop.classList.remove('active');
        sheet.classList.remove('active');

        // Reset swipe state and clear styles if closing
        if (sheet._swipeState) {
            sheet._swipeState.isClosing = false;
        }
        sheet.style.transform = '';
        sheet.style.opacity = '';

        if (immediate) {
            backdrop.classList.add('hidden');
            sheet.classList.add('hidden');
        } else {
            mobileRouteSheetHideTimer = window.setTimeout(() => {
                backdrop.classList.add('hidden');
                sheet.classList.add('hidden');
                mobileRouteSheetHideTimer = null;
            }, 280);
        }
    }

    sheet.setAttribute('aria-hidden', String(!nextState));
    toggleBtn?.setAttribute('aria-expanded', String(nextState));
    toggleBtn?.classList.toggle('active', nextState);
    wizardContainer?.classList.toggle('mobile-route-sheet-open', nextState);
}

function toggleMobileRouteSheet() {
    setMobileRouteSheetState(!isMobileRouteSheetOpen());
}

function closeMobileRouteSheet(immediate = false) {
    setMobileRouteSheetState(false, immediate);
}

window.addEventListener('resize', () => {
    // We no longer close it automatically if not mobile, since it's a desktop popup now.
}, { passive: true });

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isMobileRouteSheetOpen()) {
        closeMobileRouteSheet();
    }
});

function updateRouteStepChrome() {
    const stage = getRouteStageConfig();
    ensureWizardHeaderShell();
    const title = document.getElementById('wiz-title');
    const sub = document.getElementById('wiz-subtitle');
    const { backBtn, nextBtn, sheetBtn } = ensureRouteStepFooterScaffold();
    const wizardContainer = document.querySelector('.wizard-container');

    if (title) title.innerText = stage.stage === 'origin' ? 'Configura la recogida' : 'Configura la entrega';
    if (sub) {
        sub.innerText = stage.stage === 'origin'
            ? 'Indica inmueble, planta y ascensor para ajustar la maniobra en origen.'
            : 'Cerramos la entrega con el mismo detalle antes de pasar al inventario.';
    }

    const backBtnEl = document.getElementById('btn-footer-back');
    const nextBtnEl = document.getElementById('btn-footer-next');
    if (backBtnEl) {
        setResponsiveButtonLabel(backBtnEl, 'Atrás', 'Atrás');
    }
    if (nextBtnEl) {
        setResponsiveButtonLabel(nextBtnEl, 'Siguiente', 'Siguiente');
    }

    if (sheetBtn) {
        sheetBtn.setAttribute('aria-expanded', String(isMobileRouteSheetOpen()));
    }

    updateWizardChrome(2);

    if (wizardContainer) {
        wizardContainer.dataset.routeStage = stage.stage;
    }
}

function setRouteStepStage(stage) {
    const nextStage = stage === 'dest' ? 'dest' : 'origin';
    const container = document.getElementById('access-container');

    if (state.routeStepStage === nextStage && container?.children.length) {
        updateRouteStepChrome();
        return;
    }

    closeMobileRouteSheet(true);

    if (!container?.children.length || isRouteStageAnimating || shouldReduceMotion()) {
        state.routeStepStage = nextStage;
        renderAccesosStep();
        renderRouteSummary();
        updateRouteStepChrome();
        return;
    }

    animateRouteStageChange(nextStage);
}

function shouldReduceMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function animateRouteStageChange(nextStage) {
    const container = document.getElementById('access-container');
    if (!container) return;

    const direction = nextStage === 'dest' ? 'forward' : 'backward';
    const animatedPanels = container.querySelectorAll('.route-stage-card');

    isRouteStageAnimating = true;
    container.classList.add('route-stage-transitioning', `route-stage-transitioning--${direction}`);
    animatedPanels.forEach(panel => panel.classList.add('route-stage-panel--leaving'));

    window.setTimeout(() => {
        state.routeStepStage = nextStage;
        renderAccesosStep();
        renderRouteSummary();
        updateRouteStepChrome();

        const nextContainer = document.getElementById('access-container');
        if (!nextContainer) {
            isRouteStageAnimating = false;
            return;
        }

        nextContainer.classList.add('route-stage-transitioning', `route-stage-transitioning--${direction}`);
        nextContainer
            .querySelectorAll('.route-stage-card')
            .forEach(panel => panel.classList.add('route-stage-panel--entering'));

        window.setTimeout(() => {
            nextContainer.classList.remove(
                'route-stage-transitioning',
                'route-stage-transitioning--forward',
                'route-stage-transitioning--backward'
            );
            nextContainer
                .querySelectorAll('.route-stage-panel--entering, .route-stage-panel--leaving')
                .forEach(panel => panel.classList.remove('route-stage-panel--entering', 'route-stage-panel--leaving'));
            isRouteStageAnimating = false;
        }, ROUTE_STAGE_ENTER_MS);
    }, ROUTE_STAGE_EXIT_MS);
}

function handleRouteStepContinue() {
    if (state.routeStepStage === 'origin') {
        setRouteStepStage('dest');
        return;
    }

    goToWizardStep(3);
}

function handleRouteStepBack() {
    if (state.routeStepStage === 'dest') {
        setRouteStepStage('origin');
        return;
    }

    closeWizard();
}

function formatRouteKm(km) {
    return Number(km).toLocaleString('es-ES', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
}

function getRouteStatsText() {
    if (state.routeStats.loading) {
        return {
            distance: 'Calculando ruta',
            time: 'Un momento'
        };
    }

    if (typeof state.routeStats.km === 'number' && state.routeStats.durationLabel) {
        return {
            distance: `${formatRouteKm(state.routeStats.km)} km`,
            time: state.routeStats.durationLabel
        };
    }

    return {
        distance: 'Ruta pendiente',
        time: 'Sin calcular'
    };
}

function syncRouteStatsFromText(text) {
    const content = typeof text === 'string' ? text.trim() : '';

    if (!content) {
        state.routeStats.km = null;
        state.routeStats.durationMinutes = null;
        state.routeStats.durationLabel = '';
        state.routeStats.loading = false;
        renderRouteSummary();
        return;
    }

    if (content.toLowerCase().includes('calculando')) {
        state.routeStats.loading = true;
        renderRouteSummary();
        return;
    }

    const kmMatch = content.match(/([0-9]+(?:[.,][0-9]+)?)\s*km/i);
    const hourMatch = content.match(/(\d+)\s*h/i);
    const minMatch = content.match(/(\d+)\s*min/i);

    if (!kmMatch || !minMatch) return;

    const kmValue = parseFloat(kmMatch[1].replace(',', '.'));
    const minutesValue = (hourMatch ? parseInt(hourMatch[1], 10) * 60 : 0) + parseInt(minMatch[1], 10);
    const durationLabel = `${hourMatch ? `${hourMatch[1]}h ` : ''}${minMatch[1]}min`;

    state.routeStats.km = kmValue;
    state.routeStats.durationMinutes = minutesValue;
    state.routeStats.durationLabel = durationLabel;
    state.routeStats.loading = false;
    renderRouteSummary();
}

let map = null;
let routingControl = null;
let manualRouteLine = null;
let markerA = null;
let markerB = null;

function createLetterMarkerIcon(letter, isBig = false) {
    const size = isBig ? [90, 100] : [50, 55];
    const anchor = isBig ? [45, 95] : [25, 52];
    const popupAnchor = isBig ? [0, -95] : [0, -50];
    const fontSize = isBig ? 32 : 18;
    const textY = isBig ? 50 : 50;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110" style="width: 100%; height: 100%; overflow: visible;">
        <path d="M50,15 C30,15 15,30 15,50 C15,75 50,105 50,105 C50,105 85,75 85,50 C85,30 70,15 50,15 Z" fill="var(--marker-color, #4b453a)"/>
        <text x="50" y="${textY}" dominant-baseline="central" font-family="Inter, sans-serif" font-size="${fontSize}" font-weight="900" fill="#ffffff" text-anchor="middle">${letter}</text>
    </svg>`;

    return L.divIcon({
        html: svg,
        className: 'custom-map-marker',
        iconSize: size,
        iconAnchor: anchor,
        popupAnchor: popupAnchor
    });
}

let originTimeout = null;
let destTimeout = null;

function setupAutocomplete(inputId, dropdownId, timeoutVar) {
    const input = document.getElementById(inputId);
    if (!input) return;

    let wrapper = document.createElement('div');
    wrapper.className = 'autocomplete-wrapper';
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    let dropdown = document.createElement('div');
    dropdown.className = 'autocomplete-dropdown';
    dropdown.id = dropdownId;
    wrapper.appendChild(dropdown);

    input.addEventListener('input', function () {
        clearTimeout(timeoutVar);
        const query = this.value;
        if (query.length < 3) {
            dropdown.style.display = 'none';
            return;
        }
        timeoutVar = setTimeout(() => {
            fetch(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(query)}&countrycodes=es`)
                .then(res => res.json())
                .then(data => {
                    dropdown.innerHTML = '';
                    if (data.length > 0) {
                        dropdown.style.display = 'block';
                        data.slice(0, 5).forEach(item => {
                            let div = document.createElement('div');
                            div.className = 'autocomplete-item';

                            // Extract concise name: City/Town/Village + Country
                            const addr = item.address || {};
                            const cityName = addr.city || addr.town || addr.village || addr.municipality || addr.hamlet || '';
                            const countryName = addr.country || '';

                            let displayString = '';
                            if (cityName && countryName) {
                                displayString = `${cityName}, ${countryName}`;
                            } else {
                                // Fallback to first segments of display_name if address details missing
                                displayString = item.display_name.split(',').slice(0, 2).join(',').trim();
                            }

                            div.innerText = displayString;
                            div.onclick = () => {
                                input.value = displayString;
                                dropdown.style.display = 'none';
                            };
                            dropdown.appendChild(div);
                        });
                    } else {
                        dropdown.style.display = 'none';
                    }
                }).catch(e => console.error(e));
        }, 500);
    });

    document.addEventListener('click', (e) => {
        if (e.target !== input && e.target !== dropdown) {
            dropdown.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupAutocomplete('route-origin', 'dropdown-origin', originTimeout);
    setupAutocomplete('route-dest', 'dropdown-dest', destTimeout);

    const statsPill = document.getElementById('map-stats');
    if (statsPill) {
        syncRouteStatsFromText(statsPill.innerText);

        if (window.MutationObserver) {
            const statsObserver = new MutationObserver(() => {
                syncRouteStatsFromText(statsPill.innerText);
            });

            statsObserver.observe(statsPill, {
                childList: true,
                subtree: true,
                characterData: true
            });
        }
    }

    // Clear validation errors on input
    ['route-origin', 'route-dest'].forEach(id => {
        const inp = document.getElementById(id);
        if (inp) {
            inp.addEventListener('input', () => {
                inp.classList.remove('input-error', 'animate-shake');
            });
        }
    });

    // Setup map autocomplete (si existe la función)
    initNavBtnScroll();
});

// ===========================
// HEADER CTA → SCROLL + HIGHLIGHT WIDGET
// ===========================
function highlightQuoteWidget() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const widget = document.querySelector('.quote-widget--bar');
    if (!widget) return;
    // Wait for scroll to finish, then pulse
    setTimeout(() => {
        widget.classList.remove('quote-widget--highlight');
        // Force reflow so animation replays
        void widget.offsetWidth;
        widget.classList.add('quote-widget--highlight');
        // Also briefly focus the destination input for extra hint
        const destInput = document.getElementById('route-dest');
        if (destInput) destInput.focus();
        widget.addEventListener('animationend', () => {
            widget.classList.remove('quote-widget--highlight');
        }, { once: true });
    }, 600);
}

// ===========================
// NAV BUTTON SCROLL VISIBILITY
// ===========================
function initNavBtnScroll() {
    const navBtn = document.querySelector('.navbar .nav-btn');
    const hero = document.querySelector('.hero-section');
    if (!navBtn || !hero) return;

    const navbar = document.querySelector('.navbar');
    let wasScrolled = false;

    const update = () => {
        const navH = navbar ? navbar.offsetHeight : 80;
        const heroBottom = hero.getBoundingClientRect().bottom;
        const isScrolled = heroBottom <= navH;

        // Toggle CTA button
        if (isScrolled) {
            navBtn.classList.remove('nav-btn--hidden');
        } else {
            navBtn.classList.add('nav-btn--hidden');
        }

        // Toggle sticky glass navbar
        if (isScrolled) {
            navbar.classList.add('navbar--scrolled');
        } else {
            navbar.classList.remove('navbar--scrolled');
        }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
}

// ===========================
// PROGRESS LINE SCROLL
// ===========================
function initProgressScroll() {
    const section = document.querySelector('.hww-progress-section');
    const fill = document.getElementById('hww-track-fill');
    const bgNumbers = document.querySelectorAll('.hww-bg-numbers span');
    const steps = [
        document.getElementById('hww-step-1'),
        document.getElementById('hww-step-2'),
        document.getElementById('hww-step-3')
    ];

    if (!section || !fill || steps.includes(null)) return;

    window.addEventListener('scroll', () => {
        const isMobile = window.innerWidth <= 768;
        const rect = section.getBoundingClientRect();

        let scrollTop = window.scrollY;
        let sectionTop = section.offsetTop;
        let sectionHeight = section.scrollHeight;
        let viewportHeight = window.innerHeight;

        let distance = scrollTop - sectionTop;
        let totalScrollable = sectionHeight - viewportHeight;

        let progress = distance / totalScrollable;
        progress = Math.max(0, Math.min(1, progress));

        let fillProgress = progress;

        if (isMobile) {
            fill.style.transform = `scaleY(${fillProgress})`;
        } else {
            fill.style.transform = `scaleX(${fillProgress})`;
        }

        // thresholds for active steps
        let activeIndex = -1;
        if (fillProgress >= 0.05 && fillProgress < 0.4) {
            activeIndex = 0;
        } else if (fillProgress >= 0.4 && fillProgress < 0.75) {
            activeIndex = 1;
        } else if (fillProgress >= 0.75) {
            activeIndex = 2;
        }

        updateStepActive(steps, activeIndex);
        
        // Sync background numbers
        bgNumbers.forEach((num, index) => {
            if (index === activeIndex || (activeIndex === -1 && index === 0)) {
                num.classList.add('active');
            } else {
                num.classList.remove('active');
            }
        });

    }, { passive: true });

    window.dispatchEvent(new Event('scroll'));
}

function updateStepActive(steps, activeIndex) {
    steps.forEach((step, index) => {
        if (index <= activeIndex) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

const state = {
    origin: 'La Vall d\'Uixó',
    dest: 'Valencia',
    inventory: {},
    itemDimensions: {}, // { itemId: [{label, multiplier}] }
    accesses: {
        originPropType: '',
        originFloor: 0,
        originElevator: true,
        destPropType: '',
        destFloor: 0,
        destElevator: true,
        stairItems: {} // itemId_dimIdx -> count
    },
    date: null,
    totalBase: BASE_FEE,
    dateMultiplier: 1,
    calMonth: new Date().getMonth(),
    calYear: new Date().getFullYear(),
    currentSectionId: 'dormitorio',
    isSearchActive: false,
    inventorySearch: '',
    openSidebarSections: new Set(), // Track which sections are expanded in the sidebar
    routeStats: {
        km: null,
        durationMinutes: null,
        durationLabel: '',
        loading: false
    },
    routeStepStage: 'origin',
    aplica_suplemento_fin_de_semana: false,
    weekendSurchargePercent: 15,
    plan: null,
    planVariant: 'pie_calle'
};

const ROUTE_STAGE_EXIT_MS = 170;
const ROUTE_STAGE_ENTER_MS = 280;
let isRouteStageAnimating = false;

// ===========================
// DIMENSION MODAL LOGIC
// ===========================

function createDimModal() {
    let modal = document.getElementById('dim-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'dim-modal';
        modal.className = 'dim-modal-overlay';
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeDimModal();
        });
    }

    // Aseguramos estructura cada vez (Fresh structure)
    modal.innerHTML = `
        <div class="dim-modal-box">
            <div class="dim-modal-header">
                <h4 id="dim-modal-title"></h4>
                <button class="dim-modal-close" onclick="closeDimModal()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
            <div id="dim-modal-body"></div>
        </div>
    `;
    return modal;
}

function closeDimModal() {
    const modal = document.getElementById('dim-modal');
    if (modal) modal.classList.remove('active');
}

function openAddDimModal(itemId, itemName, indexToUpdate = null) {
    const modal = createDimModal();
    let options = DIMENSION_OPTIONS[itemId] || [];

    // Si no tiene opciones específicas de tamaño, mostrar "Estándar"
    if (options.length === 0) {
        options = [{ label: 'Tamaño estándar', multiplier: 1 }];
    }

    // Usamos el modal retornado para buscar sus elementos internos de forma segura
    const titleEl = modal.querySelector('#dim-modal-title');
    const bodyEl = modal.querySelector('#dim-modal-body');

    if (titleEl) titleEl.textContent = indexToUpdate !== null ? `Ajustar detalles de ${itemName}` : `¿De qué tamaño es tu ${itemName}?`;
    if (bodyEl) {
        // if there are a lot of predefined options, let the list become horizontally scrollable
        const listClass = 'dim-options-list';
        bodyEl.innerHTML = `
            <div class="dim-modal-section">
                <span class="dim-label">Opciones frecuentes:</span>
                <div class="${listClass}">
                    ${options.map(opt =>
            `<button class="dim-option-btn-v2" onclick="addItemWithDim('${itemId}', '${opt.label.replace(/'/g, "\\'")}', ${opt.multiplier}, ${indexToUpdate}); closeDimModal();">
                            <div class="dim-option-content">
                                <span class="dim-option-title">${opt.label}</span>
                            </div>
                            <span class="dim-option-arrow">→</span>
                        </button>`
        ).join('')}
                </div>
            </div>
            <div class="dim-modal-divider"><span>o</span></div>
            <div class="dim-modal-section">
                <span class="dim-label">Medidas personalizadas (cm):</span>
                <div class="dim-custom-grid">
                    <input type="number" id="dim-w" class="dim-measure-input" placeholder="Ancho" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}', ${indexToUpdate})" />
                    <input type="number" id="dim-h" class="dim-measure-input" placeholder="Alto" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}', ${indexToUpdate})" />
                    <input type="number" id="dim-d" class="dim-measure-input" placeholder="Fondo" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}', ${indexToUpdate})" />
                </div>
                <button class="dim-custom-add-btn-v3" onclick="addCustomDim('${itemId}', ${indexToUpdate})">Ajustar medidas</button>
            </div>
        `;
    }

    modal.classList.add('active');
    /* No automatic focus to prevent "pre-selected" feel */
}

function addCustomDim(itemId, indexToUpdate = null) {
    const modal = document.getElementById('dim-modal');
    const w = modal?.querySelector('#dim-w')?.value;
    const h = modal?.querySelector('#dim-h')?.value;
    const d = modal?.querySelector('#dim-d')?.value;

    if (!w || !h || !d) {
        alert("Por favor rellena todas las medidas.");
        return;
    }

    const label = `${w}x${h}x${d} cm`;
    addItemWithDim(itemId, label, 1, indexToUpdate);
    closeDimModal();
}

function openRemoveDimModal(itemId, itemName) {
    const modal = createDimModal();
    const titleEl = modal.querySelector('#dim-modal-title');
    const bodyEl = modal.querySelector('#dim-modal-body');

    if (titleEl) titleEl.textContent = `¿Cuál ${itemName} quieres quitar?`;

    const dims = state.itemDimensions[itemId] || [];
    if (bodyEl) {
        bodyEl.innerHTML = `
            <div class="dim-options-list">
                ${dims.map((dim, i) =>
            `<button class="dim-option-btn-v2 dim-remove-btn" onclick="removeItemWithDim('${itemId}', ${i}); closeDimModal();">
                        <div class="dim-option-content">
                            <span class="dim-option-title">${dim.label}</span>
                        </div>
                        <span class="dim-remove-icon">−</span>
                    </button>`
        ).join('')}
            </div>
        `;
    }

    modal.classList.add('active');
}

function addItemWithDim(itemId, dimLabel, dimMultiplier, indexToUpdate = null) {
    if (!state.itemDimensions[itemId]) state.itemDimensions[itemId] = [];
    
    if (indexToUpdate !== null && indexToUpdate >= 0 && indexToUpdate < state.itemDimensions[itemId].length) {
        state.itemDimensions[itemId][indexToUpdate] = { label: dimLabel, multiplier: dimMultiplier };
    } else {
        state.itemDimensions[itemId].push({ label: dimLabel, multiplier: dimMultiplier });
    }
    
    state.inventory[itemId] = state.itemDimensions[itemId].length;

    const qtyEl = document.getElementById(`qty-${itemId}`);
    if (qtyEl) qtyEl.innerText = state.inventory[itemId];

    updateDimDisplay(itemId);
    recalculate();
}

function removeItemWithDim(itemId, index) {
    console.log('removeItemWithDim called:', itemId, index);
    
    if (!state.itemDimensions[itemId]) {
        console.error('No dimensions found for item:', itemId);
        return;
    }
    
    if (index < 0 || index >= state.itemDimensions[itemId].length) {
        console.error('Invalid index for item dimensions:', itemId, index);
        return;
    }
    
    const removedDim = state.itemDimensions[itemId][index];
    console.log('Removing dimension:', removedDim);
    
    state.itemDimensions[itemId].splice(index, 1);
    state.inventory[itemId] = state.itemDimensions[itemId].length;

    // Clean up if no dimensions left
    if (state.itemDimensions[itemId].length === 0) {
        delete state.itemDimensions[itemId];
        state.inventory[itemId] = 0;
    }

    const qtyEl = document.getElementById(`qty-${itemId}`);
    if (qtyEl) qtyEl.innerText = state.inventory[itemId];

    updateDimDisplay(itemId);
    recalculate();
    console.log('Item dimension removed successfully');
}

function updateDimDisplay(itemId) {
    const displayEl = document.getElementById(`dim-display-${itemId}`);
    if (!displayEl) return;

    const dims = state.itemDimensions[itemId] || [];
    const itemCard = document.getElementById(`item-${itemId}`);
    if (dims.length === 0) {
        displayEl.innerHTML = '';
        if (itemCard) itemCard.classList.remove('has-items');
        return;
    }

    if (itemCard) itemCard.classList.add('has-items');

    const grouped = {};
    dims.forEach(d => {
        grouped[d.label] = (grouped[d.label] || 0) + 1;
    });

    const entries = Object.entries(grouped);
    const maxVisible = 2;
    const visible = entries.slice(0, maxVisible);
    const hiddenCount = entries.length - maxVisible;
    const hiddenTotal = entries.slice(maxVisible).reduce((sum, [, c]) => sum + c, 0);

    let html = visible
        .filter(([label]) => label.trim() !== '')
        .map(([label]) => `<span class="inv-dim-tag">${label}</span>`)
        .join('');

    if (hiddenCount > 0) {
        html += `<span class="inv-dim-tag inv-dim-tag--more">+${hiddenTotal} más</span>`;
    }

    displayEl.innerHTML = html;
}

// ===========================
// WIZARD FLOW
// ===========================

let _wizardLoadCount = 0;
let _wizardLoadStart = 0;
let _wizardHideTimer = null;
/** When opening wizard on mobile we fix body; store scroll to restore on close */
let _wizardScrollY = 0;

function showWizardLoader() {
    const loader = document.getElementById('wizard-loading');
    if (loader) {
        loader.classList.remove('hidden');
        // force browser to acknowledge change so transition works
        requestAnimationFrame(() => loader.classList.add('visible'));
    }
    _wizardLoadCount = 0;
    _wizardLoadStart = Date.now();
    if (_wizardHideTimer) {
        clearTimeout(_wizardHideTimer);
        _wizardHideTimer = null;
    }
}

function hideWizardLoader() {
    const loader = document.getElementById('wizard-loading');
    if (!loader || loader.classList.contains('hidden')) return;

    _wizardLoadCount++;
    const elapsed = Date.now() - _wizardLoadStart;
    const minWait = isWizardMobileView() ? 900 : 2500;
    const maxWait = isWizardMobileView() ? 2200 : 5000;

    // We reached the necessary milestones (count >= 2) OR took too long (maxWait)
    // AND we have waited at least minWait.
    const milestonesMet = _wizardLoadCount >= 2;
    const timeMet = elapsed >= minWait;
    const failSafeMet = elapsed >= maxWait;

    if (_wizardHideTimer) {
        clearTimeout(_wizardHideTimer);
        _wizardHideTimer = null;
    }

    if ((milestonesMet && timeMet) || failSafeMet) {
        // Start fade-out
        loader.classList.remove('visible');

        // After transition ends, hide completely
        const cleanup = () => {
            loader.classList.add('hidden');
            loader.removeEventListener('transitionend', cleanup);
            _wizardLoadCount = 0; // Final reset
        };
        loader.addEventListener('transitionend', cleanup);
    } else {
        // Not ready yet: 
        // If milestones are met, wait for the full minWait.
        // Otherwise, wait a bit and check again for milestones.
        let nextCheck = 150;
        if (milestonesMet && !timeMet) {
            nextCheck = minWait - elapsed;
        }
        _wizardHideTimer = setTimeout(hideWizardLoader, nextCheck);
    }
}

function openWizard() {
    // display loading screen until map tiles (and route) have rendered
    showWizardLoader();

    const quoteWidget = document.querySelector('.quote-widget');
    const wizardOverlay = document.getElementById('wizard-overlay');
    const wizardContainer = wizardOverlay.querySelector('.wizard-container');

    // On mobile we fix body position so the page behind doesn't scroll; save scroll to restore on close.
    if (isWizardMobileView()) _wizardScrollY = window.scrollY;
    // Kill the page scrollbar + reserved gutter SYNCHRONOUSLY — this runs in
    // the same task as the click, so the browser applies it before the next paint.
    // No setTimeout means no frame where the scrollbar flickers.
    document.documentElement.classList.add('wizard-open');
    document.body.classList.add('wizard-open');

    if (!wizardOverlay) {
        console.error('Wizard overlay NOT found!');
        return;
    }
    if (!wizardContainer) {
        console.error('Wizard container NOT found!');
        return;
    }
    if (!quoteWidget) {
        console.warn('Quote widget not found (might be on a different page)');
    }

    const o = document.getElementById('route-origin')?.value || 'La Vall d\'Uixó';
    const d = document.getElementById('route-dest')?.value || 'Pendiente';

    state.origin = o;
    state.dest = d || 'Pendiente';

    try {
        renderRouteSummary();
        renderFurnitureTabs();
        renderSidebarInventory();
    } catch (error) {
        console.error('Wizard pre-render failed:', error);
    }

    const widgetChildren = [
        quoteWidget.querySelector('.widget-header'),
        quoteWidget.querySelector('.widget-grid')
    ];

    widgetChildren.forEach((child, i) => {
        if (child) {
            setTimeout(() => {
                child.classList.add('animate-fade-up-out');
            }, i * 60);
        }
    });

    setTimeout(() => {
        wizardContainer.classList.remove('visible', 'closing');
        applyStaggerDelays(wizardContainer);
        wizardOverlay.style.display = 'flex';

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                wizardOverlay.classList.add('active');
                wizardContainer.classList.add('visible');

                setTimeout(() => {
                    const debugSkipToInventory = false; // Temporary debug flag

                    if (!debugSkipToInventory && typeof initMap === 'function') {
                        isOnboarding = false;
                        initMap();
                        setMapInteractionEnabled(true);
                        hideWizardLoader();
                    }

                    if (debugSkipToInventory) {
                        goToWizardStep(3); // DEBUG: jump to inventory step
                    }
                }, 400); // Slightly faster
            });
        });
    }, 250);
}

function applyStaggerDelays(container) {
    const groups = [
        { els: container.querySelectorAll('.wizard-header > *'), baseDelay: 50 },
        { els: container.querySelectorAll('.prog-step'), baseDelay: 150 },
        { els: container.querySelectorAll('.step-content.active > *'), baseDelay: 250 },
        { els: container.querySelectorAll('.wizard-sidebar > *'), baseDelay: 200 }
    ];

    groups.forEach(group => {
        group.els.forEach((el, i) => {
            el.classList.add('wiz-stagger');
            el.style.setProperty('--stagger-delay', `${group.baseDelay + i * 50}ms`);
            el.style.setProperty('--stagger-delay-out', `${i * 25}ms`);
        });
    });
}

function cleanupStaggerClasses(container) {
    container.querySelectorAll('.wiz-stagger').forEach(el => {
        el.classList.remove('wiz-stagger');
        el.style.removeProperty('--stagger-delay');
        el.style.removeProperty('--stagger-delay-out');
    });
}

/**
 * Muestra u oculta el footer único del wizard y lo configura para el paso actual.
 * stepNum: 2–7 o null para ocultar.
 */
function showWizardFooter(stepNum) {
    const footer = document.getElementById('wizard-footer');
    if (!footer) return;

    if (stepNum == null) {
        footer.classList.remove('active', 'wizard-footer-actions--route');
        closeMobileRouteSheet(true);
        const sheetBtn = document.getElementById('btn-route-sheet');
        if (sheetBtn && sheetBtn.parentNode === footer) sheetBtn.remove();
        return;
    }

    footer.classList.add('active');
    footer.classList.add('wizard-footer-actions--route');
    ensureRouteStepFooterScaffold();

    updateWizardFooterForStep(stepNum);
}

/**
 * Configura los botones Atrás y Siguiente del footer único según el paso actual.
 */
function updateWizardFooterForStep(stepNum) {
    const backBtn = document.getElementById('btn-footer-back');
    const nextBtn = document.getElementById('btn-footer-next');
    if (!backBtn || !nextBtn) return;

    backBtn.removeAttribute('disabled');
    nextBtn.removeAttribute('disabled');

    if (stepNum === 2) {
        backBtn.setAttribute('onclick', 'handleRouteStepBack()');
        nextBtn.setAttribute('onclick', 'handleRouteStepContinue()');
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
    if (stepNum === 3) {
        backBtn.setAttribute('onclick', 'goToWizardStep(2)');
        nextBtn.setAttribute('onclick', 'showInventoryStairsView()');
        nextBtn.disabled = true;
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
    if (stepNum === 4) {
        backBtn.setAttribute('onclick', 'goToWizardStep(3)');
        nextBtn.setAttribute('onclick', 'goToWizardStep(5)');
        nextBtn.disabled = true;
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
    if (stepNum === 5) {
        backBtn.setAttribute('onclick', 'goToWizardStep(4)');
        nextBtn.setAttribute('onclick', 'goToWizardStep(6)');
        nextBtn.disabled = true;
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
    if (stepNum === 6) {
        backBtn.setAttribute('onclick', 'goToWizardStep(5)');
        nextBtn.setAttribute('onclick', 'validateAndShowBudget()');
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
    if (stepNum === 7) {
        backBtn.setAttribute('onclick', 'goToWizardStep(6)');
        nextBtn.setAttribute('onclick', 'submitLeadForm()');
        setResponsiveButtonLabel(backBtn, 'Atrás', 'Atrás');
        setResponsiveButtonLabel(nextBtn, 'Siguiente', 'Siguiente');
        return;
    }
}

function updateWizardChrome(stepNum) {
    const wizardContainer = document.querySelector('.wizard-container');

    if (wizardContainer) {
        wizardContainer.dataset.step = String(stepNum);
    }

    ensureWizardHeaderShell();

    const stepLabel = document.getElementById('wiz-step-label');

    if (stepLabel) {
        stepLabel.innerText = getWizardStepLabel(stepNum);
    }

    updateWizardProgress(stepNum);
}

function ensureWizardHeaderShell() {
    const headerCopy = document.querySelector('.wizard-header > div');
    if (!headerCopy || headerCopy.querySelector('.wizard-heading-row')) return;

    headerCopy.innerHTML = `
        <div class="wizard-mobile-progress" aria-hidden="true">
            <div class="wizard-mobile-progress-track">
                <span class="wizard-mobile-progress-fill" id="wiz-mobile-progress-fill"></span>
            </div>
        </div>
        <span class="wizard-kicker">
            <span class="wizard-kicker-dot" aria-hidden="true"></span>
            <span id="wiz-step-label">Paso 1 de 5</span>
        </span>
        <div class="wizard-heading-row">
            <div class="wizard-heading-copy">
                <h2 class="wizard-title" id="wiz-title">Cuéntanos, ¿qué vamos a mudar hoy?</h2>
                <p class="wizard-subtitle" id="wiz-subtitle">Selecciona los muebles que quieres que cuidemos y ajustaremos la estimación a tu caso.</p>
            </div>
        </div>
    `;
}

function getWizardStepLabel(stepNum) {
    const progressIndex = Math.min(Math.max(stepNum - 1, 1), 5);
    return stepNum === 7 ? 'Resultado final' : `Paso ${progressIndex} de 5`;
}

function getWizardProgressMarkup() {
    const steps = [
        { num: '01', label: 'Ruta' },
        { num: '02', label: 'Inventario' },
        { num: '03', label: 'Fecha' },
        { num: '04', label: 'Servicio' },
        { num: '05', label: 'Datos' }
    ];

    return steps.map(step => `
        <div class="prog-step" data-step-label="${step.label}">
            <span class="prog-num">${step.num}</span>
            <span class="prog-label">${step.label}</span>
        </div>
    `).join('');
}

function updateWizardProgress(stepNum) {
    const progPos = Math.min(Math.max(stepNum - 1, 1), 5);

    document.querySelectorAll('.prog-step').forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index + 1 < progPos) el.classList.add('completed');
        else if (index + 1 === progPos) el.classList.add('active');
    });

    document.querySelectorAll('.prog-line').forEach((el, index) => {
        el.classList.remove('completed');
        if (index + 1 < progPos) el.classList.add('completed');
    });

    const mobileFill = document.getElementById('wiz-mobile-progress-fill');
    if (mobileFill) {
        mobileFill.style.width = `${(progPos / 5) * 100}%`;
    }
}

function resetWizardViewport() {
    const main = document.querySelector('.wizard-main');
    const sidebar = document.querySelector('.wizard-sidebar');
    const inventoryStep = document.getElementById('step-3-main');

    if (main) main.scrollTop = 0;
    if (sidebar) sidebar.scrollTop = 0;
    if (inventoryStep) inventoryStep.scrollTop = 0;
}

function closeWizard() {
    const wizardOverlay = document.getElementById('wizard-overlay');
    const wizardContainer = wizardOverlay.querySelector('.wizard-container');
    const quoteWidget = document.querySelector('.quote-widget');

    if (!wizardContainer || !wizardOverlay) return;

    closeMobileRouteSheet(true);
    wizardContainer.classList.add('closing');
    wizardContainer.classList.remove('visible');

    setTimeout(() => {
        wizardOverlay.classList.remove('active');
    }, 100);

    setTimeout(() => {
        wizardOverlay.style.display = 'none';
        document.documentElement.classList.remove('wizard-open');
        document.body.classList.remove('wizard-open');
        if (isWizardMobileView() && _wizardScrollY > 0) {
            window.scrollTo(0, _wizardScrollY);
        }
        showWizardFooter(null); // hide all footer bars
        wizardContainer.classList.remove('closing');
        cleanupStaggerClasses(wizardContainer);

        // ── Reset wizard state so it can be re-opened cleanly ──
        // immediately kill any pending hide timer and make sure loader is gone
        if (_wizardHideTimer) {
            clearTimeout(_wizardHideTimer);
            _wizardHideTimer = null;
        }
        _wizardLoadCount = 0;
        const loader = document.getElementById('wizard-loading');
        if (loader) {
            loader.classList.remove('visible');
            loader.classList.add('hidden');
        }

        const wasThanks = wizardContainer.classList.contains('thanks-mode');

        wizardContainer.classList.remove('budget-mode', 'thanks-mode');
        wizardContainer.classList.remove('map-focus-mode');
        isOnboarding = false;
        updateWizardChrome(2);

        // Restore header, progress & sidebar inline styles set by submitLeadForm
        const headerDiv = document.querySelector('.wizard-header > div');
        if (headerDiv) headerDiv.style.opacity = '';

        const progBar = document.querySelector('.wizard-progress');
        if (progBar) {
            progBar.style.display = '';
            progBar.style.opacity = '';
        }

        const sidebar = document.querySelector('.wizard-sidebar');
        if (sidebar) {
            sidebar.style.display = '';
            sidebar.style.opacity = '';
        }

        const closeBtn = document.querySelector('.wizard-close-btn');
        if (closeBtn) {
            closeBtn.style.display = '';
            closeBtn.style.opacity = '';
        }

        // Hide thanks & step-7, reset all steps
        document.querySelectorAll('.step-content').forEach(el => {
            el.classList.add('hidden');
            el.classList.remove('active', 'step-entering');
            el.style.opacity = '';
            el.style.transform = '';
            el.style.transition = '';
        });

        // If we were in "Thanks Mode", reset all form data for the next time
        if (wasThanks) {
            resetWizardFormData();
        }

        if (quoteWidget) {
            const heroChildren = [
                quoteWidget.querySelector('.widget-header'),
                quoteWidget.querySelector('.widget-grid')
            ];

            heroChildren.forEach(child => {
                if (child) {
                    child.classList.remove('animate-fade-up-out', 'animate-fade-up-in');
                    child.style.opacity = '0';
                }
            });

            requestAnimationFrame(() => {
                heroChildren.forEach((child, i) => {
                    if (child) {
                        setTimeout(() => {
                            child.style.opacity = '';
                            child.classList.add('animate-fade-up-in');
                        }, i * 100);
                    }
                });
            });
        }
    }, 400);
}

/**
 * Resets the entire wizard state and UI to its initial "zero" values.
 * Used after a successful form submission so new sessions start clean.
 */
function resetWizardFormData() {
    // 1. Reset global state object
    state.inventory = {};
    state.itemDimensions = {};
    state.accesses = {
        originPropType: '',
        originFloor: 0,
        originElevator: true,
        destPropType: '',
        destFloor: 0,
        destElevator: true,
        stairItems: {}
    };
    state.date = null;
    state.totalBase = BASE_FEE;
    state.dateMultiplier = 1;
    state.plan = null;
    state.planVariant = 'pie_calle';
    state.inventorySearch = '';
    state.isSearchActive = false;
    state.openSidebarSections.clear();
    state.routeStats = {
        km: null,
        durationMinutes: null,
        durationLabel: '',
        loading: false
    };
    state.routeStepStage = 'origin';
    closeMobileRouteSheet(true);

    // 2. Reset Route inputs to defaults
    const originInp = document.getElementById('route-origin');
    if (originInp) originInp.value = 'La Vall d\'Uixó';
    const destInp = document.getElementById('route-dest');
    if (destInp) destInp.value = 'Valencia';

    // 3. Clear Lead/Contact inputs
    const leadIds = ['lead-name', 'lead-email', 'lead-phone', 'lead-notes'];
    leadIds.forEach(id => {
        const inp = document.getElementById(id);
        if (inp) inp.value = '';
    });

    // 4. Reset Calendar UI
    const calendarGrid = document.getElementById('calendar-grid');
    if (calendarGrid) {
        calendarGrid.querySelectorAll('.cal-day').forEach(d => {
            d.classList.remove('selected', 'in-range', 'range-start', 'range-end');
        });
    }

    // 5. Clear Map Route & Markers
    if (routingControl) {
        routingControl.setWaypoints([]);
    }
    if (manualRouteLine) {
        map.removeLayer(manualRouteLine);
        manualRouteLine = null;
    }
    if (markerA) { map.removeLayer(markerA); markerA = null; }
    if (markerB) { map.removeLayer(markerB); markerB = null; }
    const statsPill = document.getElementById('map-stats');
    if (statsPill) statsPill.classList.add('hidden');

    // 6. Reset plan card UI
    resetEsencialCard();
    document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('active'));

    // 7. Refresh UI components to reflect empty state
    recalculate();
    renderRouteSummary();
    renderFurnitureTabs();
    renderSidebarInventory();

    // Reset to first room in step 3
    state.currentSectionId = 'dormitorio';
    const roomBtns = document.querySelectorAll('.room-btn');
    roomBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.room === 'dormitorio');
    });
}

function toggleSumAccordion(id) {
    const content = document.getElementById(id);
    const header = content.previousElementSibling;
    const isActive = content.classList.contains('active');

    if (isActive) {
        content.classList.remove('active');
        header.classList.remove('active');
    } else {
        content.classList.add('active');
        header.classList.add('active');
    }
}

function toggleRoomSummary(headerEl, sectionId) {
    const list = headerEl.nextElementSibling;
    const isActive = headerEl.classList.toggle('active');
    list.classList.toggle('active', isActive);

    // Persist state in our set
    if (sectionId) {
        if (isActive) state.openSidebarSections.add(sectionId);
        else state.openSidebarSections.delete(sectionId);
    }
}

function goToWizardStep(stepNum) {
    const overlay = document.getElementById('wizard-overlay');
    const isOpening = (stepNum === 2 && overlay.style.display !== 'flex');

    if (isOpening) {
        const originInp = document.getElementById('route-origin');
        const destInp = document.getElementById('route-dest');
        const originVal = originInp?.value.trim();
        const destVal = destInp?.value.trim();
        let hasError = false;

        if (!originVal) {
            originInp?.classList.add('input-error', 'animate-shake');
            hasError = true;
        }
        if (!destVal) {
            destInp?.classList.add('input-error', 'animate-shake');
            hasError = true;
        }

        if (hasError) {
            // Scroll to widget if validation fails
            const widget = document.querySelector('.quote-widget');
            if (widget) {
                widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // Remove shake animation after it finishes so it can be re-triggered
            setTimeout(() => {
                originInp?.classList.remove('animate-shake');
                destInp?.classList.remove('animate-shake');
            }, 500);
            return;
        }

        openWizard();
    }

    if (stepNum === 4) {
        generateCalendar();
    }

    // Hide wizard top-bar immediately on budget step (before any animation)
    const wizardContainer = document.querySelector('.wizard-container');
    if (wizardContainer) {
        wizardContainer.classList.toggle('budget-mode', stepNum === 7);
    }

    const currentStep = document.querySelector('.step-content.active');

    if (currentStep && !isOpening) {
        currentStep.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        currentStep.style.opacity = '0';
        currentStep.style.transform = 'translateY(-8px)';

        setTimeout(() => {
            document.querySelectorAll('.step-content').forEach(el => {
                el.classList.add('hidden');
                el.classList.remove('active', 'step-entering');
                el.style.opacity = '';
                el.style.transform = '';
                el.style.transition = '';
            });
            showNewStep(stepNum);
        }, 200);
    } else {
        document.querySelectorAll('.step-content').forEach(el => {
            el.classList.add('hidden');
            el.classList.remove('active', 'step-entering');
            el.style.opacity = '';
            el.style.transform = '';
            el.style.transition = '';
        });
        showNewStep(stepNum);
    }
}

function showNewStep(stepNum) {
    showWizardFooter(stepNum);
    updateWizardChrome(stepNum);
    resetWizardViewport();

    const target = document.getElementById(`step-${stepNum}`);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active', 'step-entering');

        const children = target.children;
        for (let i = 0; i < children.length; i++) {
            children[i].style.setProperty('--child-delay', `${i * 60}ms`);
        }

        setTimeout(() => {
            target.classList.remove('step-entering');
            for (let i = 0; i < children.length; i++) {
                children[i].style.removeProperty('--child-delay');
            }
        }, children.length * 60 + 500);
    }

    // Map internal step numbers to progress bar position (step 2 was removed)
    // Internal: 2→1(ruta), 3→2(cosas), 4→3(cuándo), 5→4(plan), 6→5(datos)
    // Update title and subtitle text instantly (CSS forces them always visible)
    const title = document.getElementById('wiz-title');
    const sub = document.getElementById('wiz-subtitle');

    if (stepNum === 2) {
        state.routeStepStage = 'origin';
        renderAccesosStep();
        renderRouteSummary();
        updateRouteStepChrome();
    } else if (stepNum === 3) {
        title.innerText = 'Qué te llevas';
        sub.innerText = 'Añade solo lo importante. Puedes buscar por estancia o por mueble.';
        document.getElementById('step-3-main').classList.remove('hidden');
        document.getElementById('step-3-stairs').classList.add('hidden');
        // Seleccionar dormitorio por defecto al entrar en step 3
        state.currentSectionId = 'dormitorio';
        renderFurnitureTabs(true);
        if (typeof window.switchSidebarTab === 'function') {
            window.switchSidebarTab('tab-summary');
        }
    } else if (stepNum === 4) {
        title.innerText = 'Fecha preferida';
        sub.innerText = 'Elige un día orientativo y te confirmaremos la disponibilidad real.';
    } else if (stepNum === 5) {
        title.innerText = 'Nivel de servicio';
        sub.innerText = 'Compara las opciones y elige la ayuda que necesitas en esta mudanza.';
    } else if (stepNum === 6) {
        title.innerText = 'Tus datos';
        sub.innerText = 'Indica cómo quieres que te contactemos y te enviamos la estimación al instante.';
    } else if (stepNum === 7) {
        title.innerText = 'Tu presupuesto estimado';
        sub.innerText = 'Es un rango orientativo antes de la confirmación final con nuestro equipo.';
    }

    // Toggle sidebar visibility: hidden in steps 4, 5, 6, 7; visible in others
    const wizardBody = document.querySelector('.wizard-body');
    if (wizardBody) {
        const stepsWithoutSidebar = [4, 5, 6, 7];
        const isCompactRouteStep = stepNum === 2;
        wizardBody.classList.toggle('no-sidebar', stepsWithoutSidebar.includes(stepNum) || isCompactRouteStep);
    }
}

// ===========================
// ACCESOS LOGIC (STEP 3)
// ===========================

function renderAccesosStepLegacy() {
    const container = document.getElementById('access-container');
    if (!container) return;

    const routeStats = getRouteStatsText();

    container.innerHTML = `
        <div class="route-step-hero">
                <div class="route-step-hero-head">
                    <div class="route-step-hero-copy">
                        <span class="route-step-eyebrow">Tu ruta</span>
                        <h3>Recogida y entrega</h3>
                    </div>
                </div>

            <div class="route-step-stops">
                <div class="route-step-stop">
                    <span class="route-step-stop-mark">A</span>
                    <div class="route-step-stop-copy">
                        <span class="route-step-stop-label">Recogida</span>
                        <strong id="route-step-origin-lbl">${formatRouteAddress(state.origin, 'Pendiente', 40)}</strong>
                        <span id="route-step-origin-meta">${getAccessSummaryText(state.accesses.originPropType, state.accesses.originFloor, state.accesses.originElevator)}</span>
                    </div>
                </div>

                <div class="route-step-divider" aria-hidden="true">
                    <span></span>
                </div>

                <div class="route-step-stop">
                    <span class="route-step-stop-mark route-step-stop-mark--dest">B</span>
                    <div class="route-step-stop-copy">
                        <span class="route-step-stop-label">Entrega</span>
                        <strong id="route-step-dest-lbl">${formatRouteAddress(state.dest, 'Pendiente', 40)}</strong>
                        <span id="route-step-dest-meta">${getAccessSummaryText(state.accesses.destPropType, state.accesses.destFloor, state.accesses.destElevator)}</span>
                    </div>
                </div>
            </div>

            <div class="route-step-stats">
                <span class="route-step-stat" id="route-step-distance">${routeStats.distance}</span>
                <span class="route-step-stat route-step-stat--soft" id="route-step-time">${routeStats.time}</span>
            </div>
        </div>

        <div class="access-cards-flex">
            <div class="access-card">
                <h4>Origen</h4>
                <div class="input-group mt-2 mb-3">
                    <label>Tipo de inmueble</label>
                    <select onchange="state.accesses.originPropType = this.value; renderRouteSummary(); recalculate();">
                        <option value="Piso/Apartamento" ${state.accesses.originPropType === 'Piso/Apartamento' ? 'selected' : ''}>Piso / Apartamento</option>
                        <option value="Casa/Chalet" ${state.accesses.originPropType === 'Casa/Chalet' ? 'selected' : ''}>Casa / Chalet / Adosado</option>
                        <option value="Oficina/Local" ${state.accesses.originPropType === 'Oficina/Local' ? 'selected' : ''}>Oficina / Local Comercial</option>
                        <option value="Trastero/Guardamuebles" ${state.accesses.originPropType === 'Trastero/Guardamuebles' ? 'selected' : ''}>Trastero / Guardamuebles</option>
                    </select>
                </div>
                <div class="input-group mt-2">
                    <label>¿En qué planta estás?</label>
                    <select onchange="state.accesses.originFloor = parseInt(this.value); renderRouteSummary(); recalculate();">
                        <option value="0" ${state.accesses.originFloor === 0 ? 'selected' : ''}>Bajo / Planta Calle</option>
                        <option value="1" ${state.accesses.originFloor === 1 ? 'selected' : ''}>1ª Planta</option>
                        <option value="2" ${state.accesses.originFloor === 2 ? 'selected' : ''}>2ª Planta</option>
                        <option value="3" ${state.accesses.originFloor === 3 ? 'selected' : ''}>3ª Planta</option>
                        <option value="4" ${state.accesses.originFloor === 4 ? 'selected' : ''}>4ª Planta</option>
                        <option value="5" ${state.accesses.originFloor === 5 ? 'selected' : ''}>5ª Planta o más</option>
                    </select>
                </div>
                <div class="input-group mt-2">
                    <label>¿Hay ascensor?</label>
                    <div class="toggle-group">
                        <button class="toggle-btn ${state.accesses.originElevator ? 'active' : ''}" onclick="setElevator('origin', true)">Sí</button>
                        <button class="toggle-btn ${!state.accesses.originElevator ? 'active' : ''}" onclick="setElevator('origin', false)">No</button>
                    </div>
                </div>
            </div>

            <div class="access-card">
                <h4>Destino</h4>
                <div class="input-group mt-2 mb-3">
                    <label>Tipo de inmueble</label>
                    <select onchange="state.accesses.destPropType = this.value; renderRouteSummary(); recalculate();">
                        <option value="Piso/Apartamento" ${state.accesses.destPropType === 'Piso/Apartamento' ? 'selected' : ''}>Piso / Apartamento</option>
                        <option value="Casa/Chalet" ${state.accesses.destPropType === 'Casa/Chalet' ? 'selected' : ''}>Casa / Chalet / Adosado</option>
                        <option value="Oficina/Local" ${state.accesses.destPropType === 'Oficina/Local' ? 'selected' : ''}>Oficina / Local Comercial</option>
                        <option value="Trastero/Guardamuebles" ${state.accesses.destPropType === 'Trastero/Guardamuebles' ? 'selected' : ''}>Trastero / Guardamuebles</option>
                    </select>
                </div>
                <div class="input-group mt-2">
                    <label>¿A qué planta vas?</label>
                    <select onchange="state.accesses.destFloor = parseInt(this.value); renderRouteSummary(); recalculate();">
                        <option value="0" ${state.accesses.destFloor === 0 ? 'selected' : ''}>Bajo / Planta Calle</option>
                        <option value="1" ${state.accesses.destFloor === 1 ? 'selected' : ''}>1ª Planta</option>
                        <option value="2" ${state.accesses.destFloor === 2 ? 'selected' : ''}>2ª Planta</option>
                        <option value="3" ${state.accesses.destFloor === 3 ? 'selected' : ''}>3ª Planta</option>
                        <option value="4" ${state.accesses.destFloor === 4 ? 'selected' : ''}>4ª Planta</option>
                        <option value="5" ${state.accesses.destFloor === 5 ? 'selected' : ''}>5ª Planta o más</option>
                    </select>
                </div>
                <div class="input-group mt-2">
                    <label>¿Hay ascensor?</label>
                    <div class="toggle-group">
                        <button class="toggle-btn ${state.accesses.destElevator ? 'active' : ''}" onclick="setElevator('dest', true)">Sí</button>
                        <button class="toggle-btn ${!state.accesses.destElevator ? 'active' : ''}" onclick="setElevator('dest', false)">No</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderAccesosStep() {
    const container = document.getElementById('access-container');
    if (!container) return;

    const layer = getRouteStageConfig();
    const propType = layer.propType || '';
    
    // Detailed list of 15 property types
    const propertyOptions = [
        { value: 'Casa 1 hab', label: 'Casa 1 hab' },
        { value: 'Casa 2 hab', label: 'Casa 2 hab' },
        { value: 'Casa 3 hab', label: 'Casa 3 hab' },
        { value: 'Casa 4 hab', label: 'Casa 4 hab' },
        { value: 'Casa 5+ hab', label: 'Casa 5+ hab' },
        { value: 'Piso 1 hab', label: 'Piso 1 hab' },
        { value: 'Piso 2 hab', label: 'Piso 2 hab' },
        { value: 'Piso 3 hab', label: 'Piso 3 hab' },
        { value: 'Piso 4+ hab', label: 'Piso 4+ hab' },
        { value: 'Estudio', label: 'Estudio' },
        { value: 'Piso compartido', label: 'Piso compartido' },
        { value: 'Guardamuebles', label: 'Trastero / Guardamuebles' },
        { value: 'Otro', label: 'Otro / Local' }
    ];

    container.innerHTML = `
        <div class="route-step-shell">
            <aside class="route-step-summary">
                ${getRouteSummaryMarkup('route-step', {
                    className: 'route-summary-card--desktop',
                    eyebrow: 'Tu ruta',
                    title: 'Accesos',
                    description: 'Configura el tipo de inmueble y la planta para un presupuesto exacto.'
                })}
            </aside>

            <div class="access-card route-stage-card">
                <div class="route-stage-card-head">
                    <div class="route-stage-card-copy">
                        <h4>${layer.title}</h4>
                        <strong class="route-stage-address">${formatRouteAddress(layer.address, 'Pendiente', 68)}</strong>
                    </div>
                </div>

                <div class="access-form-grid">
                    <!-- Property Type (Full width) -->
                    <div class="input-group" style="grid-column: span 2;">
                        <label>Tipo de inmueble</label>
                        <select onchange="updatePropertyState('${layer.propertySetter}', this.value)">
                            <option value="" disabled ${!propType ? 'selected' : ''}>Selecciona tipo...</option>
                            
                            <optgroup label="Casas">
                                <option value="Casa 1 hab" ${propType === 'Casa 1 hab' ? 'selected' : ''}>Casa 1 hab</option>
                                <option value="Casa 2 hab" ${propType === 'Casa 2 hab' ? 'selected' : ''}>Casa 2 hab</option>
                                <option value="Casa 3 hab" ${propType === 'Casa 3 hab' ? 'selected' : ''}>Casa 3 hab</option>
                                <option value="Casa 4 hab" ${propType === 'Casa 4 hab' ? 'selected' : ''}>Casa 4 hab</option>
                                <option value="Casa 5+ hab" ${propType === 'Casa 5+ hab' ? 'selected' : ''}>Casa 5+ hab</option>
                            </optgroup>

                            <optgroup label="Pisos">
                                <option value="Piso 1 hab" ${propType === 'Piso 1 hab' ? 'selected' : ''}>Piso 1 hab</option>
                                <option value="Piso 2 hab" ${propType === 'Piso 2 hab' ? 'selected' : ''}>Piso 2 hab</option>
                                <option value="Piso 3 hab" ${propType === 'Piso 3 hab' ? 'selected' : ''}>Piso 3 hab</option>
                                <option value="Piso 4+ hab" ${propType === 'Piso 4+ hab' ? 'selected' : ''}>Piso 4+ hab</option>
                                <option value="Estudio" ${propType === 'Estudio' ? 'selected' : ''}>Estudio</option>
                                <option value="Piso compartido" ${propType === 'Piso compartido' ? 'selected' : ''}>Piso compartido</option>
                            </optgroup>

                            <optgroup label="Otros">
                                <option value="Guardamuebles" ${propType === 'Guardamuebles' ? 'selected' : ''}>Trastero / Guardamuebles</option>
                                <option value="Otro" ${propType === 'Otro' ? 'selected' : ''}>Otro / Local</option>
                            </optgroup>
                        </select>
                    </div>

                    <!-- Floor Selection (Always visible) -->
                    <div class="input-group">
                        <label>${layer.floorQuestion}</label>
                        <select onchange="state.accesses.${layer.floorSetter} = parseInt(this.value, 10); renderAccesosStep(); renderRouteSummary(); recalculate();">
                            <option value="0" ${layer.floor === 0 ? 'selected' : ''}>Bajo / Planta calle</option>
                            <option value="1" ${layer.floor === 1 ? 'selected' : ''}>1ª planta</option>
                            <option value="2" ${layer.floor === 2 ? 'selected' : ''}>2ª planta</option>
                            <option value="3" ${layer.floor === 3 ? 'selected' : ''}>3ª planta</option>
                            <option value="4" ${layer.floor === 4 ? 'selected' : ''}>4ª planta</option>
                            <option value="5" ${layer.floor === 5 ? 'selected' : ''}>5ª planta o más</option>
                        </select>
                    </div>

                    <!-- Elevator Toggle (Always visible) -->
                    <div class="input-group">
                        <label>¿Tiene ascensor?</label>
                        <div class="toggle-group" style="min-height: 52px;">
                            <button class="toggle-btn ${layer.elevator ? 'active' : ''}" onclick="setElevator('${layer.elevatorSetter}', true)">Si</button>
                            <button class="toggle-btn ${!layer.elevator ? 'active' : ''}" onclick="setElevator('${layer.elevatorSetter}', false)">No</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    renderMobileRouteSheet();
}

function updatePropertyState(setter, value) {
    state.accesses[setter] = value;
    
    // Intelligent defaults for different property types
    const lowerVal = value.toLowerCase();
    const floorSetter = setter.replace('PropType', 'Floor');
    const elevSetter = setter.replace('PropType', '') + 'Elevator'; // originElevator or destElevator
    
    if (lowerVal.includes('casa')) {
        // Houses are usually ground floor & no elevator
        state.accesses[floorSetter] = 0;
        state.accesses[elevSetter] = false;
    } else if (lowerVal.includes('piso') || lowerVal.includes('estudio')) {
        // Apartments & Studios usually have an elevator
        state.accesses[elevSetter] = true;
        
        // If it was 0 (Bajo), set to 1 for pisos by default as a helper
        if (state.accesses[floorSetter] === 0) {
            state.accesses[floorSetter] = 1;
        }
    }
    
    renderAccesosStep();
    renderRouteSummary();
    recalculate();
}

// ===========================
// STAIRS / VOLUMINOUS LOGIC
// ===========================

function showInventoryStairsView() {
    let hasAnyItems = false;
    furnitureConfig.sections.forEach(s => {
        s.items.forEach(i => {
            if ((state.inventory[i.id] || 0) > 0) hasAnyItems = true;
        });
    });

    if (!hasAnyItems) {
        goToWizardStep(4);
        return;
    }

    // Skip popup if no elevator is selected on either side
    const hasElevator = state.accesses.originElevator || state.accesses.destElevator;
    if (!hasElevator) {
        goToWizardStep(4);
        return;
    }

    document.getElementById('btn-to-step4').disabled = false;

    // Open popup
    const popup = document.getElementById('stairs-popup');
    if (!popup.dataset.overlayListener) {
        popup.dataset.overlayListener = '1';
        popup.addEventListener('click', (e) => {
            if (e.target === popup) hideInventoryStairsView();
        });
    }
    popup.classList.remove('hidden');
    requestAnimationFrame(() => popup.classList.add('active'));

    renderInventoryStairs();
}

function hideInventoryStairsView() {
    const popup = document.getElementById('stairs-popup');
    popup.classList.remove('active');
    setTimeout(() => popup.classList.add('hidden'), 280);
}

function showAllAccessItems() {
    state.accessShowAllItems = true;
    renderInventoryStairs();
}

function hideAllAccessItems() {
    state.accessShowAllItems = false;
    renderInventoryStairs();
}

function renderInventoryStairs() {
    const container = document.getElementById('inventory-stairs-container');
    if (!container) return;

    let itemsForStairsHtml = '';
    const selectedItems = [];

    furnitureConfig.sections.forEach(section => {
        section.items.forEach(item => {
            const qty = state.inventory[item.id] || 0;
            if (qty > 0) {
                if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                    state.itemDimensions[item.id].forEach((dim, idx) => {
                        selectedItems.push({
                            id: item.id,
                            dimIdx: idx,
                            name: item.name,
                            label: dim.label,
                            section: section.name,
                            isVoluminous: item.isVoluminous
                        });
                    });
                } else {
                    for (let i = 0; i < qty; i++) {
                        selectedItems.push({
                            id: item.id,
                            dimIdx: i,
                            name: item.name,
                            label: 'Estándar',
                            section: section.name,
                            isVoluminous: item.isVoluminous
                        });
                    }
                }
            }
        });
    });

    if (selectedItems.length > 0) {
        const descEl = document.getElementById('stairs-popup-desc');
        if (descEl) descEl.textContent = 'Marca los artículos que NO cabrán en el ascensor (tendrán que bajar o subir por las escaleras):';

        // Group by room
        const groupedBySection = {};
        selectedItems.forEach(item => {
            if (!groupedBySection[item.section]) groupedBySection[item.section] = [];
            groupedBySection[item.section].push(item);
        });

        for (const [sectionName, items] of Object.entries(groupedBySection)) {
            itemsForStairsHtml += `<div class="stair-section-block">`;
            itemsForStairsHtml += `<h5 class="stair-section-title">${sectionName}</h5>`;
            itemsForStairsHtml += `<div class="stair-items-grid">`;
            items.forEach(item => {
                const key = `${item.id}_${item.dimIdx}`;
                const isSelected = state.accesses.stairItems[key] ? 'selected' : '';
                const cleanName = getCleanItemName(item.name);
                
                itemsForStairsHtml += `
                    <button class="stair-item-check ${isSelected}" onclick="toggleStairItem('${key}', this)">
                        <div class="stair-item-content">
                            <span class="stair-item-name">${cleanName}</span>
                            <span class="stair-item-dim">${item.label} ${item.isVoluminous ? '<span class="vol-badge">Voluminoso</span>' : ''}</span>
                        </div>
                        <span class="stair-item-arrow">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </span>
                    </button>
                `;
            });
            itemsForStairsHtml += `</div>`;
            itemsForStairsHtml += `</div>`;
        }
    } else {
        itemsForStairsHtml += `<p class="stair-info-msg" style="color:var(--text-secondary)">No tienes muebles en tu inventario. Puedes continuar.</p>`;
    }

    container.innerHTML = `<div class="stair-items-section">${itemsForStairsHtml}</div>`;
}

function setElevator(type, val) {
    if (type === 'origin') state.accesses.originElevator = val;
    else state.accesses.destElevator = val;
    renderAccesosStep();
    renderRouteSummary();
    recalculate();
}

function toggleStairItem(key, el) {
    const isSelected = el.classList.contains('selected');
    if (isSelected) {
        delete state.accesses.stairItems[key];
        el.classList.remove('selected');
    } else {
        state.accesses.stairItems[key] = true;
        el.classList.add('selected');
    }
    recalculate();
}



// ===========================
// PLAN SELECTION
// ===========================

function selectPlan(plan) {
    resetEsencialCard();

    document.querySelectorAll('.plan-card').forEach(card => card.classList.remove('active'));
    const selectedCard = document.getElementById(`plan-${plan}`);

    if (plan === 'esencial') {
        state.plan = plan;
        if (selectedCard) selectedCard.classList.add('active');
        showEsencialBack();
        return;
    }

    state.plan = plan;
    if (selectedCard) selectedCard.classList.add('active');
    document.getElementById('btn-footer-next').disabled = false;
}

function showEsencialBack() {
    const card = document.getElementById('plan-esencial');
    if (!card) return;
    const front = card.querySelector('.plan-card-front');
    const back = card.querySelector('.plan-card-back');
    if (front) front.classList.add('hidden');
    if (back) back.classList.remove('hidden');
    document.getElementById('btn-footer-next').disabled = true;
}

function selectEsencialVariant(variant) {
    state.plan = 'esencial';
    state.planVariant = variant;

    document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('active'));
    const card = document.getElementById('plan-esencial');
    if (card) card.classList.add('active');

    card.querySelectorAll('.plan-variant-btn').forEach(btn => btn.classList.remove('selected'));
    const btns = card.querySelectorAll('.plan-variant-btn');
    const idx = variant === 'pie_calle' ? 0 : 1;
    if (btns[idx]) btns[idx].classList.add('selected');

    document.getElementById('btn-footer-next').disabled = false;
}

function resetEsencialCard() {
    const card = document.getElementById('plan-esencial');
    if (!card) return;
    const front = card.querySelector('.plan-card-front');
    const back = card.querySelector('.plan-card-back');
    if (front) front.classList.remove('hidden');
    if (back) back.classList.add('hidden');
    card.querySelectorAll('.plan-variant-btn').forEach(btn => btn.classList.remove('selected'));
}

// ===========================
// PLAN CAROUSEL (MOBILE DOTS)
// ===========================

(function initPlanCarousel() {
    const container = document.getElementById('plan-cards-container');
    if (!container) return;

    function scrollToEstandar() {
        if (window.innerWidth > 767) return;
        const cards = container.querySelectorAll('.plan-card');
        if (cards[1]) {
            setTimeout(() => {
                cards[1].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }, 150);
        }
    }

    const observer = new MutationObserver(() => {
        const step5 = document.getElementById('step-5');
        if (step5 && step5.classList.contains('active') && !step5.classList.contains('hidden')) {
            scrollToEstandar();
        }
    });
    const step5 = document.getElementById('step-5');
    if (step5) observer.observe(step5, { attributes: true, attributeFilter: ['class'] });
})();

// ===========================
// BUDGET REVEAL (STEP 6 → 7)
// ===========================

function validateAndShowBudget() {
    const nameEl = document.getElementById('lead-name');
    const emailEl = document.getElementById('lead-email');
    const phoneEl = document.getElementById('lead-phone');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const phone = phoneEl.value.trim();

    // Reset error states
    [nameEl, emailEl, phoneEl].forEach(el => el.classList.remove('input-error', 'animate-shake'));

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\s-]{9,}$/;

    if (!name) { nameEl.classList.add('input-error', 'animate-shake'); isValid = false; }
    if (!email || !emailRegex.test(email)) { emailEl.classList.add('input-error', 'animate-shake'); isValid = false; }
    if (!phone || !phoneRegex.test(phone)) { phoneEl.classList.add('input-error', 'animate-shake'); isValid = false; }

    if (!isValid) {
        setTimeout(() => [nameEl, emailEl, phoneEl].forEach(el => el.classList.remove('animate-shake')), 500);
        return;
    }

    // Hide current footer so it doesn't float above the loading overlay
    showWizardFooter(null);

    // Show loading overlay
    const overlay = document.getElementById('budget-loading-overlay');
    overlay.classList.remove('hidden');
    overlay.offsetHeight; // force reflow so transition fires
    overlay.classList.add('visible');

    // After animation delay, reveal step-7
    setTimeout(() => {
        try {
            renderStep6Summary();

            document.querySelectorAll('.step-content').forEach(el => {
                el.classList.add('hidden');
                el.classList.remove('active', 'step-entering');
                el.style.opacity = '';
                el.style.transform = '';
                el.style.transition = '';
            });

            // Activate budget-mode to hide header/progress
            const wizardContainer = document.querySelector('.wizard-container');
            if (wizardContainer) wizardContainer.classList.add('budget-mode');

            showNewStep(7);
        } catch (e) {
            console.error('Error rendering budget summary:', e);
            // Even if it fails, we MUST hide the overlay so the user isn't stuck
        } finally {
            overlay.classList.remove('visible');
            overlay.classList.add('fade-out');
            setTimeout(() => {
                overlay.classList.add('hidden');
                overlay.classList.remove('fade-out');
            }, 450);
        }
    }, 2700);
}

// ===========================
// MAP
// ===========================

function setMapInteractionEnabled(enabled) {
    if (!map) return;

    const action = enabled ? 'enable' : 'disable';
    map.dragging[action]();
    map.touchZoom[action]();
    map.scrollWheelZoom[action]();
    map.doubleClickZoom[action]();
    map.boxZoom[action]();
    if (map.keyboard && typeof map.keyboard[action] === 'function') {
        map.keyboard[action]();
    }
}

function initMap() {
    if (!map) {
        map = L.map('map', {
            zoomControl: false,
            attributionControl: false,
            scrollWheelZoom: false,
            dragging: false,
            touchZoom: false,
            doubleClickZoom: false,
            boxZoom: false,
            keyboard: false
        }).setView([39.8228, -0.2225], 8);
        const tiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png');
        tiles.addTo(map);
        tiles.on('load', () => {
            // hide loader when base tiles have loaded
            hideWizardLoader();
        });
        // Apply Lab filters on first load
        setTimeout(applyMapLabFilters, 50);
    } else {
        setTimeout(() => {
            map.invalidateSize();
            hideWizardLoader();
        }, 100);
    }

    if (!isOnboarding && state.origin && state.dest && state.dest !== 'Pendiente') {
        geocodeAndDrawRoute(state.origin, state.dest);
    } else if (!isOnboarding && state.origin) {
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(state.origin)}&limit=1`)
            .then(r => r.json())
            .then(data => {
                if (data.length > 0) {
                    map.setView([data[0].lat, data[0].lon], 9);
                }
            }).catch(e => console.error(e));
    }

    // Attach ResizeObserver to robustly handle container size changes (like mobile to desktop)
    if (!window._mapResizeObserverAdded) {
        const mapContainer = document.getElementById('map');
        if (mapContainer && window.ResizeObserver) {
            const observer = new ResizeObserver(() => {
                if (map) {
                    map.invalidateSize();
                    if (typeof manualRouteLine !== 'undefined' && manualRouteLine && typeof isOnboarding !== 'undefined' && !isOnboarding) {
                        map.fitBounds(manualRouteLine.getBounds(), { padding: [20, 20], maxZoom: 16 });
                    }
                }
            });
            observer.observe(mapContainer);
            window._mapResizeObserverAdded = true;
        }
    }
}

// ===========================
// SIDEBAR TABS
// ===========================

window.switchSidebarTab = function (tabId) {
    // Determine buttons and content areas
    const buttons = document.querySelectorAll('.sidebar-tab-btn');
    const contents = document.querySelectorAll('.sidebar-tab-content');

    // Reset standard state
    buttons.forEach(btn => btn.classList.remove('active'));
    contents.forEach(content => {
        content.classList.remove('active');
        content.classList.add('hidden');
    });

    // Activate selected button and content
    const targetBtn = document.getElementById(`btn-${tabId}`);
    const targetContent = document.getElementById(tabId);

    if (targetBtn) targetBtn.classList.add('active');
    if (targetContent) {
        targetContent.classList.add('active');
        targetContent.classList.remove('hidden');
    }

    // Force map repaint if switching to the map tab
    if (tabId === 'tab-map' && typeof map !== 'undefined' && map !== null) {
        setTimeout(() => map.invalidateSize(), 150);
    }
}

// INTERACTIVE MAP ONBOARDING
// ===========================

let onboardingStep = 'origin'; // 'origin' | 'dest'
let isOnboarding = false;

function startMapOnboarding() {
    onboardingStep = 'origin';
    isOnboarding = true;
    const container = document.querySelector('.wizard-container');
    container.classList.add('map-focus-mode');

    // Disable map interaction during fullscreen onboarding
    if (map) {
        map.dragging.disable();
        map.touchZoom.disable();
        map.scrollWheelZoom.disable();
        map.doubleClickZoom.disable();
        map.boxZoom.disable();
    }

    // Hide wizard footer bars during map mode
    showWizardFooter(null);

    // Hide any existing route/markers to prevent duplicated icons when returning to Step 2
    if (typeof markerA !== 'undefined' && markerA) { map.removeLayer(markerA); }
    if (typeof markerB !== 'undefined' && markerB) { map.removeLayer(markerB); }
    if (typeof routeLine !== 'undefined' && routeLine) { map.removeLayer(routeLine); }
    if (typeof routingControl !== 'undefined' && routingControl) { map.removeControl(routingControl); }
    markerA = null;
    markerB = null;
    routeLine = null;
    routingControl = null;

    // Force map to recalculate boundaries now that it's full-screen
    // Use multiple timeouts to catch CSS transitions
    setTimeout(() => { if (map) map.invalidateSize(); }, 50);
    setTimeout(() => { if (map) map.invalidateSize(); }, 300);
    setTimeout(() => { if (map) map.invalidateSize(); }, 800);

    const overlay = document.getElementById('map-onboarding');
    overlay.classList.remove('hidden');

    renderAccessOnboarding('origin');

    // Signal loader that onboarding UI is ready (Signal #2)
    hideWizardLoader();
}

let currentPopupIcons = [];

function renderAccessOnboarding(pointType) {
    currentPopupIcons = [];

    const title = pointType === 'origin' ? 'Punto de Origen' : 'Punto de Destino';
    const address = pointType === 'origin' ? state.origin : state.dest;
    const shortAddr = address.split(',')[0];

    // Remove old properties defaults reading, we build a fresh step-by-step UI
    const popupContent = `
        <div class="marker-popup-card text-center">
            <div class="popup-header-row">
                <h3>${title}</h3>
            </div>
            <p class="popup-addr">${shortAddr}</p>
            <div class="popup-summary-icons justify-center mb-4" id="popup-summary-${pointType}"></div>
            
            <div class="popup-form popup-steps-container">
                <!-- STEP 1: Tipo de inmueble -->
                <div class="popup-step" id="popup-step-1">
                    <label class="step-label">¿Qué tipo de inmueble es?</label>
                    <div class="prop-type-grid">
                        <button class="prop-type-btn" onclick="selectPopupOption('${pointType}', 1, 'type', 'Piso/Apartamento')">
                            <i class="fi fi-rr-building"></i><span>Piso</span>
                        </button>
                        <button class="prop-type-btn" onclick="selectPopupOption('${pointType}', 1, 'type', 'Casa/Chalet')">
                            <i class="fi fi-rr-home"></i><span>Casa</span>
                        </button>
                        <button class="prop-type-btn" onclick="selectPopupOption('${pointType}', 1, 'type', 'Oficina/Local')">
                            <i class="fi fi-rr-briefcase"></i><span>Oficina</span>
                        </button>
                        <button class="prop-type-btn" onclick="selectPopupOption('${pointType}', 1, 'type', 'Trastero/Guardamuebles')">
                            <i class="fi fi-rr-box"></i><span>Trastero</span>
                        </button>
                    </div>
                </div>

                <!-- STEP 2: Planta -->
                <div class="popup-step hidden" id="popup-step-2">
                    <label class="step-label">¿En qué planta está?</label>
                    <div class="floor-grid fade-in">
                        <button class="floor-btn" onclick="selectPopupOption('${pointType}', 2, 'floor', '0')">Bajo</button>
                        ${[1, 2, 3, 4, 5, 6].map(f => `<button class="floor-btn" onclick="selectPopupOption('${pointType}', 2, 'floor', '${f}')">${f}º</button>`).join('')}
                        <button class="floor-btn" onclick="selectPopupOption('${pointType}', 2, 'floor', '11')">+7</button>
                    </div>
                </div>

                <!-- STEP 3: Ascensor -->
                <div class="popup-step hidden" id="popup-step-3">
                    <label class="step-label">¿Tiene ascensor?</label>
                    <div class="toggle-group mb-3 fade-in">
                        <button class="toggle-btn" onclick="selectPopupOption('${pointType}', 3, 'elevator', true)">Sí</button>
                        <button class="toggle-btn" onclick="selectPopupOption('${pointType}', 3, 'elevator', false)">No</button>
                    </div>
                    
                    <button class="btn btn-primary btn-large popup-confirm-btn hidden fade-in" id="popup-confirm-${pointType}" onclick="${pointType === 'origin' ? 'nextOnboardingStep()' : 'finishOnboarding()'}">
                        Confirmar y continuar ${UI_ICONS.arrowRight}
                    </button>
                </div>
            </div>
        </div>
    `;

    // Hide the old overlay
    const overlay = document.getElementById('map-onboarding');
    if (overlay) overlay.classList.add('hidden');

    // Focus map, create marker, and open popup - all in one async flow
    focusMapOnPoint(address, pointType, popupContent, pointType === 'origin');
}

function selectPopupOption(pointType, step, field, value) {
    // 1. Update state
    if (pointType === 'origin') {
        if (field === 'type') state.accesses.originPropType = value;
        if (field === 'floor') state.accesses.originFloor = parseInt(value);
        if (field === 'elevator') state.accesses.originElevator = value === 'true' || value === true;
    } else {
        if (field === 'type') state.accesses.destPropType = value;
        if (field === 'floor') state.accesses.destFloor = parseInt(value);
        if (field === 'elevator') state.accesses.destElevator = value === 'true' || value === true;
    }

    // 2. Add icon to header
    let summaryHtml = '';
    const iconContainer = document.getElementById(`popup-summary-${pointType}`);

    if (step === 1) {
        let iconClass = 'fi-rr-building';
        if (value === 'Casa/Chalet') iconClass = 'fi-rr-home';
        if (value === 'Oficina/Local') iconClass = 'fi-rr-briefcase';
        if (value === 'Trastero/Guardamuebles') iconClass = 'fi-rr-box';

        summaryHtml = `<i class="fi ${iconClass} step-icon-done" title="${value}"></i>`;
        currentPopupIcons = [summaryHtml];

        document.getElementById('popup-step-1').classList.add('hidden');
        document.getElementById('popup-step-2').classList.remove('hidden');

    } else if (step === 2) {
        const displayVal = parseInt(value) === 0 ? 'Bj' : value;
        summaryHtml = `<span class="floor-badge step-icon-done"><i class="fi fi-rr-stairs"></i> ${displayVal}</span>`;
        if (currentPopupIcons.length > 1) currentPopupIcons = currentPopupIcons.slice(0, 1);
        currentPopupIcons.push(summaryHtml);

        // Hide step 2, show step 3 only if it's not a Trastero/Casa maybe?
        // Keep it simple and show step 3 always
        document.getElementById('popup-step-2').classList.add('hidden');
        document.getElementById('popup-step-3').classList.remove('hidden');

    } else if (step === 3) {
        const hasElevator = value === 'true' || value === true;

        if (currentPopupIcons.length > 2) currentPopupIcons = currentPopupIcons.slice(0, 2);

        if (hasElevator) {
            summaryHtml = `<i class="fi fi-rr-elevator step-icon-done text-green"></i>`;
            currentPopupIcons.push(summaryHtml);
        }

        const toggles = document.getElementById('popup-step-3').querySelectorAll('.toggle-btn');
        toggles[0].classList.toggle('active', hasElevator);
        toggles[1].classList.toggle('active', !hasElevator);
        document.getElementById(`popup-confirm-${pointType}`).classList.remove('hidden');
    }

    if (iconContainer) iconContainer.innerHTML = currentPopupIcons.join('');

    renderRouteSummary();
}

let onboardingMarker = null;

function focusMapOnPoint(address, pointType, popupContent, instant) {
    if (!map) return;
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`)
        .then(r => r.json())
        .then(data => {
            if (data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lon = parseFloat(data[0].lon);
                const markerPos = L.latLng(lat, lon);

                const mapContainer = document.getElementById('map');
                const containerH = mapContainer ? mapContainer.offsetHeight : 600;
                const pixelShift = Math.round(containerH * 0.25);

                // Helper: place marker, bind tooltip, center view
                const placeAndCenter = (animated) => {
                    // Remove previous onboarding marker
                    if (onboardingMarker) {
                        map.removeLayer(onboardingMarker);
                        onboardingMarker = null;
                    }

                    // Create marker at geocoded position (Big size for onboarding)
                    const letter = pointType === 'origin' ? 'A' : 'B';
                    onboardingMarker = L.marker(markerPos, { icon: createLetterMarkerIcon(letter, true) }).addTo(map);

                    // Bind popup
                    if (popupContent) {
                        onboardingMarker.bindTooltip(popupContent, {
                            className: 'onboarding-popup',
                            direction: 'bottom',
                            permanent: true,
                            interactive: true,
                            offset: [0, 5],
                            opacity: 1
                        });
                        onboardingMarker.openTooltip();
                    }

                    if (animated) {
                        // Fly to a point SOUTH of marker so marker appears above center
                        // panBy([0, +px]) moves viewport south, so we subtract lat
                        const degreesPerPixel = 360 / (Math.pow(2, 15) * 256);
                        const offsetLat = lat - (pixelShift * degreesPerPixel);
                        map.flyTo([offsetLat, lon], 15, { duration: 1.8, easeLinearity: 0.15 });
                    } else {
                        // Origin: use panBy (proven to work correctly)
                        map.setView([lat, lon], 15, { animate: false });
                        setTimeout(() => map.panBy([0, pixelShift], { animate: false }), 10);
                    }
                };

                if (instant) {
                    // First point (origin): no transition
                    placeAndCenter(false);
                } else {
                    // Transition A → B: simple flyTo like Google Maps
                    placeAndCenter(true);
                }
            }
        });
}

function nextOnboardingStep() {
    onboardingStep = 'dest';

    // Convert onboarding marker into stable markerA before switching to dest
    if (onboardingMarker) {
        onboardingMarker.closeTooltip();
        const latLng = onboardingMarker.getLatLng();
        map.removeLayer(onboardingMarker);
        onboardingMarker = null;

        if (markerA) map.removeLayer(markerA);
        markerA = L.marker(latLng, { icon: createLetterMarkerIcon('A', false) }).addTo(map);
    }

    renderAccessOnboarding('dest');
}

function finishOnboarding() {
    isOnboarding = false;
    const container = document.querySelector('.wizard-container');

    // Convert onboarding marker to stable markerB
    if (onboardingMarker) {
        onboardingMarker.closeTooltip();
        const latLng = onboardingMarker.getLatLng();
        map.removeLayer(onboardingMarker);
        onboardingMarker = null;

        if (markerB) map.removeLayer(markerB);
        markerB = L.marker(latLng, { icon: createLetterMarkerIcon('B', false) }).addTo(map);
    }

    const overlay = document.getElementById('map-onboarding');
    overlay.classList.add('hidden');

    // Trigger route drawing immediately so it preloads without popping in later
    if (state.origin && state.dest && state.dest !== 'Pendiente') {
        geocodeAndDrawRoute(state.origin, state.dest);
    }

    // Transition: fade out map fullscreen → reveal wizard
    container.style.transition = 'opacity 0.3s ease';
    container.style.opacity = '0';

    setTimeout(() => {
        // Remove fullscreen mode
        container.classList.remove('map-focus-mode');

        // Enable map interaction for mini sidebar view
        if (map) {
            map.dragging.enable();
            map.touchZoom.enable();
            map.scrollWheelZoom.enable();
            map.doubleClickZoom.enable();
            map.boxZoom.enable();
        }

        // Jump to inventory step (step 3)
        goToWizardStep(3);

        // Fade wizard in
        requestAnimationFrame(() => {
            container.style.opacity = '1';
        });

        // Force map refresh to standard size, then fit route bounds to new mini layout
        setTimeout(() => { if (map) map.invalidateSize(); }, 50);
        setTimeout(() => { if (map) map.invalidateSize(); }, 100);
        setTimeout(() => {
            if (map) {
                map.invalidateSize();
                if (manualRouteLine && !isOnboarding) {
                    map.fitBounds(manualRouteLine.getBounds(), { padding: [20, 20], maxZoom: 16 });
                }
            }
        }, 200);

        // Clean up transition
        setTimeout(() => {
            container.style.transition = '';
        }, 400);
    }, 300);
}

function renderRouteSummary() {
    const routeStats = getRouteStatsText();
    renderMobileRouteSheet();

    // Labels
    const oLbl = document.getElementById('sum-origin-lbl');
    const dLbl = document.getElementById('sum-dest-lbl');
    if (oLbl) oLbl.innerText = formatRouteAddress(state.origin, 'Pendiente', 24);
    if (dLbl) dLbl.innerText = formatRouteAddress(state.dest, 'Pendiente', 24);

    // Property Types
    const oTypeIcon = document.getElementById('sum-type-icon');
    const dTypeIcon = document.getElementById('sum-type-dest-icon');

    function getPropIcon(type) {
        if (!type || type === 'Pendiente') return 'fi fi-rr-home';
        const t = type.toLowerCase();
        if (t.includes('piso') || t.includes('apartamento')) return 'fi fi-rr-building';
        if (t.includes('casa') || t.includes('chalet')) return 'fi fi-rr-home';
        if (t.includes('oficina') || t.includes('local')) return 'fi fi-rr-briefcase';
        if (t.includes('trastero') || t.includes('garaje')) return 'fi fi-rr-garage';
        return 'fi fi-rr-home'; // default
    }

    if (oTypeIcon) oTypeIcon.className = getPropIcon(state.accesses.originPropType);
    if (dTypeIcon) dTypeIcon.className = getPropIcon(state.accesses.destPropType);

    // Floors
    updateFloorBadge('sum-origin-floor', 'sum-origin-floor-box', state.accesses.originFloor, 'sum-origin-elev-box', state.accesses.originElevator);
    updateFloorBadge('sum-dest-floor', 'sum-dest-floor-box', state.accesses.destFloor, 'sum-dest-elev-box', state.accesses.destElevator);

    const routeDistancePill = document.getElementById('route-distance-pill');
    const routeTimePill = document.getElementById('route-time-pill');

    ['route-step', 'route-sheet'].forEach(prefix => {
        const routeOriginStep = document.getElementById(`${prefix}-origin-lbl`);
        const routeDestStep = document.getElementById(`${prefix}-dest-lbl`);
        const routeOriginMeta = document.getElementById(`${prefix}-origin-meta`);
        const routeDestMeta = document.getElementById(`${prefix}-dest-meta`);
        const routeStepDistance = document.getElementById(`${prefix}-distance`);
        const routeStepTime = document.getElementById(`${prefix}-time`);

        if (routeOriginStep) routeOriginStep.innerText = formatRouteAddress(state.origin, 'Pendiente', 40);
        if (routeDestStep) routeDestStep.innerText = formatRouteAddress(state.dest, 'Pendiente', 40);
        if (routeOriginMeta) routeOriginMeta.innerText = getAccessSummaryText(state.accesses.originPropType, state.accesses.originFloor, state.accesses.originElevator);
        if (routeDestMeta) routeDestMeta.innerText = getAccessSummaryText(state.accesses.destPropType, state.accesses.destFloor, state.accesses.destElevator);
        if (routeStepDistance) routeStepDistance.innerText = routeStats.distance;
        if (routeStepTime) routeStepTime.innerText = routeStats.time;
    });

    if (routeDistancePill) routeDistancePill.innerText = routeStats.distance;
    if (routeTimePill) routeTimePill.innerText = routeStats.time;
}

function updateFloorBadge(valId, boxId, floorVal, elevBoxId, hasElevator) {
    const valEl = document.getElementById(valId);
    const boxEl = document.getElementById(boxId);
    const elevBox = document.getElementById(elevBoxId);

    if (valEl && boxEl) {
        if (floorVal === 0) {
            boxEl.classList.add('hidden');
        } else {
            boxEl.classList.remove('hidden');
            valEl.innerText = floorVal + 'ª';
        }
    }

    if (elevBox) {
        if (floorVal === 0) {
            elevBox.classList.add('hidden');
            elevBox.classList.remove('no-elevator');
        } else {
            if (!hasElevator) {
                elevBox.classList.remove('hidden');
                elevBox.classList.add('no-elevator');
            } else {
                elevBox.classList.remove('hidden', 'no-elevator');
            }
        }
    }
}

function geocodeAndDrawRoute(originStr, destStr) {
    const statsPill = document.getElementById('map-stats');
    state.routeStats.km = null;
    state.routeStats.durationMinutes = null;
    state.routeStats.durationLabel = '';
    state.routeStats.loading = true;
    renderRouteSummary();

    if (statsPill) {
        statsPill.innerText = "Calculando ruta...";
        statsPill.classList.remove('hidden');
    }

    Promise.all([
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(originStr)}&limit=1`).then(r => r.json()),
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destStr)}&limit=1`).then(r => r.json())
    ]).then(([originData, destData]) => {
        if (originData.length > 0 && destData.length > 0) {
            const originLatLng = L.latLng(originData[0].lat, originData[0].lon);
            const destLatLng = L.latLng(destData[0].lat, destData[0].lon);

            if (!routingControl) {
                routingControl = L.Routing.control({
                    waypoints: [],
                    routeWhileDragging: false,
                    show: false,
                    addWaypoints: false,
                    createMarker: function () { return null; },
                    fitSelectedRoutes: !isOnboarding,
                    // Return empty layer — we draw our own line manually in routesfound
                    routeLine: function () { return L.layerGroup(); }
                }).addTo(map);

                routingControl.on('routesfound', function (e) {
                    // once route is calculated we also remove loader (if still visible)
                    hideWizardLoader();
                    const statsPill = document.getElementById('map-stats');
                    if (!statsPill) return;
                    const routes = e.routes;
                    if (routes && routes.length > 0) {
                        const coords = routes[0].coordinates;

                        // MANUAL RENDERING: For a clean, snapped-to-road line without extensions
                        if (manualRouteLine) map.removeLayer(manualRouteLine);
                        manualRouteLine = L.polyline(coords, {
                            color: '#4b453a',
                            weight: 5,
                            opacity: 0.85,
                            lineCap: 'butt',
                            lineJoin: 'round'
                        }).addTo(map);

                        // Fit map bounds to the new route
                        if (!isOnboarding) {
                            map.fitBounds(manualRouteLine.getBounds(), {
                                padding: [20, 20],
                                maxZoom: 16
                            });
                        }

                        // Remove old markers right before placing the snapped new ones to prevent flicker
                        if (markerA) { map.removeLayer(markerA); markerA = null; }
                        if (markerB) { map.removeLayer(markerB); markerB = null; }

                        // Snapped Markers — only create when NOT in onboarding (onboarding has its own markers)
                        if (!isOnboarding && coords.length > 0) {
                            markerA = L.marker(coords[0], { icon: createLetterMarkerIcon('A', false) }).addTo(map);
                            markerB = L.marker(coords[coords.length - 1], { icon: createLetterMarkerIcon('B', false) }).addTo(map);
                        }

                        const summary = routes[0].summary;
                        const km = (summary.totalDistance / 1000).toFixed(1);
                        const totalSeconds = summary.totalTime;
                        const hours = Math.floor(totalSeconds / 3600);
                        const minutes = Math.floor((totalSeconds % 3600) / 60);
                        let timeStr = "";
                        if (hours > 0) timeStr += `${hours}h `;
                        timeStr += `${minutes}min`;
                        statsPill.innerText = `${km} km • ${timeStr}`;
                        statsPill.classList.remove('hidden');
                    }
                });

                setTimeout(() => {
                    const routingContainer = document.querySelector('.leaflet-routing-container');
                    if (routingContainer) routingContainer.style.display = 'none';
                }, 100);
            }

            if (routingControl) {
                routingControl.options.fitSelectedRoutes = !isOnboarding;
                routingControl.setWaypoints([originLatLng, destLatLng]);
            }
        } else {
            syncRouteStatsFromText('');
            if (statsPill) statsPill.classList.add('hidden');
        }
    }).catch(err => {
        console.error("Geocoding error", err);
        syncRouteStatsFromText('');
        if (statsPill) statsPill.classList.add('hidden');
    });
}

/** MAP LAB: Ultimate Aesthetic Control (V3) **/
let mapLabState = {
    // Surgical Colors
    streets: '#7d5912',
    land: '#ffffff',
    icons: '#4b453a',
    // Artistic Filters
    grayscale: 1,
    sepia: 0.6,
    saturate: 10,
    huerotate: 58,
    invert: 0,
    contrast: 3,
    brightness: 2
};

function updateMapTiles(type) {
    if (!map) return;
    map.eachLayer(layer => {
        if (layer instanceof L.TileLayer) map.removeLayer(layer);
    });
    const url = `https://{s}.basemaps.cartocdn.com/${type}/{z}/{x}/{y}{r}.png`;
    L.tileLayer(url).addTo(map);
}

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return { r, g, b };
}

function applyMapLabFilters() {
    const { streets, land, icons, grayscale, sepia, saturate, huerotate, invert, contrast, brightness } = mapLabState;
    const c1 = hexToRgb(streets);
    const c2 = hexToRgb(land);

    // Dynamic Duotone Matrix
    const dr = c2.r - c1.r;
    const dg = c2.g - c1.g;
    const db = c2.b - c1.b;

    const matrix = `
        ${dr * 0.2126} ${dr * 0.7152} ${dr * 0.0722} 0 ${c1.r}
        ${dg * 0.2126} ${dg * 0.7152} ${dg * 0.0722} 0 ${c1.g}
        ${db * 0.2126} ${db * 0.7152} ${db * 0.0722} 0 ${c1.b}
        0 0 0 1 0
    `.trim().replace(/\s+/g, ' ');

    const matrixEl = document.getElementById('duotone-matrix');
    if (matrixEl) matrixEl.setAttribute('values', matrix);

    // Sync Icon Color Variable
    document.documentElement.style.setProperty('--marker-color', icons);

    // Filter Chain: Artistic + Surgical
    const filterStr = `grayscale(${grayscale}) sepia(${sepia}) saturate(${saturate}) hue-rotate(${huerotate}deg) invert(${invert}) contrast(${contrast}) brightness(${brightness}) url(#surgical-gold-filter)`;

    let labStyle = document.getElementById('map-lab-dynamic-style');
    if (!labStyle) {
        labStyle = document.createElement('style');
        labStyle.id = 'map-lab-dynamic-style';
        document.head.appendChild(labStyle);
    }
    labStyle.innerHTML = `.leaflet-tile { filter: ${filterStr} !important; }`;
}

// ===========================
// INVENTORY CONTROLS
// ===========================

function ensureInventoryLayout() {
    const step3Main = document.getElementById('step-3-main');
    if (!step3Main) return {};

    let controlsHost = document.getElementById('inventory-controls-host');
    if (!controlsHost) {
        controlsHost = document.createElement('div');
        controlsHost.id = 'inventory-controls-host';
        controlsHost.className = 'inventory-controls-host';
    }

    let listShell = document.getElementById('inventory-list-shell');
    if (!listShell) {
        listShell = document.createElement('div');
        listShell.id = 'inventory-list-shell';
        listShell.className = 'inventory-list-shell';
    }

    let listViewport = document.getElementById('inventory-list-viewport');
    if (!listViewport) {
        listViewport = document.createElement('div');
        listViewport.id = 'inventory-list-viewport';
        listViewport.className = 'inventory-list-viewport';
    }

    if (!listViewport.parentElement || listViewport.parentElement !== listShell) {
        listShell.appendChild(listViewport);
    }

    const tabsHeader = step3Main.querySelector('.tabs-header');
    if (tabsHeader) {
        if (tabsHeader.nextElementSibling !== controlsHost) {
            tabsHeader.insertAdjacentElement('afterend', controlsHost);
        }
    } else if (step3Main.firstElementChild !== controlsHost) {
        step3Main.prepend(controlsHost);
    }

    if (listShell.parentElement !== step3Main) {
        step3Main.appendChild(listShell);
    }


    return { step3Main, controlsHost, listShell, listViewport };
}

function renderInventoryControls() {
    const { controlsHost } = ensureInventoryLayout();
    if (!controlsHost) return;

    let controlsContainer = document.getElementById('inv-controls-container');
    const currentSectionId = state.currentSectionId || 'dormitorio';
    const isSearching = (state.inventorySearch && state.inventorySearch.length > 0);
    const isMobileInventory = window.innerWidth <= 768;
    const showSearchInline = isMobileInventory || state.isSearchActive;
    const showRooms = isMobileInventory || !state.isSearchActive;
    const sectionName = furnitureConfig.sections.find(s => s.id === currentSectionId)?.name || '';
    const totalItems = furnitureConfig.sections.reduce((acc, section) => {
        return acc + section.items.reduce((sectionAcc, item) => sectionAcc + (state.inventory[item.id] || 0), 0);
    }, 0);

    const roomsHtml = `<div class="room-grid-indicator" id="room-grid-indicator"></div>` + furnitureConfig.sections.map(section => `
        <button class="room-sq-btn ${state.currentSectionId === section.id ? 'active' : ''}"
                onclick="switchRoom('${section.id}')"
                data-id="${section.id}">
            <span class="room-sq-icon">${SECTION_ICONS[section.icon] || UI_ICONS.package}</span>
            <span class="room-sq-name">${section.name}</span>
        </button>
    `).join('');

    const currentInput = document.getElementById('inv-search-input');
    const isInputFocused = (document.activeElement === currentInput);

    if (!controlsContainer) {
        controlsContainer = document.createElement('div');
        controlsContainer.className = 'inv-controls-container';
        controlsContainer.id = 'inv-controls-container';
        controlsHost.appendChild(controlsContainer);
    } else if (controlsContainer.parentElement !== controlsHost) {
        controlsHost.appendChild(controlsContainer);
    }

    if (controlsContainer.innerHTML.trim() === '') {
        controlsContainer.innerHTML = `
            <div class="inv-mobile-shell ${isMobileInventory ? 'is-mobile' : ''}">
                <div class="inv-controls-row ${state.isSearchActive ? 'search-active' : ''}" id="inv-controls-row">
                    <div class="room-grid ${showSearchInline ? 'search-open' : ''}" id="room-grid-container">
                        ${roomsHtml}
                    </div>
                    <div class="inv-search-inner ${showSearchInline ? 'active' : ''}" id="inv-search-inner">
                        <span class="inv-search-icon" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </span>
                        <input type="text" id="inv-search-input"
                               placeholder="${isMobileInventory ? 'Busca un mueble o una estancia' : 'Buscar mueble...'}"
                               value="${state.inventorySearch || ''}"
                               oninput="handleSearch(this.value)">
                        <button class="search-clear ${state.inventorySearch ? '' : 'hidden'}" id="search-clear-btn" title="Limpiar búsqueda" onclick="clearInvSearch()">×</button>
                    </div>
                    <div class="inv-search-bar ${state.isSearchActive ? 'expanded' : ''}" id="inv-search-bar-wrap">
                        <button class="search-toggle-btn" id="search-toggle-btn" onclick="toggleInvSearch()" aria-label="${state.isSearchActive ? 'Cerrar búsqueda' : 'Abrir búsqueda'}">
                            ${state.isSearchActive
                ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>'
            }
                        </button>
                    </div>
                </div>
            </div>
            <div class="current-room-label ${isSearching ? 'searching' : ''}" id="current-room-lbl">
                <span class="current-room-chip">${isSearching ? 'Buscando' : 'Estancia'}</span>
                <span class="current-room-text">${isSearching ? `Resultados para "${state.inventorySearch}"` : sectionName}</span>
                <span class="current-room-total">${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'}</span>
            </div>
        `;
    } else {
        // ALWAYS update visibility classes based on state
        const controlsRow = document.getElementById('inv-controls-row');
        const roomGrid = document.getElementById('room-grid-container');
        const searchInner = document.getElementById('inv-search-inner');
        const searchInput = document.getElementById('inv-search-input');
        const searchWrap = document.getElementById('inv-search-bar-wrap');
        const toggleBtn = document.getElementById('search-toggle-btn');

        if (controlsRow) controlsRow.classList.toggle('search-active', state.isSearchActive);
        
        // On mobile we still toggle visibility strictly for layout
        if (isMobileInventory) {
            if (roomGrid) roomGrid.classList.toggle('hidden', !showRooms);
            if (searchInner) searchInner.classList.toggle('active', showSearchInline);
        } else {
            // On desktop we keep both but let CSS handle transitions (width/opacity)
            if (roomGrid) roomGrid.classList.remove('hidden');
            if (searchInner) searchInner.classList.add('active'); // Always present, but CSS will hide via width 0
        }
        
        if (searchWrap) searchWrap.classList.toggle('expanded', state.isSearchActive);

        if (toggleBtn) {
            toggleBtn.innerHTML = state.isSearchActive
                ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';
            toggleBtn.setAttribute('aria-label', state.isSearchActive ? 'Cerrar búsqueda' : 'Abrir búsqueda');
        }

        if (showSearchInline && searchInput) {
            searchInput.value = state.inventorySearch || '';
            searchInput.placeholder = isMobileInventory ? 'Busca un mueble o una estancia' : 'Buscar mueble...';
        }

        const btnContainer = document.getElementById('room-grid-container');
        if (btnContainer) {
            btnContainer.classList.toggle('search-open', showSearchInline);
            const btns = btnContainer.querySelectorAll('.room-sq-btn');
            btns.forEach(btn => {
                if (btn.dataset.id === state.currentSectionId || (!state.currentSectionId && btn.dataset.id === furnitureConfig.sections[0].id)) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        const lbl = document.getElementById('current-room-lbl');
        if (lbl) {
            lbl.innerHTML = `
                <span class="current-room-chip">${isSearching ? 'Buscando' : 'Estancia'}</span>
                <span class="current-room-text">${isSearching ? `Resultados para "${state.inventorySearch}"` : sectionName}</span>
                <span class="current-room-total">${totalItems} ${totalItems === 1 ? 'artículo' : 'artículos'}</span>
            `;
            lbl.classList.toggle('searching', isSearching);
        }

        const clearBtn = document.getElementById('search-clear-btn');
        if (clearBtn) {
            if (state.inventorySearch) clearBtn.classList.remove('hidden');
            else clearBtn.classList.add('hidden');
        }

        if (currentInput && !isInputFocused && currentInput.value !== state.inventorySearch) {
            currentInput.value = state.inventorySearch || '';
        }
    }

    if (!window.roomGridObserver && controlsContainer) {
        window.roomGridObserver = new ResizeObserver(() => {
            requestAnimationFrame(updateRoomIndicator);
        });
        const grid = document.getElementById('room-grid-container');
        if (grid) {
            window.roomGridObserver.observe(grid);
            // Solo actualizar el indicador cuando termina el scroll, para no bloquear el deslizamiento
            let scrollEndTimer = null;
            grid.addEventListener('scroll', () => {
                if (scrollEndTimer) clearTimeout(scrollEndTimer);
                scrollEndTimer = setTimeout(() => {
                    scrollEndTimer = null;
                    updateRoomIndicator(false); // solo recolocar indicador, no mover el scroll
                }, 120);
            }, { passive: true });
        }
    }

    // Al cambiar de estancia sí queremos centrar el botón activo en la vista
    requestAnimationFrame(() => {
        requestAnimationFrame(() => updateRoomIndicator(true));
    });
}

/**
 * @param {boolean} scrollToActive - Si true, hace scroll del contenedor para que el botón activo se vea. Si false, solo actualiza la posición del indicador (para no deshacer el scroll del usuario).
 */
function updateRoomIndicator(scrollToActive = false) {
    const indicator = document.getElementById('room-grid-indicator');
    const container = document.getElementById('room-grid-container');
    const activeBtn = container ? container.querySelector('.room-sq-btn.active') : null;
    const isMobileInventory = window.innerWidth <= 768;

    if (isMobileInventory) {
        if (indicator) indicator.style.opacity = '0';
        // En móvil no desplazamos automáticamente la lista de estancias:
        // al cambiar de estancia solo se marca como activa, sin animaciones ni scroll programático.
        return;
    }

    if (indicator && activeBtn && container) {
        const left = activeBtn.offsetLeft;
        const top = activeBtn.offsetTop;
        const width = activeBtn.offsetWidth;
        const height = activeBtn.offsetHeight;
        const scrollLeft = container.scrollLeft || 0;
        const scrollTop = container.scrollTop || 0;

        indicator.style.transform = `translateX(${left - scrollLeft}px) translateY(${top - scrollTop}px)`;
        indicator.style.width = `${width}px`;
        indicator.style.height = `${height}px`;
        indicator.style.opacity = '1';

        // Solo mover el scroll al activo cuando el usuario acaba de elegir otra estancia, no cuando ha hecho scroll manual
        if (scrollToActive) {
            const containerRect = container.getBoundingClientRect();
            const activeRect = activeBtn.getBoundingClientRect();
            if (activeRect.right > containerRect.right) {
                container.scrollBy({ left: activeRect.right - containerRect.right + 20, behavior: 'smooth' });
            } else if (activeRect.left < containerRect.left) {
                container.scrollBy({ left: activeRect.left - containerRect.left - 20, behavior: 'smooth' });
            }
        }
    } else if (indicator) {
        indicator.style.opacity = '0';
    }
}

function toggleInvSearch() {
    if (window.innerWidth <= 768) {
        setTimeout(() => {
            const input = document.getElementById('inv-search-input');
            if (input) input.focus();
        }, 50);
        return;
    }

    state.isSearchActive = !state.isSearchActive;
    if (!state.isSearchActive) {
        state.inventorySearch = '';
    }
    renderFurnitureTabs(true);

    if (state.isSearchActive) {
        setTimeout(() => {
            const input = document.getElementById('inv-search-input');
            if (input) input.focus();
        }, 400); // Wait for transition
    }
}

function handleSearch(value) {
    state.inventorySearch = value.toLowerCase();
    renderFurnitureTabs(false);
}

function switchRoom(sectionId) {
    // Guardar la posición de scroll horizontal de la barra de estancias para no "volver al principio" tras cambiar
    const roomGrid = document.getElementById('room-grid-container');
    const prevScrollLeft = roomGrid ? roomGrid.scrollLeft : null;

    state.currentSectionId = sectionId;
    state.inventorySearch = '';
    const input = document.getElementById('inv-search-input');
    if (input) input.value = '';
    renderFurnitureTabs(true);

    // Restaurar la posición de scroll si existía
    if (prevScrollLeft !== null) {
        const newRoomGrid = document.getElementById('room-grid-container');
        if (newRoomGrid) {
            newRoomGrid.scrollLeft = prevScrollLeft;
        }
    }
}

function clearInvSearch() {
    state.inventorySearch = '';
    const input = document.getElementById('inv-search-input');
    if (input) {
        input.value = '';
        input.focus();
    }
    renderFurnitureTabs(true);
}

// ===========================
// FURNITURE RENDERING
// ===========================

function renderFurnitureTabs(updateControls = true) {
    if (updateControls) renderInventoryControls();

    const tabsHeader = document.querySelector('.tabs-header');
    const mainArea = document.querySelector('.wizard-main');
    const { listViewport } = ensureInventoryLayout();

    if (tabsHeader) tabsHeader.style.display = 'none';

    const isSearching = (state.inventorySearch && state.inventorySearch.length > 0);
    const currentSectionId = state.currentSectionId || furnitureConfig.sections[0].id;

    const contentRoot = listViewport || document.getElementById('step-3-main') || mainArea;
    if (!contentRoot) return;

    contentRoot.querySelectorAll('.tab-content').forEach(el => el.remove());

    const content = document.createElement('div');
    content.className = `tab-content active ${isSearching ? 'search-results-active' : ''}`;
    content.id = 'inventory-active-content';

    let foundItems = false;
    if (isSearching) {
        const normalize = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const query = normalize(state.inventorySearch);

        furnitureConfig.sections.forEach(section => {
            section.items.forEach(item => {
                const itemName = normalize(item.name);
                if (itemName.includes(query)) {
                    foundItems = true;
                    content.appendChild(createFurnitureItemElement(item));
                }
            });
        });
        if (!foundItems) {
            content.innerHTML = `<p class="no-results">No se encontraron muebles que coincidan con "${state.inventorySearch}".</p>`;
        }
    } else {
        const section = furnitureConfig.sections.find(s => s.id === currentSectionId) || furnitureConfig.sections[0];
        section.items.forEach(item => {
            content.appendChild(createFurnitureItemElement(item));
        });
    }

    contentRoot.appendChild(content);

    // Al cambiar de sección o buscar, mostrar desde el primer mueble
    contentRoot.scrollTop = 0;
}

function getCleanItemName(name) {
    if (!name) return "";
    // Removes text in parentheses unless it looks like a measurement (contains numbers or cm/m/mm)
    return name.replace(/\s*\([^)]*\)/g, (match) => {
        const content = match.slice(1, -1);
        return (/\d/.test(content) || /cm|m|mm/i.test(content)) ? match : '';
    }).trim();
}

function createFurnitureItemElement(item) {
    const itemDiv = document.createElement('div');
    const itemQty = state.inventory[item.id] || 0;
    itemDiv.className = `inv-item ${itemQty > 0 ? 'has-items' : ''}`;
    itemDiv.id = `item-${item.id}`;

    const cleanName = getCleanItemName(item.name);
    const hasEdit = hasDimensions(item.id) || (DIMENSION_OPTIONS[item.id]?.length > 0);

    // Now all items show a div where selected sizes will be listed dynamically
    let detailHtml = `<div id="dim-display-${item.id}" class="dim-display"></div>`;

    itemDiv.innerHTML = `
        <div class="inv-info">
            <span class="inv-name">${cleanName}</span>
            ${detailHtml}
        </div>
        <div class="counter-row">
            <div class="counter">
                <button class="cnt-btn cnt-minus" aria-label="Quitar ${cleanName}" onclick="updateInv('${item.id}', -1)">-</button>
                <span id="qty-${item.id}" class="qty">${itemQty}</span>
                <button class="cnt-btn cnt-plus" aria-label="Añadir ${cleanName}" onclick="updateInv('${item.id}', 1)">+</button>
            </div>
        </div>
    `;

    // Restore dim display from state
    if (state.itemDimensions[item.id]?.length > 0) {
        setTimeout(() => updateDimDisplay(item.id), 0);
    }

    return itemDiv;
}

function switchTab(tabId, event) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    const targetBtn = event.currentTarget || event.target;
    targetBtn.classList.add('active');
    document.getElementById(`tab-${tabId}`).classList.add('active');
}

// ===========================
// INVENTORY LOGIC
// ===========================

function updateInv(itemId, change) {
    if (change > 0) {
        // No longer show modal automatically. Add with default dimensions.
        addItemWithDim(itemId, '', 1);
    } else {
        const dims = state.itemDimensions[itemId] || [];
        if (dims.length > 0) {
            // Remove the last added dimension entry (standard behavior for speed)
            removeItemWithDim(itemId, dims.length - 1);
        } else {
            // No dims but qty > 0? Shouldn't happen now, but just in case
            if (state.inventory[itemId] > 0) {
                state.inventory[itemId] = 0;
                const qtyEl = document.getElementById(`qty-${itemId}`);
                if (qtyEl) qtyEl.innerText = 0;
                recalculate();
            }
        }
    }
}

function recalculate() {
    let itemsPrice = 0;
    let totalItemsCount = 0;

    for (const [id, qty] of Object.entries(state.inventory)) {
        if (!qty || qty <= 0) continue;
        
        // Find item in config to get its volume and stackability
        let itemInfo = null;
        for (const section of furnitureConfig.sections) {
            itemInfo = section.items.find(it => it.id === id);
            if (itemInfo) break;
        }

        const vol = itemInfo ? itemInfo.volumen_m3 : 0.1; // Default fallback
        const isStackable = itemInfo ? itemInfo.apilable : true;
        
        // Calculation logic: 
        // We calculate total volume and then apply a multiplier for non-stackable items
        // or items that require special handling.
        // For simplicity in this version, we'll use volume-based pricing.
        // itemsPrice += qty * vol * 15; // Example: 15€ per m3
        
        // Existing logic used ITEM_RATES. We should ideally transition to volume-based.
        // For now, let's keep it compatible but use volume to adjust if needed.
        const baseItemPrice = ITEM_RATES[id] || 10;

        if (state.itemDimensions[id] && state.itemDimensions[id].length > 0) {
            state.itemDimensions[id].forEach(dim => {
                // If it's voluminous or not stackable, we could increase price
                let multiplier = dim.multiplier;
                if (!isStackable) multiplier *= 1.2; 
                itemsPrice += baseItemPrice * multiplier;
            });
            totalItemsCount += state.itemDimensions[id].length;
        } else {
            let multiplier = qty;
            if (!isStackable) multiplier *= 1.2;
            itemsPrice += multiplier * baseItemPrice;
            totalItemsCount += qty;
        }
    }

    state.totalBase = BASE_FEE + itemsPrice;

    const countEl = document.getElementById('sum-items-count');
    if (countEl) countEl.innerText = totalItemsCount;

    // Update tab badge counter (replaces the icon)
    const tabBadge = document.getElementById('tab-inv-count');
    const tabBtn = document.getElementById('btn-tab-summary');
    const tabIcon = tabBtn ? tabBtn.querySelector('i') : null;
    if (tabBadge) {
        if (totalItemsCount > 0) {
            tabBadge.innerText = totalItemsCount;
            tabBadge.classList.add('visible');
            if (tabIcon) tabIcon.style.display = 'none';
        } else {
            tabBadge.classList.remove('visible');
            tabBadge.innerText = '';
            if (tabIcon) tabIcon.style.display = '';
        }
    }

    // Update route sheet badge
    const routeBadge = document.getElementById('route-sheet-count');
    if (routeBadge) {
        if (totalItemsCount > 0) {
            routeBadge.innerText = totalItemsCount;
            routeBadge.classList.add('visible');
        } else {
            routeBadge.classList.remove('visible');
            routeBadge.innerText = '';
        }
    }

    // Enable or disable Next button in Step 3 based on items
    const wizardContainer = document.querySelector('.wizard-container');
    const nextBtn = document.getElementById('btn-footer-next');
    if (nextBtn && wizardContainer && wizardContainer.dataset.step === '3') {
        nextBtn.disabled = (totalItemsCount === 0);
    }

    if (document.getElementById('inv-controls-container')) {
        renderInventoryControls();
    }

    renderSidebarInventory();

    const finalPrice = state.totalBase * state.dateMultiplier;
    const priceEl = document.getElementById('sum-price');
    if (priceEl) {
        priceEl.innerText = `${Math.round(finalPrice)} €`;
    }
}

function removeInventoryItem(itemId) {
    state.inventory[itemId] = 0;
    if (state.itemDimensions[itemId]) {
        delete state.itemDimensions[itemId];
    }
    recalculate();
}

function renderSidebarInventory() {
    const listContainer = document.getElementById('sidebar-inventory-list');
    if (!listContainer) return;

    // We no longer read openRoomNames from DOM, we use state.openSidebarSections

    listContainer.innerHTML = '';
    let hasItems = false;

    furnitureConfig.sections.forEach(section => {
        const sectionItems = section.items.filter(item => (state.inventory[item.id] || 0) > 0);
        if (sectionItems.length === 0) return;

        hasItems = true;
        const sectionTotal = sectionItems.reduce((acc, item) => acc + (state.inventory[item.id] || 0), 0);
        const isRoomActive = state.openSidebarSections.has(section.id);

        const block = document.createElement('div');
        block.className = 'sidebar-room-block';
        block.setAttribute('data-section', section.id);

        const itemsHtml = sectionItems.map(item => {
            const qty = state.inventory[item.id] || 0;
            const cleanName = getCleanItemName(item.name);
            const itemNameForJs = item.name.replace(/'/g, "\\'");

            if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                // Render each dimension entry individually
                return state.itemDimensions[item.id].map((dim, dimIdx) => `
                    <div class="mini-item">
                        <div class="mini-item-info">
                            <span>${cleanName}</span>
                            ${dim.label ? `<span class="mini-dim-label">${dim.label}</span>` : ''}
                        </div>
                        <div class="mini-actions">
                            <button class="btn-mini-edit" onclick="openAddDimModal('${item.id}', '${itemNameForJs}', ${dimIdx})" title="Editar tamaño/detalles">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <button class="btn-mini-trash" onclick="removeItemWithDim('${item.id}', ${dimIdx})" title="Eliminar">
                                ${UI_ICONS.trash}
                            </button>
                        </div>
                    </div>
                `).join('');
            } else {
                return `
                    <div class="mini-item">
                        <div class="mini-item-info">
                            <span>${cleanName}</span>
                        </div>
                        <div class="mini-actions">
                            <button class="btn-mini-edit" onclick="openAddDimModal('${item.id}', '${itemNameForJs}', 0)" title="Editar tamaño/detalles">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <div class="mini-counter-box">
                                <button class="mini-cnt-btn" onclick="updateInv('${item.id}', -1)">-</button>
                                <span class="mini-val">${qty}</span>
                                <button class="mini-cnt-btn" onclick="updateInv('${item.id}', 1)">+</button>
                            </div>
                            <button class="btn-mini-trash" onclick="updateInv('${item.id}', -${qty})" title="Eliminar todo">
                                ${UI_ICONS.trash}
                            </button>
                        </div>
                    </div>
                `;
            }
        }).join('');

        block.innerHTML = `
            <div class="room-summary-header ${isRoomActive ? 'active' : ''}" onclick="toggleRoomSummary(this, '${section.id}')">
                <div class="room-inner-title">
                    <span>${SECTION_ICONS[section.icon] || ''} ${section.name}</span>
                    <span class="room-count-pill">${sectionTotal}</span>
                </div>
            </div>
            <div class="room-items-mini ${isRoomActive ? 'active' : ''}">
                ${itemsHtml}
            </div>
        `;
        listContainer.appendChild(block);
    });

    if (!hasItems) {
        listContainer.innerHTML = `
            <div class="empty-inv">
                <div class="empty-inv-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                        <line x1="12" y1="22.08" x2="12" y2="12"/>
                    </svg>
                </div>
                <p>Tu inventario está vacío</p>
                <span class="empty-inv-hint">Añade muebles para calcular tu presupuesto</span>
            </div>
            `;
    }
}

// ===========================
// CALENDAR
// ===========================

const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function generateCalendar() {
    const grid = document.getElementById('cal-grid');
    const headerTitle = document.querySelector('.cal-header h3');
    grid.innerHTML = '';

    if (headerTitle) {
        headerTitle.innerText = `${monthNames[state.calMonth]} ${state.calYear}`;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDayIndex = new Date(state.calYear, state.calMonth, 1).getDay();
    let firstDayAdjusted = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const totalDays = new Date(state.calYear, state.calMonth + 1, 0).getDate();

    const blockedDates = JSON.parse(localStorage.getItem('pompa_blocked_dates') || '[]');
    state.weekendSurchargePercent = parseFloat(localStorage.getItem('pompa_weekend_surcharge') || '15');

    const securityLimit = new Date();
    securityLimit.setHours(securityLimit.getHours() + 48);

    for (let i = 0; i < firstDayAdjusted; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'cal-day empty';
        grid.appendChild(emptyDiv);
    }

    for (let day = 1; day <= totalDays; day++) {
        const div = document.createElement('div');
        div.className = 'cal-day';

        const loopDate = new Date(state.calYear, state.calMonth, day);
        const dayOfWeek = loopDate.getDay();
        const dateStr = loopDate.toISOString().split('T')[0];

        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        const isBlocked = blockedDates.includes(dateStr);

        if (loopDate < today || loopDate < securityLimit || isBlocked) {
            div.classList.add('disabled');
            if (isBlocked) div.classList.add('full');
            div.innerHTML = `<span class="c-date">${day}</span>${isBlocked ? '<span class="c-lbl">Completo</span>' : ''}`;
            grid.appendChild(div);
            continue;
        }

        if (isWeekend) div.classList.add('weekend');

        let priceMod = isWeekend ? (1 + state.weekendSurchargePercent / 100) : 1.0;

        let targetDateStr = `${day} de ${monthNames[state.calMonth]}, ${state.calYear}`;
        if (state.date === targetDateStr) {
            div.classList.add('active');
        }

        div.innerHTML = `
            ${isWeekend ? '<span class="c-lbl c-lbl--bg" title="Sujeto a suplemento" aria-label="Sujeto a suplemento"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="19" y2="5"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg></span>' : ''}
            <span class="c-date">${day}</span>
        `;

        div.onclick = () => selectDate(div, day, priceMod, targetDateStr, isWeekend);
        grid.appendChild(div);
    }

    let warningEl = document.getElementById('cal-surcharge-warning');
    if (!warningEl) {
        warningEl = document.createElement('p');
        warningEl.id = 'cal-surcharge-warning';
        warningEl.className = 'cal-info-text';
        grid.parentNode.appendChild(warningEl);
    }
    warningEl.innerHTML = `Mudanzas en fin de semana o festivos llevan un suplemento del <strong>${state.weekendSurchargePercent}%</strong> sobre la tarifa base.<br><small>Nos pondremos en contacto contigo para confirmar la disponibilidad exacta.</small>`;
}

function changeMonth(direction) {
    state.calMonth += direction;
    if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear++;
    } else if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear--;
    }

    const currentDate = new Date();
    if (state.calYear < currentDate.getFullYear() ||
        (state.calYear === currentDate.getFullYear() && state.calMonth < currentDate.getMonth())) {
        state.calMonth = currentDate.getMonth();
        state.calYear = currentDate.getFullYear();
        return;
    }

    generateCalendar();
}

document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.cal-nav');
    if (navButtons.length >= 2) {
        navButtons[0].onclick = () => changeMonth(-1);
        navButtons[1].onclick = () => changeMonth(1);
    }
});

function selectDate(element, day, priceMod, fullDateString, isWeekend) {
    document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('active'));
    element.classList.add('active');

    state.date = fullDateString;
    state.dateMultiplier = priceMod;
    state.aplica_suplemento_fin_de_semana = isWeekend;

    const sumDateEl = document.getElementById('sum-date');
    if (sumDateEl) sumDateEl.innerText = state.date;
    document.getElementById('btn-footer-next').disabled = false;

    recalculate();
}

// ===========================
// SUBMIT LEAD & SUMMARY
// ===========================

function calculateFinalPriceRange() {
    let base = state.totalBase;
    let supplements = 0;
    let volM3 = 0;

    // Estimate supplements and volume
    for (const [id, qty] of Object.entries(state.inventory)) {
        if (!qty || qty <= 0) continue;

        // Mock averages if we can't find specific variants
        let itemSupplement = 10;
        let itemVol = 0.5;

        if (state.itemDimensions[id] && state.itemDimensions[id].length > 0) {
            // Sum each individual item using its own multiplier (now for all items)
            state.itemDimensions[id].forEach(dim => {
                supplements += itemSupplement * dim.multiplier;
                volM3 += itemVol * dim.multiplier;
            });
        } else {
            // Fallback for any legacy item or just in case
            supplements += itemSupplement * qty;
            volM3 += itemVol * qty;
        }
    }

    // Distance calculation logic (mock average 0.5 eur per km based on map stats if available soon)
    const statsPill = document.getElementById('map-stats');
    let kmExtra = 0;
    if (statsPill && statsPill.innerText.includes('km')) {
        const kmMatch = statsPill.innerText.match(/([0-9.]+)\s*km/);
        if (kmMatch) {
            const kms = parseFloat(kmMatch[1]);
            if (kms > 30) {
                kmExtra = (kms - 30) * 0.5; // Supuesto 0.50€ el km extra de > 30km
            }
        }
    }

    // Stairs calculation
    let stairTotalExtra = 0;
    let stairItemsCount = Object.keys(state.accesses.stairItems).length;
    // Si no hay ascensor asume que sube TODO a pulso, si hay ascensor solo lo que seleccionó el user
    let originFloorsToClimb = state.accesses.originFloor;
    let destFloorsToClimb = state.accesses.destFloor;

    if (!state.accesses.originElevator) stairTotalExtra += originFloorsToClimb * stairItemsCount * 30; // 30 eur per floor per stair item
    else stairTotalExtra += originFloorsToClimb * stairItemsCount * 15; // less if only a few big items

    if (!state.accesses.destElevator) stairTotalExtra += destFloorsToClimb * stairItemsCount * 30;
    else stairTotalExtra += destFloorsToClimb * stairItemsCount * 15;

    let planTotal = base + kmExtra + stairTotalExtra;

    if (state.plan === 'estandar') {
        planTotal += supplements;
    } else if (state.plan === 'premium') {
        let boxesCost = Math.ceil(volM3 * 10) * 4; // Approx 10 boxes per m3, 4eur per box
        planTotal += supplements + boxesCost;
    } else if (state.plan === 'esencial') {
        if (state.planVariant === 'domicilio') {
            planTotal += 50;
        } else {
            planTotal *= 0.8; // Cheaper baseline
        }
    }

    if (state.aplica_suplemento_fin_de_semana) {
        planTotal *= (1 + state.weekendSurchargePercent / 100);
    }

    const minPrice = Math.round(planTotal * 0.9);
    const maxPrice = Math.round(planTotal * 1.15);

    return { minPrice, maxPrice };
}

function renderStep6Summary() {
    const { minPrice, maxPrice } = calculateFinalPriceRange();

    document.getElementById('final-price-range').innerHTML = `${minPrice.toLocaleString('es-ES')}€ – ${maxPrice.toLocaleString('es-ES')}€<span class="budget-asterisk">*</span>`;
    document.getElementById('final-sum-route').innerText = `${state.origin} → ${state.dest}`;
    document.getElementById('final-sum-date').innerText = state.date || 'Sin decidir';

    let planText = state.plan === 'esencial' ? 'Plan Esencial ' + (state.planVariant === 'domicilio' ? '(Domicilio)' : '(Pie de calle)') :
        state.plan === 'estandar' ? 'Plan Estándar (Integral)' :
            'Plan Premium (Llaves en mano)';

    document.getElementById('final-sum-plan').innerText = planText;

    const countEl = document.getElementById('sum-items-count');

    renderBudgetInventory();
}

function renderBudgetInventory() {
    const list = document.getElementById('budget-inv-list');
    const badge = document.getElementById('budget-inv-count');
    if (!list) return;

    let html = '';
    let totalItems = 0;

    furnitureConfig.sections.forEach(section => {
        const sectionItems = section.items.filter(item => (state.inventory[item.id] || 0) > 0);
        if (sectionItems.length === 0) return;

        const sectionCount = sectionItems.reduce((a, item) => {
            if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                return a + state.itemDimensions[item.id].length;
            }
            return a + (state.inventory[item.id] || 0);
        }, 0);
        totalItems += sectionCount;

        const icon = SECTION_ICONS[section.icon] || '';
        const itemsHtml = sectionItems.map(item => {
            if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                return state.itemDimensions[item.id].map(dim =>
                    `<span class="binv-chip">${item.name}<span class="binv-chip-dim">${dim.label}</span></span>`
                ).join('');
            } else {
                const qty = state.inventory[item.id] || 0;
                return `<span class="binv-chip">${item.name}<span class="binv-chip-qty">${qty}</span></span>`;
            }
        }).join('');

        html += `
            <div class="binv-room">
                <div class="binv-room-header">
                    <span class="binv-room-icon">${icon}</span>
                    <span class="binv-room-name">${section.name}</span>
                    <span class="binv-room-count">${sectionCount}</span>
                </div>
                <div class="binv-room-items">${itemsHtml}</div>
            </div>`;
    });

    if (!html) {
        html = `<div class="binv-empty">No hay artículos en el inventario</div>`;
    }

    list.innerHTML = html;
    if (badge) badge.textContent = totalItems;
}

function submitLeadForm() {
    const name = document.getElementById('lead-name').value.trim();
    const email = document.getElementById('lead-email') ? document.getElementById('lead-email').value.trim() : '';
    const phone = document.getElementById('lead-phone').value.trim();
    const notes = document.getElementById('lead-notes').value.trim();

    if (!name || !phone) {
        alert("Por favor, rellena tu nombre y teléfono.");
        return;
    }

    // Strict phone validation (min 9 digits/spaces/pluses)
    const phoneRegex = /^[0-9+\s-]{9,}$/;
    if (!phoneRegex.test(phone)) {
        alert("Por favor, introduce un número de teléfono válido de al menos 9 dígitos.");
        return;
    }

    // Save to local DB (localStorage)
    const leads = JSON.parse(localStorage.getItem('Presupuestos_Leads') || '[]');
    const { minPrice, maxPrice } = calculateFinalPriceRange();

    leads.push({
        id: Date.now(),
        date: new Date().toISOString(),
        name,
        email,
        phone,
        notes,
        origin: state.origin,
        dest: state.dest,
        propType: state.propType,
        serviceDate: state.date,
        plan: state.plan,
        planVariant: state.planVariant,
        minPrice,
        maxPrice,
        inventory: state.inventory,
        estado: 'nuevo'
    });

    localStorage.setItem('Presupuestos_Leads', JSON.stringify(leads));

    // Transition to Thank you screen
    const wizardContainer = document.querySelector('.wizard-container');
    if (wizardContainer) {
        wizardContainer.classList.add('thanks-mode');
        wizardContainer.classList.remove('budget-mode');
    }

    document.getElementById('step-7').classList.add('hidden');
    document.getElementById('step-7').classList.remove('active');

    // Hide footer on thanks screen
    showWizardFooter(null);

    const thanksStep = document.getElementById('step-thanks');
    thanksStep.classList.remove('hidden');
    thanksStep.classList.add('active');

    document.getElementById('thanks-title').innerText = `¡Gracias, ${name.split(' ')[0]}!`;
    document.getElementById('thanks-desc').innerHTML = `Hemos recibido tu solicitud. Nuestro equipo revisará la ruta y te llamaremos en menos de 24 horas al <strong>${phone}</strong> para darte el precio final.`;

    // Hide parts of wizard not needed on success page
    const headerDiv = document.querySelector('.wizard-header > div');
    if (headerDiv) headerDiv.style.opacity = '0';

    const progBar = document.querySelector('.wizard-progress');
    if (progBar) progBar.style.display = 'none';

    const sidebar = document.querySelector('.wizard-sidebar');
    if (sidebar) sidebar.style.display = 'none';

    const closeBtn = document.querySelector('.wizard-close-btn');
    if (closeBtn) closeBtn.style.display = 'none';
}


/* 
   ═══════════════════════════════════════════════════════════
   NEW BLOG SYSTEM (EDITORIAL)
   ═══════════════════════════════════════════════════════════ 
*/
(function initBlog() {
    const grids = {
        home: document.getElementById('blog-grid'),
        archive: document.getElementById('blog-archive-grid')
    };

    const formatDate = (d) => new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });

    function renderBlog() {
        let saved = localStorage.getItem('pompa_blog_posts');
        const defaultPosts = [
            {
                id: 1,
                title: "Cómo organizar tu mudanza sin estrés",
                date: new Date(Date.now() - 7 * 86400000).toISOString(),
                tag: "Consejos",
                status: "published",
                readTime: "5 min",
                cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
                category: "consejos",
                body: `
                    <p class="blog-block-lead">Planificar con antelación es la clave para una mudanza exitosa y libre de preocupaciones. No se trata solo de mover cajas, sino de organizar tu transición a un nuevo hogar.</p>
                    <p class="blog-block-p">Cambiar de residencia suele estar en el top 3 de los eventos más estresantes en la vida de una persona. Sin embargo, con el método adecuado, lo que parece un caos puede convertirse en un proceso ordenado y hasta emocionante. En Mudanzas La Pompa hemos ayudado a miles de familias, y aquí te revelamos nuestros secretos mejor guardados.</p>
                    
                    <h2 class="blog-block-h2">1. Empieza con Tiempo</h2>
                    <p class="blog-block-p">Lo ideal es comenzar la organización al menos 4-6 semanas antes de la fecha señalada. Crea una lista de tareas por semanas para evitar que todo se acumule el último día. El mayor enemigo de una mudanza es la procrastinación.</p>
                    <div class="blog-box blog-box-tip"><span class="blog-box-icon">💡</span><div class="blog-box-content">Etiqueta cada caja no solo con su contenido, sino con la habitación de destino y un número de prioridad.</div></div>
                    
                    <h2 class="blog-block-h2">2. El Gran Descarte: Menos es Más</h2>
                    <p class="blog-block-p">Aprovecha para deshacerte de lo que no usas. Una mudanza es el momento perfecto para donar, vender o reciclar objetos que han estado acumulando polvo en el trastero. Recuerda que cuanto menos lleves, más económica y rápida será la mudanza.</p>
                    
                    <h2 class="blog-block-h2">3. Kit de Supervivencia para el Primer Día</h2>
                    <p class="blog-block-p">Prepara una maleta o caja "A mano" con lo esencial: mudas de ropa, artículos de aseo, cargadores de móvil, documentos importantes y algo de comida. No querrás estar buscando el cepillo de dientes entre 50 cajas la primera noche.</p>
                `
            },
            {
                id: 2,
                title: "Mejores materiales para embalar tus muebles",
                date: new Date(Date.now() - 3 * 86400000).toISOString(),
                tag: "Embalaje",
                status: "published",
                readTime: "4 min",
                cover: "https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80",
                category: "embalaje",
                body: `
                    <p class="blog-block-lead">Proteger tus pertenencias durante un traslado es fundamental. La diferencia entre un mueble dañado y uno impecable reside en la calidad del material utilizado.</p>
                    <p class="blog-block-p">Muchos clientes intentan ahorrar en materiales de embalaje usando periódicos viejos o cajas de supermercado débiles. Este es el primer error. Los materiales profesionales están diseñados para absorber impactos y resistir la fricción del transporte.</p>
                    
                    <h2 class="blog-block-h2">Plástico de Burbujas: El Rey Absoluto</h2>
                    <p class="blog-block-p">Es indispensable para objetos frágiles. Asegúrate de que las burbujas miren hacia adentro, contra el objeto, para maximizar la amortiguación. Para piezas de arte o electrónica, recomendamos la burbuja antiestática.</p>
                    
                    <h2 class="blog-block-h2">Cantoneras y Mantas de Mudanzas</h2>
                    <p class="blog-block-p">Las esquinas de las mesas y armarios son las zonas más expuestas a golpes. Las cantoneras de espuma o cartón rígido son esenciales. Encima de todo, una buena manta de mudanza profesional evitará arañazos en los acabados más delicados.</p>
                    
                    <div class="blog-box blog-box-warning"><span class="blog-box-icon">⚠️</span><div class="blog-box-content">Nunca pegues cinta adhesiva directamente sobre la superficie de tus muebles de madera o lacados, ya que el pegamento puede dañar el acabado.</div></div>
                `
            },
            {
                id: 3,
                title: "Mudanzas internacionales: Guía completa",
                date: new Date(Date.now() - 15 * 86400000).toISOString(),
                tag: "Internacional",
                status: "published",
                readTime: "7 min",
                cover: "https://images.unsplash.com/photo-1586528116311-ad8669e46979?w=1200&q=80",
                category: "internacional",
                body: `
                    <p class="blog-block-lead">Cruzar fronteras requiere una logística de precisión y un conocimiento profundo de las normativas internacionales.</p>
                    <p class="blog-block-p">Moverse a otro país es una aventura emocionante, pero logísticamente compleja. Ya sea por mar, aire o carretera, cada frontera tiene sus propias reglas y cada país sus propias leyes de aduanas.</p>
                    
                    <h2 class="blog-block-h2">Documentación y Aduanas</h2>
                    <p class="blog-block-p">Asegúrate de tener inventarios detallados y valorados. En muchos destinos internacionales, necesitarás un 'Packing List' jurado y traducciones oficiales de ciertos documentos. No dejes estos trámites para el final.</p>
                    
                    <div class="blog-layout-2col">
                        <div>
                            <h3 class="blog-block-h3">Vía Terrestre</h3>
                            <p class="blog-block-p">La opción más común para mudanzas dentro de Europa. Ofrece flexibilidad y un control directo de la carga.</p>
                        </div>
                        <div>
                            <h3 class="blog-block-h3">Vía Marítima</h3>
                            <p class="blog-block-p">Ideal para cruzar continentes. Los contenedores de 20 o 40 pies son el estándar para familias completas.</p>
                        </div>
                    </div>
                `
            },
            {
                id: 4,
                title: "Planificación logística: El calendario ideal",
                date: new Date(Date.now() - 2 * 86400000).toISOString(),
                tag: "Planificación",
                status: "published",
                readTime: "6 min",
                cover: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=1200",
                category: "planificacion",
                body: `
                    <p class="blog-block-lead">Un calendario bien estructurado es el mejor aliado de cualquier mudanza exitosa.</p>
                    <p class="blog-block-p">La improvisación es el enemigo número uno de la eficiencia. En el mundo de las mudanzas, cada minuto cuenta. Por eso, hemos diseñado el cronograma perfecto para que tu traslado sea impecable.</p>
                    
                    <h2 class="blog-block-h2">T-Minus 30 días: El Inicio</h2>
                    <p class="blog-block-p">Confirma la fecha con la empresa de mudanzas. Comienza a comprar o recoger cajas de diferentes tamaños. Es el momento de avisar a las compañías de suministros (luz, agua, internet) sobre el cambio de dirección.</p>
                    
                    <h2 class="blog-block-h2">T-Minus 7 días: Recta Final</h2>
                    <p class="blog-block-p">Empieza a vaciar la nevera y el congelador. Desmonta los muebles que no sean de uso diario. Asegúrate de tener las llaves de la nueva casa listas y comprobadas.</p>
                    
                    <div class="blog-box blog-box-info"><span class="blog-box-icon">ℹ️</span><div class="blog-box-content">Recuerda pedir los permisos de aparcamiento al ayuntamiento con al menos una semana de antelación si te mudas a un centro histórico.</div></div>
                `
            },
            {
                id: 5,
                title: "Mudarse con mascotas: Consejos de expertos",
                date: new Date(Date.now() - 10 * 86400000).toISOString(),
                tag: "Consejos",
                status: "published",
                readTime: "5 min",
                cover: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1200",
                category: "consejos",
                body: `
                    <p class="blog-block-lead">Tus mascotas también sienten el estrés del cambio. Te ayudamos a que su transición sea lo más suave posible.</p>
                    <p class="blog-block-p">Nuestros amigos de cuatro patas son territoriales y rutinarios. Cambiar su entorno de golpe puede causarles ansiedad. Sin embargo, con un poco de amor y planificación, podrán disfrutar de su nuevo hogar desde el primer día.</p>
                    
                    <h2 class="blog-block-h2">Manten las Rutinas</h2>
                    <p class="blog-block-p">Intenta mantener los horarios de comida y paseo iguales, incluso en el día de la mudanza. El caos de las cajas puede ser confuso, pero si el paseo sigue siendo a las 8:00, ellos sentirán que todo está bajo control.</p>
                    
                    <h2 class="blog-block-h2">El Día del Traslado</h2>
                    <p class="blog-block-p">Si es posible, deja a tu mascota en casa de un amigo o en una guardería durante el trajín de cargar el camión. Si tiene que estar presente, déjala en una habitación tranquila terminada de vaciar con agua y sus juguetes favoritos.</p>
                `
            },
            {
                id: 6,
                title: "Cómo proteger obras de arte en un traslado",
                date: new Date(Date.now() - 20 * 86400000).toISOString(),
                tag: "Embalaje",
                status: "published",
                readTime: "8 min",
                cover: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200",
                category: "embalaje",
                body: `
                    <p class="blog-block-lead">El arte requiere un embalaje específico y técnicas de manipulación extremadamente delicadas.</p>
                    <p class="blog-block-p">Un cuadro o una escultura no son simplemente objetos pesados; son piezas únicas e irreemplazables. En Mudanzas La Pompa tratamos cada obra de arte con el respeto que se merece.</p>
                    
                    <h2 class="blog-block-h2">Cajas de Madera a Medida</h2>
                    <p class="blog-block-p">Para obras de gran valor, no basta con cartón. Construimos cajas de madera (fresqueras) a medida que protegen contra impactos, cambios térmicos y humedad.</p>
                    
                    <h2 class="blog-block-h2">Papel de Seda y Tyvek</h2>
                    <p class="blog-block-p">Nunca uses plástico directamente sobre un lienzo. Utilizamos papel de seda de pH neutro o Tyvek para evitar que la pintura reaccione con el embalaje.</p>
                    
                    <div class="blog-box blog-box-quote"><div class="blog-box-content">"La paciencia es el mejor embalaje para la belleza." - Nuestro equipo de manipuladores de arte.</div></div>
                `
            }
        ];

        // Always use defaultPosts for this update
        localStorage.setItem('pompa_blog_posts', JSON.stringify(defaultPosts));
        const allPosts = defaultPosts;

        const filtered = allPosts.filter(p => p.status === 'published')
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        renderGrids(filtered);
    }

    function renderGrids(posts) {
        if (grids.home) {
            if (posts.length === 0) {
                grids.home.innerHTML = '<div class="text-center" style="grid-column: 1/-1; padding: 60px; opacity: 0.6;">No se encontraron artículos.</div>';
            } else {
                const featuredPost = posts[0];
                const recentPosts = posts.slice(1, 4);

                let html = '';
                const excerpt = featuredPost.body ? featuredPost.body.replace(/<[^>]*>/g, '').substring(0, 180) + '...' : '';
                html += `
                    <a href="article.html?id=${featuredPost.id}" class="blog-featured-article">
                        <div class="blog-featured-img-wrap">
                            <img src="${featuredPost.cover || ''}" alt="${featuredPost.title}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80';">
                        </div>
                        <div class="blog-featured-content">
                            <span class="blog-tag">${featuredPost.tag || 'Destacado'}</span>
                            <h3 class="blog-title">${featuredPost.title}</h3>
                            <p class="blog-excerpt">${excerpt}</p>
                            <div class="blog-article-card-footer">
                                <div class="blog-meta">${formatDate(featuredPost.date)} · ${featuredPost.readTime || '5 min'}</div>
                                <span class="blog-read-more">Leer artículo <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
                            </div>
                        </div>
                    </a>`;

                if (recentPosts.length > 0) {
                    html += `<div class="blog-recent-grid">`;
                    recentPosts.forEach(p => {
                        html += `
                            <a href="article.html?id=${p.id}" class="blog-recent-card">
                                <div class="blog-recent-img-wrap">
                                    <img src="${p.cover || ''}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80';">
                                </div>
                                <span class="blog-tag">${p.tag || 'Consejos'}</span>
                                <h3 class="blog-title">${p.title}</h3>
                                <div class="blog-article-card-footer">
                                    <div class="blog-meta">${formatDate(p.date)} · ${p.readTime || '5 min'}</div>
                                    <span class="blog-read-more">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                    </span>
                                </div>
                            </a>`;
                    });
                    html += `</div>`;
                }
                grids.home.innerHTML = html;
            }
        }

        if (grids.archive) {
            if (posts.length === 0) {
                grids.archive.innerHTML = '<div class="text-center" style="grid-column: 1/-1; padding: 100px; opacity: 0.6;">No se encontraron artículos que coincidan con tu búsqueda.</div>';
            } else {
                let html = `<div class="blog-recent-grid" style="grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));">`;
                posts.forEach(p => {
                    html += `
                        <a href="article.html?id=${p.id}" class="blog-recent-card">
                            <div class="blog-recent-img-wrap">
                                <img src="${p.cover || ''}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80';">
                            </div>
                            <span class="blog-tag">${p.tag || 'Consejos'}</span>
                            <h3 class="blog-title">${p.title}</h3>
                            <div class="blog-article-card-footer">
                                <div class="blog-meta">${formatDate(p.date)} · ${p.readTime || '5 min'}</div>
                                <span class="blog-read-more">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                </span>
                            </div>
                        </a>`;
                });
                html += `</div>`;
                grids.archive.innerHTML = html;
            }
        }
    }

    window.handleBlogSearch = (q) => {};

    window.filterBlogByCategory = (cat) => {};

    async function checkUrlParams() {
        if (window.location.pathname.includes('article.html')) {
            const urlParams = new URLSearchParams(window.location.search);
            const id = urlParams.get('id');
            if (id) {
                const posts = JSON.parse(localStorage.getItem('pompa_blog_posts') || '[]');
                const post = posts.find(p => p.id === parseInt(id));
                if (post) {
                    const spTitle = document.getElementById('sp-title');
                    const spHero = document.getElementById('sp-hero');
                    const spTag = document.getElementById('sp-tag');
                    const spBody = document.getElementById('sp-body');
                    const spMeta = document.getElementById('sp-meta');

                    if (spTitle) spTitle.innerText = post.title;
                    if (spHero) {
                        spHero.src = post.cover || '';
                        spHero.onerror = () => { spHero.src = 'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80'; };
                    }
                    if (spTag) spTag.innerText = post.tag || 'Mudanzas';
                    if (spBody) spBody.innerHTML = post.body || '';
                    if (spMeta) spMeta.innerText = `${formatDate(post.date)} · ${post.readTime || '5 min'}`;

                    // Recommended
                    const recCont = document.getElementById('recommended-posts');
                    if (recCont) {
                        const others = posts.filter(p => p.id !== post.id).sort(() => 0.5 - Math.random()).slice(0, 3);
                        let recHtml = '';
                        others.forEach(p => {
                            recHtml += `
                                <a href="article.html?id=${p.id}" class="blog-recent-card">
                                    <div class="blog-recent-img-wrap">
                                        <img src="${p.cover || ''}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&q=80';">
                                    </div>
                                    <span class="blog-tag">${p.tag || 'Consejos'}</span>
                                    <h3 class="blog-title">${p.title}</h3>
                                    <div class="blog-article-card-footer">
                                        <div class="blog-meta">${formatDate(p.date)} · ${p.readTime || '5 min'}</div>
                                    </div>
                                </a>`;
                        });
                        recCont.innerHTML = recHtml;
                    }
                } else { window.location.href = 'blog.html'; }
            } else { window.location.href = 'blog.html'; }
        }
    }

    window.switchPageView = function (viewId, scrollToTop = true) {
        document.querySelectorAll('.page-view').forEach(v => {
            v.classList.toggle('active', v.id === viewId);
            v.classList.toggle('hidden', v.id !== viewId);
        });
        if (scrollToTop) window.scrollTo(0, 0);
    };

    checkUrlParams();
    renderBlog();

    // Global navigation handlers
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            e.preventDefault();
            const href = link.getAttribute('href');
            
            // Handle SPA navigation
            if (href === '#home') {
                switchPageView('home-view');
            } else if (href.startsWith('#')) {
                // For other sections, switch view first (without scroll to top), then scroll to section
                switchPageView('home-view', false);
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    window.scrollTo(0, targetPosition);
                }
            }
        }

        const logo = e.target.closest('.logo');
        if (logo) switchPageView('home-view');
    });
})();

/* 
   ═══════════════════════════════════════════════════════════
   REVIEWS CAROUSEL LOGIC
   ═══════════════════════════════════════════════════════════ 
*/
let currentReviewIndex = 0;
let reviewsAutoScrollTimer = null;
let isInfiniteTransitioning = false;
let currentReviewScroll = 0; // Shared state for transform

function scrollReviews(direction, isManual = true) {
    const track = document.getElementById('reviews-track');
    const container = document.querySelector('.reviews-slider-container');
    if (!track || !container || isInfiniteTransitioning) return;

    const cards = track.querySelectorAll('.review-card');
    const originalCount = cards.length - 6; 
    if (cards.length === 0) return;

    const gap = window.innerWidth <= 992 ? 16 : 24;
    const cardWidth = cards[0].offsetWidth + gap;
    const centerOffset = (container.offsetWidth - cards[0].offsetWidth) / 2;

    currentReviewIndex += direction;

    // Apply transition
    track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    currentReviewScroll = (currentReviewIndex + 3) * cardWidth - centerOffset;
    track.style.transform = `translateX(-${currentReviewScroll}px)`;

    isInfiniteTransitioning = true;
    
    setTimeout(() => {
        if (currentReviewIndex >= originalCount) {
            currentReviewIndex = 0;
            track.style.transition = 'none';
            currentReviewScroll = (currentReviewIndex + 3) * cardWidth - centerOffset;
            track.style.transform = `translateX(-${currentReviewScroll}px)`;
        } else if (currentReviewIndex < 0) {
            currentReviewIndex = originalCount - 1;
            track.style.transition = 'none';
            currentReviewScroll = (currentReviewIndex + 3) * cardWidth - centerOffset;
            track.style.transform = `translateX(-${currentReviewScroll}px)`;
        }
        isInfiniteTransitioning = false;
    }, 500);

    if (isManual) {
        startReviewsAutoScroll();
    }
}

function startReviewsAutoScroll() {
    stopReviewsAutoScroll();
    reviewsAutoScrollTimer = setInterval(() => {
        scrollReviews(1, false);
    }, 5000);
}

function stopReviewsAutoScroll() {
    if (reviewsAutoScrollTimer) clearInterval(reviewsAutoScrollTimer);
}

(function initReviewsCarousel() {
    const track = document.getElementById('reviews-track');
    const container = document.querySelector('.reviews-slider-container');
    if (!track || !container) return;

    const cards = Array.from(track.querySelectorAll('.review-card'));
    if (cards.length < 3) return;

    // Clone 3 items for each side
    const firstClones = cards.slice(0, 3).map(c => c.cloneNode(true));
    const lastClones = cards.slice(-3).map(c => c.cloneNode(true));

    firstClones.forEach(clone => track.appendChild(clone));
    lastClones.reverse().forEach(clone => track.prepend(clone));

    let isDown = false;
    let startX;
    let scrollLeftAtStart;

    // Set initial position
    const updatePosition = () => {
        const gap = window.innerWidth <= 992 ? 16 : 24;
        const cardWidth = cards[0].offsetWidth + gap;
        const centerOffset = (container.offsetWidth - cards[0].offsetWidth) / 2;
        currentReviewScroll = (currentReviewIndex + 3) * cardWidth - centerOffset;
        track.style.transition = 'none';
        track.style.transform = `translateX(-${currentReviewScroll}px)`;
    };
    updatePosition();

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX;
        scrollLeftAtStart = currentReviewScroll;
        track.style.transition = 'none';
        container.style.cursor = 'grabbing';
        stopReviewsAutoScroll();
    });

    window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        container.style.cursor = 'grab';
        
        const gap = window.innerWidth <= 992 ? 16 : 24;
        const cardWidth = cards[0].offsetWidth + gap;
        const centerOffset = (container.offsetWidth - cards[0].offsetWidth) / 2;
        currentReviewIndex = Math.round((currentReviewScroll + centerOffset) / cardWidth) - 3;
        
        scrollReviews(0, true); 
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX;
        const walk = (x - startX) * 1.2;
        currentReviewScroll = scrollLeftAtStart - walk;
        track.style.transform = `translateX(-${currentReviewScroll}px)`;
    });

    container.addEventListener('mouseenter', stopReviewsAutoScroll);
    container.addEventListener('mouseleave', startReviewsAutoScroll);

    window.addEventListener('resize', () => {
        setTimeout(updatePosition, 200);
    });

    startReviewsAutoScroll();
})();

/* ── Mobile Menu Toggle ── */
(function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    const mobileMenuCta = document.querySelector('.mobile-menu-cta');

    if (!hamburger || !mobileMenu || !mobileMenuOverlay) return;

    let isMenuOpen = false;

    function openMenu() {
        isMenuOpen = true;
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileMenu.classList.add('active');
        mobileMenu.setAttribute('aria-hidden', 'false');
        mobileMenuOverlay.classList.add('active');
        
        // Store current scroll position
        const scrollY = window.scrollY;
        
        // Prevent scrolling
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        document.body.classList.add('menu-open');
        document.documentElement.classList.add('menu-open');
        
        // Prevent position fixed from jumping content
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        
        // Focus first link for accessibility
        setTimeout(() => {
            mobileMenuLinks[0]?.focus();
        }, 100);
    }

    function closeMenu() {
        isMenuOpen = false;
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
        mobileMenuOverlay.classList.remove('active');
        
        // Restore scroll position before removing styles
        const scrollY = document.body.style.top;
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        document.body.classList.remove('menu-open');
        document.documentElement.classList.remove('menu-open');
        
        // Restore position and scroll
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        
        if (scrollY) {
            window.scrollTo(0, parseInt(scrollY || '0') * -1);
        }
    }

    function toggleMenu() {
        if (isMenuOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Hamburger click
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close button click
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }

    // Overlay click
    mobileMenuOverlay.addEventListener('click', closeMenu);

    // Close on link click
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close on CTA click
    if (mobileMenuCta) {
        mobileMenuCta.addEventListener('click', closeMenu);
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
            closeMenu();
            hamburger.focus();
        }
    });

    // Trap focus inside menu when open
    mobileMenu.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && isMenuOpen) {
            const focusableElements = mobileMenu.querySelectorAll(
                'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
})();

/* ── Floating Quote Button Logic ── */
(function initFloatingQuoteButton() {
    const originalBtn = document.querySelector('.nav-btn.nav-btn--hidden');
    const heroSection = document.getElementById('home');
    
    if (!originalBtn || !heroSection) return;
    
    // Force hide the original button but maintain space
    originalBtn.style.visibility = 'hidden';
    originalBtn.style.opacity = '0';
    originalBtn.style.pointerEvents = 'none';
    // Don't set display: none to maintain layout
    
    // Create floating button clone
    const floatingBtn = originalBtn.cloneNode(true);
    floatingBtn.classList.remove('nav-btn--hidden');
    floatingBtn.classList.add('nav-btn--floating');
    floatingBtn.id = 'floating-quote-btn';
    
    // Reset floating button styles
    floatingBtn.style.display = '';
    floatingBtn.style.visibility = '';
    floatingBtn.style.opacity = '';
    floatingBtn.style.pointerEvents = '';
    
    // Add to body
    document.body.appendChild(floatingBtn);
    
    function updateFloatingButtonVisibility() {
        // Only show on desktop (992px and above)
        // hide when the hamburger menu is active (<=992px)
        if (window.innerWidth <= 992) {
            floatingBtn.classList.remove('visible');
            // also hide via inline style in case CSS specificity fails
            floatingBtn.style.display = 'none';
            return;
        } else {
            // restore default display when above threshold
            floatingBtn.style.display = '';
        }
        
        const heroRect = heroSection.getBoundingClientRect();
        const heroBottom = heroRect.bottom;
        const headerHeight = document.querySelector('.navbar')?.offsetHeight || 88;
        
        // Show button when hero section is no longer visible
        if (heroBottom <= headerHeight) {
            floatingBtn.classList.add('visible');
        } else {
            floatingBtn.classList.remove('visible');
        }
    }
    
    // Check on scroll
    window.addEventListener('scroll', updateFloatingButtonVisibility);
    
    // Check on resize
    window.addEventListener('resize', updateFloatingButtonVisibility);
    
    // Initial check
    updateFloatingButtonVisibility();
})();




