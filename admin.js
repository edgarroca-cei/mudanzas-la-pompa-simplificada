let currentFurnitureConfig = { sections: [] };

const adminCalendarState = {
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
    blockedDates: []
};

function switchView(viewId) {
    // Hide all
    document.querySelectorAll('.admin-view').forEach(v => v.classList.add('hidden'));
    document.querySelectorAll('.sidebar-nav .nav-btn').forEach(b => b.classList.remove('active'));

    // Show target
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.remove('hidden');

    // Set active button - find the one that matches
    document.querySelectorAll('.sidebar-nav .nav-btn').forEach(b => {
        if (b.getAttribute('onclick')?.includes(`'${viewId}'`)) {
            b.classList.add('active');
        }
    });

    // If switching to inventory, refresh the view
    if (viewId === 'inventory') {
        renderInventory();
        updateInventoryStats();
    }

    if (viewId === 'availability') {
        loadCalendarSettings();
        renderAdminCalendar();
    }
}

// Set of standardized professional SVGs
const SECTION_ICONS = {
    bed: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"></path><path d="M2 8h18a2 2 0 0 1 2 2v10"></path><path d="M2 17h20"></path><path d="M6 8v9"></path></svg>`,
    sofa: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"></path><rect width="16" height="8" x="4" y="9" rx="2"></rect><path d="M2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9"></path></svg>`,
    fridge: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="20" x="6" y="2" rx="2"></rect><path d="M6 10h12"></path><path d="M9 14v2"></path><path d="M9 6v2"></path></svg>`,
    box: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    lamp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"></path><path d="M12 18v4"></path><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M6.34 17.66l-1.41 1.41"></path><path d="M19.07 4.93l-1.41 1.41"></path></svg>`,
    tv: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="15" x="2" y="3" rx="2"></rect><path d="M12 18v4"></path><path d="M8 21h8"></path></svg>`
};

// Pricing and Furniture Management
const DEFAULT_FURNITURE_CONFIG = {
    "sections": [
        {
            "id": "dormitorio",
            "name": "Dormitorio",
            "icon": "bed",
            "items": [
                { "id": "cama_individual_y_colchon", "name": "Cama Individual y Colchón", "price": 10, "volumen_m3": 1.2, "apilable": false },
                { "id": "cama_doble_y_colchon", "name": "Cama Doble y Colchón", "price": 10, "volumen_m3": 1.8, "apilable": false },
                { "id": "cama_king_size_y_colchon", "name": "Cama King Size y Colchón", "price": 10, "volumen_m3": 2.2, "apilable": false },
                { "id": "cama_nido___litera", "name": "Cama Nido / Litera", "price": 10, "volumen_m3": 2.5, "apilable": false },
                { "id": "cuna", "name": "Cuna", "price": 10, "volumen_m3": 0.6, "apilable": false },
                { "id": "armario_individual", "name": "Armario Individual", "price": 10, "volumen_m3": 1.0, "apilable": false },
                { "id": "armario_doble", "name": "Armario Doble", "price": 10, "volumen_m3": 2.0, "apilable": false },
                { "id": "armario_grande", "name": "Armario Grande", "price": 10, "volumen_m3": 3.0, "apilable": false },
                { "id": "comoda___sinfonier", "name": "Cómoda / Sinfonier", "price": 10, "volumen_m3": 0.6, "apilable": true },
                { "id": "cajonera_de_armario", "name": "Cajonera de Armario", "price": 10, "volumen_m3": 0.3, "apilable": true },
                { "id": "mesilla_de_noche", "name": "Mesilla de Noche", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "tocador", "name": "Tocador", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "zapatero", "name": "Zapatero", "price": 10, "volumen_m3": 0.4, "apilable": true },
                { "id": "cabecero_suelto", "name": "Cabecero Suelto", "price": 10, "volumen_m3": 0.3, "apilable": true },
                { "id": "baul___arca", "name": "Baúl / Arca", "price": 10, "volumen_m3": 0.5, "apilable": true },
                { "id": "espejo_vestidor", "name": "Espejo Vestidor", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "galan_de_noche___perchero", "name": "Galán de Noche / Perchero", "price": 10, "volumen_m3": 0.15, "apilable": false },
                { "id": "perchero_burro", "name": "Perchero Burro", "price": 10, "volumen_m3": 0.4, "apilable": true },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "price": 10, "volumen_m3": 0.15, "apilable": false },
                { "id": "alfombra", "name": "Alfombra", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "cesto_de_ropa_sucia", "name": "Cesto de Ropa Sucia", "price": 10, "volumen_m3": 0.15, "apilable": true }
            ]
        },
        {
            "id": "salon_comedor",
            "name": "Salón",
            "icon": "sofa",
            "items": [
                { "id": "sofa_de_2_plazas", "name": "Sofá de 2 plazas", "price": 10, "volumen_m3": 1.5, "apilable": false },
                { "id": "sofa_de_3_plazas", "name": "Sofá de 3 plazas", "price": 10, "volumen_m3": 2.0, "apilable": false },
                { "id": "sofa_con_chaise_longue", "name": "Sofá con Chaise Longue", "price": 10, "volumen_m3": 3.0, "apilable": false },
                { "id": "sofa_cama", "name": "Sofá Cama", "price": 10, "volumen_m3": 2.2, "apilable": false },
                { "id": "sillon___butaca", "name": "Sillón / Butaca", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "puff___reposapies", "name": "Puff / Reposapiés", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "puf_gigante", "name": "Puf Gigante", "price": 10, "volumen_m3": 0.6, "apilable": false },
                { "id": "mesa_de_centro", "name": "Mesa de Centro", "price": 10, "volumen_m3": 0.4, "apilable": true },
                { "id": "mesa_auxiliar", "name": "Mesa Auxiliar", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "mesa_de_television___mueble", "name": "Mesa de Televisión / Mueble", "price": 10, "volumen_m3": 0.8, "apilable": true },
                { "id": "mesa_de_comedor_pequeña", "name": "Mesa de Comedor Pequeña", "price": 10, "volumen_m3": 1.0, "apilable": true },
                { "id": "mesa_de_comedor_grande", "name": "Mesa de Comedor Grande", "price": 10, "volumen_m3": 1.5, "apilable": true },
                { "id": "silla_de_comedor", "name": "Silla de Comedor", "price": 10, "volumen_m3": 0.25, "apilable": true },
                { "id": "vitrina___aparador", "name": "Vitrina / Aparador", "price": 10, "volumen_m3": 1.5, "apilable": false },
                { "id": "estanteria", "name": "Estantería", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "televisor_grande", "name": "Televisor Grande", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "barra_de_sonido___home_cinema", "name": "Barra de Sonido / Home Cinema", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "piano_de_pared", "name": "Piano de Pared", "price": 10, "volumen_m3": 1.5, "apilable": false },
                { "id": "piano_de_cola", "name": "Piano de Cola", "price": 10, "volumen_m3": 3.5, "apilable": false },
                { "id": "reloj_de_pie", "name": "Reloj de Pie", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "estufa", "name": "Estufa", "price": 10, "volumen_m3": 0.4, "apilable": false },
                { "id": "ventilador_de_techo_o_pie", "name": "Ventilador de Techo o Pie", "price": 10, "volumen_m3": 0.2, "apilable": false },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "price": 10, "volumen_m3": 0.15, "apilable": false },
                { "id": "alfombra", "name": "Alfombra", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "obra_de_arte___cuadro_grande", "name": "Obra de arte / Cuadro Grande", "price": 10, "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "bano",
            "name": "Baño",
            "icon": "bath",
            "items": [
                { "id": "mueble_de_baño", "name": "Mueble de baño", "price": 10, "volumen_m3": 0.4, "apilable": true },
                { "id": "espejo_grande", "name": "Espejo Grande", "price": 10, "volumen_m3": 0.1, "apilable": false },
                { "id": "espejo_pequeño", "name": "Espejo Pequeño", "price": 10, "volumen_m3": 0.05, "apilable": true },
                { "id": "mampara_de_ducha", "name": "Mampara de Ducha", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "columna_de_hidromasaje", "name": "Columna de Hidromasaje", "price": 10, "volumen_m3": 0.2, "apilable": false },
                { "id": "cesto_de_ropa_sucia", "name": "Cesto de Ropa Sucia", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "cubo_de_basura", "name": "Cubo de Basura", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "estanteria_auxiliar_pequeña", "name": "Estantería auxiliar pequeña", "price": 10, "volumen_m3": 0.2, "apilable": true }
            ]
        },
        {
            "id": "electrodomesticos",
            "name": "Cocina",
            "icon": "fridge",
            "items": [
                { "id": "mesa_de_cocina", "name": "Mesa de Cocina", "price": 10, "volumen_m3": 0.6, "apilable": true },
                { "id": "mesa_de_comedor_pequeña", "name": "Mesa de Comedor Pequeña", "price": 10, "volumen_m3": 1.0, "apilable": true },
                { "id": "silla_de_cocina___comedor", "name": "Silla de Cocina / Comedor", "price": 10, "volumen_m3": 0.25, "apilable": true },
                { "id": "carrito_verdulero___auxiliar", "name": "Carrito Verdulero / Auxiliar", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "frigorifico_combi", "name": "Frigorífico Combi", "price": 10, "volumen_m3": 1.0, "apilable": false },
                { "id": "frigorifico_americano", "name": "Frigorífico Americano", "price": 10, "volumen_m3": 2.0, "apilable": false },
                { "id": "congelador_tipo_arcon", "name": "Congelador tipo Arcón", "price": 10, "volumen_m3": 1.2, "apilable": false },
                { "id": "lavadora", "name": "Lavadora", "price": 10, "volumen_m3": 0.4, "apilable": false },
                { "id": "lavavajillas", "name": "Lavavajillas", "price": 10, "volumen_m3": 0.4, "apilable": false },
                { "id": "secadora", "name": "Secadora", "price": 10, "volumen_m3": 0.4, "apilable": false },
                { "id": "horno", "name": "Horno", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "microondas", "name": "Microondas", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "vinoteca", "name": "Vinoteca", "price": 10, "volumen_m3": 0.4, "apilable": false },
                { "id": "cafetera_espresso", "name": "Cafetera Espresso", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "arrocera___pequeño_electrodomestico", "name": "Arrocera / Pequeño electrodoméstico", "price": 10, "volumen_m3": 0.05, "apilable": true },
                { "id": "cubo_de_basura", "name": "Cubo de Basura", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "tabla_de_planchar", "name": "Tabla de Planchar", "price": 10, "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "despacho",
            "name": "Despacho",
            "icon": "briefcase",
            "items": [
                { "id": "escritorio_de_oficina___estudio", "name": "Escritorio de Oficina / Estudio", "price": 10, "volumen_m3": 0.7, "apilable": false },
                { "id": "mesa_de_dibujo", "name": "Mesa de Dibujo", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "silla_de_oficina", "name": "Silla de Oficina", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "estanteria", "name": "Estantería", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "ordenador", "name": "Ordenador", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "monitor", "name": "Monitor", "price": 10, "volumen_m3": 0.05, "apilable": true },
                { "id": "impresora_multifuncion", "name": "Impresora Multifunción", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "televisor_pequeño", "name": "Televisor Pequeño", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "archivador_metalico", "name": "Archivador Metálico", "price": 10, "volumen_m3": 0.6, "apilable": false },
                { "id": "pizarra", "name": "Pizarra", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "lampara_de_pie", "name": "Lámpara de pie", "price": 10, "volumen_m3": 0.15, "apilable": false },
                { "id": "cubo_de_basura___papelera", "name": "Cubo de Basura / Papelera", "price": 10, "volumen_m3": 0.1, "apilable": true }
            ]
        },
        {
            "id": "terraza_jardin",
            "name": "Terraza",
            "icon": "sun",
            "items": [
                { "id": "mesa_de_jardin", "name": "Mesa de Jardín", "price": 10, "volumen_m3": 0.8, "apilable": true },
                { "id": "silla_de_jardin", "name": "Silla de Jardín", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "conjunto_sofas_exterior", "name": "Conjunto Sofás Exterior", "price": 10, "volumen_m3": 3.0, "apilable": false },
                { "id": "tumbona", "name": "Tumbona", "price": 10, "volumen_m3": 0.4, "apilable": true },
                { "id": "sombrilla_con_base", "name": "Sombrilla con Base", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "barbacoa", "name": "Barbacoa", "price": 10, "volumen_m3": 0.6, "apilable": false },
                { "id": "armario_de_exterior", "name": "Armario de Exterior", "price": 10, "volumen_m3": 1.0, "apilable": false },
                { "id": "maceta_grande___jardinera", "name": "Maceta Grande / Jardinera", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "cortacesped", "name": "Cortacésped", "price": 10, "volumen_m3": 0.5, "apilable": false },
                { "id": "bicicleta", "name": "Bicicleta", "price": 10, "volumen_m3": 0.4, "apilable": false }
            ]
        },
        {
            "id": "varios",
            "name": "Cajas y varios",
            "icon": "box",
            "items": [
                { "id": "caja_grande", "name": "Caja Grande", "price": 10, "volumen_m3": 0.15, "apilable": true },
                { "id": "caja_mediana", "name": "Caja Mediana", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "caja_pequeña", "name": "Caja Pequeña", "price": 10, "volumen_m3": 0.05, "apilable": true },
                { "id": "maleta_grande", "name": "Maleta Grande", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "bolsa_de_viaje___deporte", "name": "Bolsa de Viaje / Deporte", "price": 10, "volumen_m3": 0.05, "apilable": true },
                { "id": "trona_de_bebe", "name": "Trona de Bebé", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "cambiador", "name": "Cambiador", "price": 10, "volumen_m3": 0.5, "apilable": false },
                { "id": "cochecito___carrito_de_bebe", "name": "Cochecito / Carrito de Bebé", "price": 10, "volumen_m3": 0.3, "apilable": true },
                { "id": "parque_infantil___cuna_parque", "name": "Parque Infantil / Cuna parque", "price": 10, "volumen_m3": 0.2, "apilable": true },
                { "id": "caja_de_juguetes_grande", "name": "Caja de Juguetes Grande", "price": 10, "volumen_m3": 0.25, "apilable": true },
                { "id": "cinta_de_correr", "name": "Cinta de Correr", "price": 10, "volumen_m3": 1.5, "apilable": false },
                { "id": "bicicleta_estatica___eliptica", "name": "Bicicleta Estática / Elíptica", "price": 10, "volumen_m3": 1.0, "apilable": false },
                { "id": "banco_de_pesas", "name": "Banco de Pesas", "price": 10, "volumen_m3": 0.5, "apilable": true },
                { "id": "saco_de_boxeo", "name": "Saco de Boxeo", "price": 10, "volumen_m3": 0.3, "apilable": false },
                { "id": "mesa_de_ping_pong", "name": "Mesa de Ping-Pong", "price": 10, "volumen_m3": 1.2, "apilable": true },
                { "id": "futbolin", "name": "Futbolín", "price": 10, "volumen_m3": 1.5, "apilable": false },
                { "id": "guitarra", "name": "Guitarra", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "escalera_de_mano", "name": "Escalera de Mano", "price": 10, "volumen_m3": 0.3, "apilable": true },
                { "id": "caseta_de_perro", "name": "Caseta de Perro", "price": 10, "volumen_m3": 0.8, "apilable": false },
                { "id": "tabla_de_surf___paddle_surf", "name": "Tabla de Surf / Paddle Surf", "price": 10, "volumen_m3": 0.3, "apilable": true },
                { "id": "esquis___snowboard", "name": "Esquís / Snowboard", "price": 10, "volumen_m3": 0.1, "apilable": true },
                { "id": "juego_de_4_neumaticos", "name": "Juego de 4 Neumáticos", "price": 10, "volumen_m3": 0.8, "apilable": true },
                { "id": "caja_de_herramientas_grande", "name": "Caja de Herramientas Grande", "price": 10, "volumen_m3": 0.15, "apilable": false },
                { "id": "carretilla", "name": "Carretilla", "price": 10, "volumen_m3": 0.4, "apilable": false }
            ]
        }
    ]
};

function loadFurnitureData() {
    // La comprobación de versión ya se hace en loadInventory, pero por si se carga antes:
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
        if (p.base_fee) document.getElementById('base_fee').value = p.base_fee;
    }

    const savedConfig = localStorage.getItem('pompa_furniture_config');
    if (savedConfig) {
        currentFurnitureConfig = JSON.parse(savedConfig);
    } else {
        currentFurnitureConfig = JSON.parse(JSON.stringify(DEFAULT_FURNITURE_CONFIG));
    }
    renderFurnitureEditor();
}

function renderFurnitureEditor() {
    const container = document.getElementById('furniture-config-list');
    container.innerHTML = '';

    currentFurnitureConfig.sections.forEach((section, sIndex) => {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'section-card mb-4';
        sectionDiv.innerHTML = `
            <div class="section-header">
                <div class="section-title-group">
                    <div class="section-icon-preview">${SECTION_ICONS[section.icon] || UI_ICONS.package}</div>
                    <input type="text" value="${section.name}" onchange="updateSectionName(${sIndex}, this.value)">
                    <select onchange="updateSectionIcon(${sIndex}, this.value)">
                        <option value="bed" ${section.icon === 'bed' ? 'selected' : ''}>Cama</option>
                        <option value="sofa" ${section.icon === 'sofa' ? 'selected' : ''}>Sofá</option>
                        <option value="fridge" ${section.icon === 'fridge' ? 'selected' : ''}>Cocina</option>
                        <option value="box" ${section.icon === 'box' ? 'selected' : ''}>Cajas</option>
                        <option value="lamp" ${section.icon === 'lamp' ? 'selected' : ''}>Lámpara</option>
                    </select>
                </div>
                <button class="btn-icon-del" onclick="removeSection(${sIndex})">Eliminar</button>
            </div>
            <div class="items-list" id="items-${sIndex}">
                <!-- Items will be injected here -->
            </div>
            <div class="section-footer">
                <button class="btn-action" onclick="addItem(${sIndex})">+ Añadir Artículo</button>
            </div>
        `;
        container.appendChild(sectionDiv);

        const itemsList = sectionDiv.querySelector('.items-list');
        section.items.forEach((item, iIndex) => {
            const itemRow = document.createElement('div');
            itemRow.className = 'item-row';
            itemRow.innerHTML = `
                <input type="text" value="${item.name}" placeholder="Nombre del mueble" onchange="updateItemField(${sIndex}, ${iIndex}, 'name', this.value)">
                <input type="number" value="${item.price}" placeholder="Precio €" onchange="updateItemField(${sIndex}, ${iIndex}, 'price', this.value)">
                <input type="text" value="${item.dim_text || ''}" placeholder="Texto dim (ej: 50x50cm)" onchange="updateItemField(${sIndex}, ${iIndex}, 'dim_text', this.value)">
                <label style="font-size: 0.8rem; display: flex; align-items: center; gap: 5px;">
                    <input type="checkbox" ${item.has_dimensions ? 'checked' : ''} onchange="updateItemField(${sIndex}, ${iIndex}, 'has_dimensions', this.checked)">
                    Dimensiones?
                </label>
                <button class="btn-icon-del" onclick="removeItem(${sIndex}, ${iIndex})">×</button>
            `;
            itemsList.appendChild(itemRow);
        });
    });
}

function updateSectionName(sIndex, val) {
    currentFurnitureConfig.sections[sIndex].name = val;
    markUnsaved();
}

function updateSectionIcon(sIndex, val) {
    currentFurnitureConfig.sections[sIndex].icon = val;
    markUnsaved();
}

function addSection() {
    const id = 'sec_' + Date.now();
    currentFurnitureConfig.sections.push({
        id: id,
        name: 'Nueva Sección',
        icon: 'box',
        items: []
    });
    renderFurnitureEditor();
    markUnsaved();
}

function removeSection(sIndex) {
    if (confirm('¿Eliminar esta sección y todos sus muebles?')) {
        currentFurnitureConfig.sections.splice(sIndex, 1);
        renderFurnitureEditor();
        markUnsaved();
    }
}

function addItem(sIndex) {
    const id = 'item_' + Date.now();
    currentFurnitureConfig.sections[sIndex].items.push({
        id: id,
        name: 'Nuevo Artículo',
        price: 10,
        dim_text: ''
    });
    renderFurnitureEditor();
    markUnsaved();
}

function removeItem(sIndex, iIndex) {
    currentFurnitureConfig.sections[sIndex].items.splice(iIndex, 1);
    renderFurnitureEditor();
    markUnsaved();
}

function updateItemField(sIndex, iIndex, field, val) {
    if (field === 'price') val = parseFloat(val) || 0;
    if (field === 'has_dimensions') {
        currentFurnitureConfig.sections[sIndex].items[iIndex].dim_id = val ? `dim-${currentFurnitureConfig.sections[sIndex].items[iIndex].id}` : null;
    }
    currentFurnitureConfig.sections[sIndex].items[iIndex][field] = val;
    markUnsaved();
}

function markUnsaved() {
    const btn = document.getElementById('btn-save-furniture');
    btn.innerText = "Guardar Cambios Pendientes";
    btn.style.backgroundColor = "#f59e0b";
    document.getElementById('save-alert').classList.add('hidden');
}

/* ═══════════════════════════════════════════════════════════
   INVENTORY MANAGEMENT SYSTEM (Relacional: Padre → Variantes)
   ═══════════════════════════════════════════════════════════ */

const INVENTORY_CATEGORIES = ['Dormitorio', 'Salón', 'Baño', 'Cocina', 'Despacho', 'Terraza', 'Cajas y varios'];

// ── Tabla A: Muebles_Categorias (Elementos padre) ──
const DEFAULT_MUEBLES = [
    { id: 1, nombre: "Cama Individual y Colchón", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 2, nombre: "Cama Doble y Colchón", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 3, nombre: "Cama King Size y Colchón", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 4, nombre: "Cama Nido / Litera", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 5, nombre: "Cuna", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 6, nombre: "Armario Individual", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 7, nombre: "Armario Doble", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 8, nombre: "Armario Grande", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 9, nombre: "Cómoda / Sinfonier", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 10, nombre: "Cajonera de Armario", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 11, nombre: "Mesilla de Noche", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 12, nombre: "Tocador", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 13, nombre: "Zapatero", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 14, nombre: "Cabecero Suelto", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 15, nombre: "Baúl / Arca", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 16, nombre: "Espejo Vestidor", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 17, nombre: "Galán de Noche / Perchero", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 18, nombre: "Perchero Burro", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 19, nombre: "Televisor Pequeño", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 20, nombre: "Lámpara de pie", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 21, nombre: "Alfombra", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 22, nombre: "Cesto de Ropa Sucia", categoria: "Dormitorio", permite_medida_libre: false, estado: true },
    { id: 23, nombre: "Sofá de 2 plazas", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 24, nombre: "Sofá de 3 plazas", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 25, nombre: "Sofá con Chaise Longue", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 26, nombre: "Sofá Cama", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 27, nombre: "Sillón / Butaca", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 28, nombre: "Puff / Reposapiés", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 29, nombre: "Puf Gigante", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 30, nombre: "Mesa de Centro", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 31, nombre: "Mesa Auxiliar", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 32, nombre: "Mesa de Televisión / Mueble", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 33, nombre: "Mesa de Comedor Pequeña", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 34, nombre: "Mesa de Comedor Grande", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 35, nombre: "Silla de Comedor", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 36, nombre: "Vitrina / Aparador", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 37, nombre: "Estantería", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 38, nombre: "Televisor Pequeño", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 39, nombre: "Televisor Grande", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 40, nombre: "Barra de Sonido / Home Cinema", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 41, nombre: "Piano de Pared", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 42, nombre: "Piano de Cola", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 43, nombre: "Reloj de Pie", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 44, nombre: "Estufa", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 45, nombre: "Ventilador de Techo o Pie", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 46, nombre: "Lámpara de pie", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 47, nombre: "Alfombra", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 48, nombre: "Obra de arte / Cuadro Grande", categoria: "Salón", permite_medida_libre: false, estado: true },
    { id: 49, nombre: "Mueble de baño", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 50, nombre: "Espejo Grande", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 51, nombre: "Espejo Pequeño", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 52, nombre: "Mampara de Ducha", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 53, nombre: "Columna de Hidromasaje", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 54, nombre: "Cesto de Ropa Sucia", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 55, nombre: "Cubo de Basura", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 56, nombre: "Estantería auxiliar pequeña", categoria: "Baño", permite_medida_libre: false, estado: true },
    { id: 57, nombre: "Mesa de Cocina", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 58, nombre: "Mesa de Comedor Pequeña", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 59, nombre: "Silla de Cocina / Comedor", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 60, nombre: "Carrito Verdulero / Auxiliar", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 61, nombre: "Frigorífico Combi", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 62, nombre: "Frigorífico Americano", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 63, nombre: "Congelador tipo Arcón", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 64, nombre: "Lavadora", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 65, nombre: "Lavavajillas", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 66, nombre: "Secadora", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 67, nombre: "Horno", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 68, nombre: "Microondas", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 69, nombre: "Vinoteca", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 70, nombre: "Cafetera Espresso", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 71, nombre: "Arrocera / Pequeño electrodoméstico", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 72, nombre: "Cubo de Basura", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 73, nombre: "Tabla de Planchar", categoria: "Cocina", permite_medida_libre: false, estado: true },
    { id: 74, nombre: "Escritorio de Oficina / Estudio", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 75, nombre: "Mesa de Dibujo", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 76, nombre: "Silla de Oficina", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 77, nombre: "Estantería", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 78, nombre: "Ordenador", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 79, nombre: "Monitor", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 80, nombre: "Impresora Multifunción", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 81, nombre: "Televisor Pequeño", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 82, nombre: "Archivador Metálico", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 83, nombre: "Pizarra", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 84, nombre: "Lámpara de pie", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 85, nombre: "Cubo de Basura / Papelera", categoria: "Despacho", permite_medida_libre: false, estado: true },
    { id: 86, nombre: "Mesa de Jardín", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 87, nombre: "Silla de Jardín", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 88, nombre: "Conjunto Sofás Exterior", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 89, nombre: "Tumbona", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 90, nombre: "Sombrilla con Base", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 91, nombre: "Barbacoa", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 92, nombre: "Armario de Exterior", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 93, nombre: "Maceta Grande / Jardinera", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 94, nombre: "Cortacésped", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 95, nombre: "Bicicleta", categoria: "Terraza", permite_medida_libre: false, estado: true },
    { id: 96, nombre: "Caja Grande", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 97, nombre: "Caja Mediana", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 98, nombre: "Caja Pequeña", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 99, nombre: "Maleta Grande", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 100, nombre: "Bolsa de Viaje / Deporte", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 101, nombre: "Trona de Bebé", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 102, nombre: "Cambiador", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 103, nombre: "Cochecito / Carrito de Bebé", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 104, nombre: "Parque Infantil / Cuna parque", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 105, nombre: "Caja de Juguetes Grande", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 106, nombre: "Cinta de Correr", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 107, nombre: "Bicicleta Estática / Elíptica", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 108, nombre: "Banco de Pesas", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 109, nombre: "Saco de Boxeo", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 110, nombre: "Mesa de Ping-Pong", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 111, nombre: "Futbolín", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 112, nombre: "Guitarra", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 113, nombre: "Escalera de Mano", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 114, nombre: "Caseta de Perro", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 115, nombre: "Tabla de Surf / Paddle Surf", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 116, nombre: "Esquís / Snowboard", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 117, nombre: "Juego de 4 Neumáticos", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 118, nombre: "Caja de Herramientas Grande", categoria: "Cajas y varios", permite_medida_libre: false, estado: true },
    { id: 119, nombre: "Carretilla", categoria: "Cajas y varios", permite_medida_libre: false, estado: true }
];

// ── Tabla B: Muebles_Variantes ──
// Campos: id, mueble_id, etiqueta, volumen_m3, suplemento_montaje_eur, coste_embalaje_eur, requiere_grua
const DEFAULT_VARIANTES = [
    { id: 1, mueble_id: 1, etiqueta: "Estándar", volumen_m3: 1.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 2, mueble_id: 2, etiqueta: "Estándar", volumen_m3: 1.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 3, mueble_id: 3, etiqueta: "Estándar", volumen_m3: 2.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 4, mueble_id: 4, etiqueta: "Estándar", volumen_m3: 2.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 5, mueble_id: 5, etiqueta: "Estándar", volumen_m3: 0.6, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 6, mueble_id: 6, etiqueta: "Estándar", volumen_m3: 1.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 7, mueble_id: 7, etiqueta: "Estándar", volumen_m3: 2.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 8, mueble_id: 8, etiqueta: "Estándar", volumen_m3: 3.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 9, mueble_id: 9, etiqueta: "Estándar", volumen_m3: 0.6, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 10, mueble_id: 10, etiqueta: "Estándar", volumen_m3: 0.3, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 11, mueble_id: 11, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 12, mueble_id: 12, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 13, mueble_id: 13, etiqueta: "Estándar", volumen_m3: 0.4, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 14, mueble_id: 14, etiqueta: "Estándar", volumen_m3: 0.3, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 15, mueble_id: 15, etiqueta: "Estándar", volumen_m3: 0.5, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 16, mueble_id: 16, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 17, mueble_id: 17, etiqueta: "Estándar", volumen_m3: 0.15, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 18, mueble_id: 18, etiqueta: "Estándar", volumen_m3: 0.4, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 19, mueble_id: 19, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 20, mueble_id: 20, etiqueta: "Estándar", volumen_m3: 0.15, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 21, mueble_id: 21, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 22, mueble_id: 22, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 23, mueble_id: 23, etiqueta: "Estándar", volumen_m3: 1.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 24, mueble_id: 24, etiqueta: "Estándar", volumen_m3: 2.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 25, mueble_id: 25, etiqueta: "Estándar", volumen_m3: 3.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 26, mueble_id: 26, etiqueta: "Estándar", volumen_m3: 2.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 27, mueble_id: 27, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 28, mueble_id: 28, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 29, mueble_id: 29, etiqueta: "Estándar", volumen_m3: 0.6, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 30, mueble_id: 30, etiqueta: "Estándar", volumen_m3: 0.4, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 31, mueble_id: 31, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 32, mueble_id: 32, etiqueta: "Estándar", volumen_m3: 0.8, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 33, mueble_id: 33, etiqueta: "Estándar", volumen_m3: 1.0, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 34, mueble_id: 34, etiqueta: "Estándar", volumen_m3: 1.5, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 35, mueble_id: 35, etiqueta: "Estándar", volumen_m3: 0.25, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 36, mueble_id: 36, etiqueta: "Estándar", volumen_m3: 1.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 37, mueble_id: 37, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 38, mueble_id: 38, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 39, mueble_id: 39, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 40, mueble_id: 40, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 41, mueble_id: 41, etiqueta: "Estándar", volumen_m3: 1.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 42, mueble_id: 42, etiqueta: "Estándar", volumen_m3: 3.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 43, mueble_id: 43, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 44, mueble_id: 44, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 45, mueble_id: 45, etiqueta: "Estándar", volumen_m3: 0.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 46, mueble_id: 46, etiqueta: "Estándar", volumen_m3: 0.15, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 47, mueble_id: 47, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 48, mueble_id: 48, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 49, mueble_id: 49, etiqueta: "Estándar", volumen_m3: 0.4, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 50, mueble_id: 50, etiqueta: "Estándar", volumen_m3: 0.1, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 51, mueble_id: 51, etiqueta: "Estándar", volumen_m3: 0.05, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 52, mueble_id: 52, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 53, mueble_id: 53, etiqueta: "Estándar", volumen_m3: 0.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 54, mueble_id: 54, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 55, mueble_id: 55, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 56, mueble_id: 56, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 57, mueble_id: 57, etiqueta: "Estándar", volumen_m3: 0.6, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 58, mueble_id: 58, etiqueta: "Estándar", volumen_m3: 1.0, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 59, mueble_id: 59, etiqueta: "Estándar", volumen_m3: 0.25, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 60, mueble_id: 60, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 61, mueble_id: 61, etiqueta: "Estándar", volumen_m3: 1.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 62, mueble_id: 62, etiqueta: "Estándar", volumen_m3: 2.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 63, mueble_id: 63, etiqueta: "Estándar", volumen_m3: 1.2, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 64, mueble_id: 64, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 65, mueble_id: 65, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 66, mueble_id: 66, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 67, mueble_id: 67, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 68, mueble_id: 68, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 69, mueble_id: 69, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 70, mueble_id: 70, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 71, mueble_id: 71, etiqueta: "Estándar", volumen_m3: 0.05, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 72, mueble_id: 72, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 73, mueble_id: 73, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 74, mueble_id: 74, etiqueta: "Estándar", volumen_m3: 0.7, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 75, mueble_id: 75, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 76, mueble_id: 76, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 77, mueble_id: 77, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 78, mueble_id: 78, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 79, mueble_id: 79, etiqueta: "Estándar", volumen_m3: 0.05, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 80, mueble_id: 80, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 81, mueble_id: 81, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 82, mueble_id: 82, etiqueta: "Estándar", volumen_m3: 0.6, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 83, mueble_id: 83, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 84, mueble_id: 84, etiqueta: "Estándar", volumen_m3: 0.15, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 85, mueble_id: 85, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 86, mueble_id: 86, etiqueta: "Estándar", volumen_m3: 0.8, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 87, mueble_id: 87, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 88, mueble_id: 88, etiqueta: "Estándar", volumen_m3: 3.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 89, mueble_id: 89, etiqueta: "Estándar", volumen_m3: 0.4, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 90, mueble_id: 90, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 91, mueble_id: 91, etiqueta: "Estándar", volumen_m3: 0.6, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 92, mueble_id: 92, etiqueta: "Estándar", volumen_m3: 1.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 93, mueble_id: 93, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 94, mueble_id: 94, etiqueta: "Estándar", volumen_m3: 0.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 95, mueble_id: 95, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 96, mueble_id: 96, etiqueta: "Estándar", volumen_m3: 0.15, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 97, mueble_id: 97, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 98, mueble_id: 98, etiqueta: "Estándar", volumen_m3: 0.05, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 99, mueble_id: 99, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 100, mueble_id: 100, etiqueta: "Estándar", volumen_m3: 0.05, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 101, mueble_id: 101, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 102, mueble_id: 102, etiqueta: "Estándar", volumen_m3: 0.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 103, mueble_id: 103, etiqueta: "Estándar", volumen_m3: 0.3, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 104, mueble_id: 104, etiqueta: "Estándar", volumen_m3: 0.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 105, mueble_id: 105, etiqueta: "Estándar", volumen_m3: 0.25, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 106, mueble_id: 106, etiqueta: "Estándar", volumen_m3: 1.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 107, mueble_id: 107, etiqueta: "Estándar", volumen_m3: 1.0, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 108, mueble_id: 108, etiqueta: "Estándar", volumen_m3: 0.5, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 109, mueble_id: 109, etiqueta: "Estándar", volumen_m3: 0.3, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 110, mueble_id: 110, etiqueta: "Estándar", volumen_m3: 1.2, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 111, mueble_id: 111, etiqueta: "Estándar", volumen_m3: 1.5, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 112, mueble_id: 112, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 113, mueble_id: 113, etiqueta: "Estándar", volumen_m3: 0.3, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 114, mueble_id: 114, etiqueta: "Estándar", volumen_m3: 0.8, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 115, mueble_id: 115, etiqueta: "Estándar", volumen_m3: 0.3, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 116, mueble_id: 116, etiqueta: "Estándar", volumen_m3: 0.1, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 117, mueble_id: 117, etiqueta: "Estándar", volumen_m3: 0.8, apilable: true, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 118, mueble_id: 118, etiqueta: "Estándar", volumen_m3: 0.15, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 119, mueble_id: 119, etiqueta: "Estándar", volumen_m3: 0.4, apilable: false, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false }
];

// ── Estado ──
let mueblesCategorias = [];
let mueblesVariantes = [];
let inventorySort = { field: 'nombre', asc: true };
let currentInvTab = 'list';
let modalVariantes = [];

// Versión del catálogo → al cambiarla, se fuerza la recarga de los datos por defecto
const CATALOG_VERSION = '2.3.0';

// ── Carga y persistencia ──
function loadInventory() {
    // Si la versión del catálogo cambió, limpiamos los datos cacheados
    const savedVersion = localStorage.getItem('pompa_catalog_version');
    if (savedVersion !== CATALOG_VERSION) {
        localStorage.removeItem('pompa_furniture_config');
        localStorage.removeItem('pompa_muebles');
        localStorage.removeItem('pompa_variantes');
        localStorage.setItem('pompa_catalog_version', CATALOG_VERSION);
    }

    const savedM = localStorage.getItem('pompa_muebles');
    const savedV = localStorage.getItem('pompa_variantes');
    if (savedM && savedV) {
        mueblesCategorias = JSON.parse(savedM);
        mueblesVariantes = JSON.parse(savedV);
    } else {
        mueblesCategorias = JSON.parse(JSON.stringify(DEFAULT_MUEBLES));
        mueblesVariantes = JSON.parse(JSON.stringify(DEFAULT_VARIANTES));
        saveInventoryToStorage();
    }
    renderInventory();
    updateInventoryStats();
}

function saveInventoryToStorage() {
    localStorage.setItem('pompa_muebles', JSON.stringify(mueblesCategorias));
    localStorage.setItem('pompa_variantes', JSON.stringify(mueblesVariantes));
}

function getNextMuebleId() {
    return mueblesCategorias.length === 0 ? 1 : Math.max(...mueblesCategorias.map(m => m.id)) + 1;
}

function getNextVarianteId() {
    return mueblesVariantes.length === 0 ? 1 : Math.max(...mueblesVariantes.map(v => v.id)) + 1;
}

function getVariantesForMueble(muebleId) {
    return mueblesVariantes.filter(v => v.mueble_id === muebleId);
}

// ── Filtrado y ordenación ──
function getFilteredMuebles() {
    const search = (document.getElementById('inv-search')?.value || '').toLowerCase().trim();
    const catFilter = document.getElementById('inv-filter-cat')?.value || '';
    const estadoFilter = document.getElementById('inv-filter-estado')?.value || '';

    let items = [...mueblesCategorias];

    if (search) {
        items = items.filter(m => m.nombre.toLowerCase().includes(search));
    }
    if (catFilter) {
        items = items.filter(m => m.categoria === catFilter);
    }
    if (estadoFilter !== '') {
        items = items.filter(m => m.estado === (estadoFilter === 'true'));
    }

    items.sort((a, b) => {
        let va, vb;
        if (inventorySort.field === 'variantes') {
            va = getVariantesForMueble(a.id).length;
            vb = getVariantesForMueble(b.id).length;
        } else {
            va = a[inventorySort.field];
            vb = b[inventorySort.field];
        }
        if (typeof va === 'string') va = va.toLowerCase();
        if (typeof vb === 'string') vb = vb.toLowerCase();
        if (typeof va === 'boolean') { va = va ? 1 : 0; vb = vb ? 1 : 0; }
        if (va < vb) return inventorySort.asc ? -1 : 1;
        if (va > vb) return inventorySort.asc ? 1 : -1;
        return 0;
    });

    return items;
}

function filterInventory() { renderInventory(); }

function sortInventory(field) {
    if (inventorySort.field === field) {
        inventorySort.asc = !inventorySort.asc;
    } else {
        inventorySort.field = field;
        inventorySort.asc = true;
    }
    renderInventory();
}

// ── Render principal ──
function renderInventory() {
    const items = getFilteredMuebles();
    renderInventoryTable(items);
    renderInventoryCards(items);
}

function renderInventoryTable(items) {
    const tbody = document.getElementById('inv-table-body');
    const emptyMsg = document.getElementById('inv-empty-list');
    if (!tbody) return;

    if (items.length === 0) {
        tbody.innerHTML = '';
        emptyMsg?.classList.remove('hidden');
        return;
    }
    emptyMsg?.classList.add('hidden');

    tbody.innerHTML = items.map(mueble => {
        const variants = getVariantesForMueble(mueble.id);
        const catClass = 'cat-' + mueble.categoria.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const hasGrua = variants.some(v => v.requiere_grua);
        return `
        <tr class="${mueble.estado ? '' : 'inactive-row'}" onclick="openInventoryModal(${mueble.id})" style="cursor:pointer">
            <td>
                <div class="inv-mueble-name">
                    <strong>${escapeHtml(mueble.nombre)}</strong>
                    ${hasGrua ? '<span class="inv-bool-yes" title="Alguna variante requiere grúa" style="margin-left:8px;font-size:.7rem">⚠</span>' : ''}
                </div>
            </td>
            <td><span class="inv-variant-count">${variants.length} variante${variants.length !== 1 ? 's' : ''}</span></td>
            <td><div class="inv-badge inv-badge-${mueble.estado ? 'active' : 'inactive'}">${mueble.estado ? 'Activo' : 'Oculto'}</div></td>
            <td class="inv-td-actions" onclick="event.stopPropagation()">
                <button class="inv-btn-edit" onclick="openInventoryModal(${mueble.id})" title="Editar mueble">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="inv-btn-del" onclick="deleteMueble(${mueble.id})" title="Eliminar mueble">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
            </td>
        </tr>`;
    }).join('');
}

function renderInventoryCards(items) {
    const container = document.getElementById('inv-cards-container');
    const emptyMsg = document.getElementById('inv-empty-cards');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = '';
        emptyMsg?.classList.remove('hidden');
        return;
    }
    emptyMsg?.classList.add('hidden');

    const groups = {};
    INVENTORY_CATEGORIES.forEach(cat => { groups[cat] = []; });
    items.forEach(m => {
        if (!groups[m.categoria]) groups[m.categoria] = [];
        groups[m.categoria].push(m);
    });

    let html = '';
    Object.entries(groups).forEach(([cat, catItems]) => {
        if (catItems.length === 0) return;
        html += `
        <div class="inv-cards-category">
            <div class="inv-cards-category-header">
                <h3>${cat}</h3>
                <span class="cat-count">${catItems.length} mueble${catItems.length !== 1 ? 's' : ''}</span>
            </div>
            <div class="inv-cards-grid">
                ${catItems.map(mueble => {
            const variants = getVariantesForMueble(mueble.id);
            const hasGrua = variants.some(v => v.requiere_grua);
            const maxVol = variants.length > 0 ? Math.max(...variants.map(v => v.volumen_m3)) : 0;
            return `
                    <div class="inv-card ${mueble.estado ? '' : 'inactive-card'}" onclick="openInventoryModal(${mueble.id})">
                        <div class="inv-card-header">
                            <span class="inv-card-name">${escapeHtml(mueble.nombre)}</span>
                        </div>
                        <div class="inv-card-stats">
                            <div class="inv-card-stat">
                                <div class="inv-card-stat-label">Variantes</div>
                                <div class="inv-card-stat-value">${variants.length}</div>
                            </div>
                            <div class="inv-card-stat">
                                <div class="inv-card-stat-label">Vol. máx.</div>
                                <div class="inv-card-stat-value">${maxVol.toFixed(2)} m³</div>
                            </div>
                        </div>
                        <div class="inv-card-flags">
                            ${mueble.permite_medida_libre ? '<span class="inv-card-flag flag-medida">📐 Medida libre</span>' : ''}
                            ${hasGrua ? '<span class="inv-card-flag flag-crane">⚠ Grúa</span>' : ''}
                            ${!mueble.estado ? '<span class="inv-card-flag flag-inactive">⏸ Inactivo</span>' : ''}
                        </div>
                    </div>`;
        }).join('')}
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

// ── Estadísticas ──
function updateInventoryStats() {
    const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
    el('inv-stat-total', mueblesCategorias.length);
    el('inv-stat-variantes', mueblesVariantes.length);
    el('inv-stat-active', mueblesCategorias.filter(m => m.estado).length);
    el('inv-stat-crane', mueblesVariantes.filter(v => v.requiere_grua).length);
}

// ── Toggle Estado ──
function toggleMuebleEstado(muebleId, val) {
    const mueble = mueblesCategorias.find(m => m.id === muebleId);
    if (mueble) {
        mueble.estado = val;
        saveInventoryToStorage();
        renderInventory();
        updateInventoryStats();
        showInvToast(val ? 'Mueble activado' : 'Mueble desactivado');
    }
}

// ── Eliminar mueble (padre + hijos) ──
function deleteMueble(muebleId) {
    const mueble = mueblesCategorias.find(m => m.id === muebleId);
    if (!mueble) return;
    const vCount = getVariantesForMueble(muebleId).length;
    if (!confirm(`¿Eliminar "${mueble.nombre}" y sus ${vCount} variante(s)?\n\nEsta acción no se puede deshacer.`)) return;

    mueblesCategorias = mueblesCategorias.filter(m => m.id !== muebleId);
    mueblesVariantes = mueblesVariantes.filter(v => v.mueble_id !== muebleId);
    saveInventoryToStorage();
    renderInventory();
    updateInventoryStats();
    showInvToast('Mueble eliminado con todas sus variantes');
}

// ── Modal (Ficha Padre + Sub-tabla Variantes) ──
function openInventoryModal(muebleId) {
    const overlay = document.getElementById('inv-modal-overlay');
    const title = document.getElementById('inv-modal-title');

    if (muebleId) {
        const mueble = mueblesCategorias.find(m => m.id === muebleId);
        if (!mueble) return;
        title.textContent = 'Editar: ' + mueble.nombre;
        document.getElementById('inv-edit-id').value = mueble.id;
        document.getElementById('inv-edit-nombre').value = mueble.nombre;
        document.getElementById('inv-edit-categoria').value = mueble.categoria;
        document.getElementById('inv-edit-medida-libre').checked = mueble.permite_medida_libre;
        document.getElementById('inv-edit-estado').checked = mueble.estado;
        modalVariantes = JSON.parse(JSON.stringify(getVariantesForMueble(mueble.id)));
    } else {
        title.textContent = 'Nuevo Mueble';
        document.getElementById('inv-edit-id').value = '';
        document.getElementById('inv-edit-nombre').value = '';
        document.getElementById('inv-edit-categoria').value = 'Dormitorio';
        document.getElementById('inv-edit-medida-libre').checked = false;
        document.getElementById('inv-edit-estado').checked = true;
        modalVariantes = [];
    }

    renderModalVariantes();
    overlay.classList.remove('hidden');
    // Force reflow so animation re-triggers every time
    void overlay.offsetWidth;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeInventoryModal() {
    const overlay = document.getElementById('inv-modal-overlay');
    overlay.classList.remove('open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
}

function renderModalVariantes() {
    const container = document.getElementById('inv-variantes-list');
    if (!container) return;

    if (modalVariantes.length === 0) {
        container.innerHTML = '<p class="inv-variantes-empty">No hay variantes. Añade al menos una para que este mueble aparezca en la calculadora.</p>';
        return;
    }

    container.innerHTML = modalVariantes.map((v, idx) => `
        <div class="inv-variant-row">
            <div class="inv-variant-fields">
                <div class="inv-variant-field inv-variant-field-label">
                    <label>Etiqueta</label>
                    <input type="text" value="${escapeHtml(v.etiqueta)}" placeholder="Ej: 90cm, Grande..." onchange="updateModalVariante(${idx}, 'etiqueta', this.value)">
                </div>
                <div class="inv-variant-field">
                    <label>Vol. m³</label>
                    <input type="number" value="${v.volumen_m3}" step="0.01" min="0" placeholder="0.00" onchange="updateModalVariante(${idx}, 'volumen_m3', this.value)">
                </div>
                <div class="inv-variant-field">
                    <label>Montaje €</label>
                    <input type="number" value="${v.suplemento_montaje_eur}" step="0.5" min="0" placeholder="0" onchange="updateModalVariante(${idx}, 'suplemento_montaje_eur', this.value)">
                </div>
                <div class="inv-variant-field inv-variant-check">
                    <label class="inv-checkbox-label">
                        <input type="checkbox" ${v.apilable ? 'checked' : ''} onchange="updateModalVariante(${idx}, 'apilable', this.checked)">
                        <span class="inv-check-box"></span>
                        <span>Apilable</span>
                    </label>
                </div>
                <div class="inv-variant-field inv-variant-check">
                    <label class="inv-checkbox-label">
                        <input type="checkbox" ${v.requiere_grua ? 'checked' : ''} onchange="updateModalVariante(${idx}, 'requiere_grua', this.checked)">
                        <span class="inv-check-box"></span>
                        <span>Grúa</span>
                    </label>
                </div>
            </div>
            <button class="inv-btn-del" onclick="removeModalVariante(${idx})" title="Eliminar variante" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
        </div>
    `).join('');
}

function addModalVariante() {
    modalVariantes.push({
        id: 0, mueble_id: 0,
        etiqueta: '',
        volumen_m3: 0,
        apilable: false,
        suplemento_montaje_eur: 0,
        requiere_grua: false
    });
    renderModalVariantes();
    const list = document.getElementById('inv-variantes-list');
    if (list) setTimeout(() => list.scrollTop = list.scrollHeight, 50);
}

function removeModalVariante(idx) {
    modalVariantes.splice(idx, 1);
    renderModalVariantes();
}

function updateModalVariante(idx, field, value) {
    if (field === 'volumen_m3' || field === 'suplemento_montaje_eur') value = parseFloat(value) || 0;
    modalVariantes[idx][field] = value;
}

function saveInventoryItem() {
    const nombre = document.getElementById('inv-edit-nombre').value.trim();
    if (!nombre) {
        alert('El nombre del mueble es obligatorio.');
        document.getElementById('inv-edit-nombre').focus();
        return;
    }

    for (let i = 0; i < modalVariantes.length; i++) {
        if (!(modalVariantes[i].etiqueta || '').trim()) {
            alert('La variante #' + (i + 1) + ' necesita una etiqueta.');
            return;
        }
    }

    const categoria = document.getElementById('inv-edit-categoria').value;
    const medidaLibre = document.getElementById('inv-edit-medida-libre').checked;
    const estado = document.getElementById('inv-edit-estado').checked;
    const editId = document.getElementById('inv-edit-id').value;

    let muebleId;
    if (editId) {
        muebleId = parseInt(editId);
        const mueble = mueblesCategorias.find(m => m.id === muebleId);
        if (mueble) {
            mueble.nombre = nombre;
            mueble.categoria = categoria;
            mueble.permite_medida_libre = medidaLibre;
            mueble.estado = estado;
        }
        mueblesVariantes = mueblesVariantes.filter(v => v.mueble_id !== muebleId);
        showInvToast('Mueble actualizado correctamente');
    } else {
        muebleId = getNextMuebleId();
        mueblesCategorias.push({ id: muebleId, nombre, categoria, permite_medida_libre: medidaLibre, estado });
        showInvToast('Nuevo mueble añadido al inventario');
    }

    let nextVarId = getNextVarianteId();
    modalVariantes.forEach(v => {
        mueblesVariantes.push({
            id: nextVarId++,
            mueble_id: muebleId,
            etiqueta: (v.etiqueta || '').trim(),
            volumen_m3: parseFloat(v.volumen_m3) || 0,
            apilable: !!v.apilable,
            suplemento_montaje_eur: parseFloat(v.suplemento_montaje_eur) || 0,
            requiere_grua: !!v.requiere_grua
        });
    });

    saveInventoryToStorage();
    renderInventory();
    updateInventoryStats();
    closeInventoryModal();
}

// ── Tabs ──
function switchInventoryTab(tab) {
    currentInvTab = tab;
    document.querySelectorAll('.inv-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.inv-view-panel').forEach(p => p.classList.add('hidden'));

    if (tab === 'list') {
        document.getElementById('inv-view-list')?.classList.remove('hidden');
        document.querySelectorAll('.inv-tab')[0]?.classList.add('active');
    } else {
        document.getElementById('inv-view-cards')?.classList.remove('hidden');
        document.querySelectorAll('.inv-tab')[1]?.classList.add('active');
    }
}

// ── CSV Export (Aplanado para Excel) ──
function exportInventoryCSV() {
    const headers = ['Categoria', 'Mueble', 'Permite_Medida_Libre', 'Estado', 'Variante', 'Volumen_m3', 'Suplemento_Montaje', 'Requiere_Grua'];
    const rows = [];

    mueblesCategorias.forEach(mueble => {
        const variants = getVariantesForMueble(mueble.id);
        if (variants.length === 0) {
            rows.push([
                csvEscape(mueble.categoria), csvEscape(mueble.nombre),
                mueble.permite_medida_libre ? 'TRUE' : 'FALSE',
                mueble.estado ? 'TRUE' : 'FALSE',
                '', '', '', ''
            ].join(','));
        } else {
            variants.forEach(v => {
                rows.push([
                    csvEscape(mueble.categoria), csvEscape(mueble.nombre),
                    mueble.permite_medida_libre ? 'TRUE' : 'FALSE',
                    mueble.estado ? 'TRUE' : 'FALSE',
                    csvEscape(v.etiqueta), v.volumen_m3, v.suplemento_montaje_eur,
                    v.requiere_grua ? 'TRUE' : 'FALSE'
                ].join(','));
            });
        }
    });

    const csvContent = '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventario_lapompa_' + new Date().toISOString().slice(0, 10) + '.csv';
    a.click();
    URL.revokeObjectURL(url);
    showInvToast('CSV exportado correctamente');
}

function csvEscape(val) {
    if (typeof val !== 'string') return val;
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
        return '"' + val.replace(/"/g, '""') + '"';
    }
    return val;
}

// ── CSV Import (Aplanado → Relacional) ──
function importInventoryCSV(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!confirm('¿Importar este archivo CSV?\n\nEsto reemplazará TODOS los muebles y variantes actuales del inventario.')) {
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const text = e.target.result;
            const lines = text.split(/\r?\n/).filter(l => l.trim());
            if (lines.length < 2) throw new Error('El archivo está vacío o no tiene datos.');

            const headers = parseCSVLine(lines[0]).map(h => h.trim());
            const findH = name => headers.findIndex(h => h.toLowerCase() === name.toLowerCase());
            if (findH('Mueble') < 0 && findH('mueble') < 0) throw new Error('Falta la columna obligatoria: "Mueble"');
            if (findH('Categoria') < 0 && findH('categoria') < 0) throw new Error('Falta la columna obligatoria: "Categoria"');

            const rawRows = [];
            for (let i = 1; i < lines.length; i++) {
                const values = parseCSVLine(lines[i]);
                if (values.length < 2) continue;
                const row = {};
                headers.forEach((h, idx) => { row[h] = (values[idx] || '').trim(); });
                rawRows.push(row);
            }

            const muebleMap = new Map();
            const variantesByKey = new Map();

            rawRows.forEach(row => {
                const cat = row['Categoria'] || row['categoria'] || 'Especiales';
                const nombre = row['Mueble'] || row['mueble'] || 'Sin nombre';
                const key = cat + '|' + nombre;

                if (!muebleMap.has(key)) {
                    muebleMap.set(key, {
                        nombre,
                        categoria: INVENTORY_CATEGORIES.includes(cat) ? cat : 'Especiales',
                        permite_medida_libre: (row['Permite_Medida_Libre'] || '').toUpperCase() === 'TRUE',
                        estado: (row['Estado'] || 'TRUE').toUpperCase() !== 'FALSE'
                    });
                    variantesByKey.set(key, []);
                }

                const variante = row['Variante'] || row['variante'] || '';
                if (variante) {
                    variantesByKey.get(key).push({
                        etiqueta: variante,
                        volumen_m3: parseFloat(row['Volumen_m3'] || row['volumen_m3']) || 0,
                        suplemento_montaje_eur: parseFloat(row['Suplemento_Montaje'] || row['suplemento_montaje_eur']) || 0,
                        requiere_grua: (row['Requiere_Grua'] || row['requiere_grua'] || '').toUpperCase() === 'TRUE'
                    });
                }
            });

            const newMuebles = [];
            const newVariantes = [];
            let mid = 1, vid = 1;

            muebleMap.forEach((mData, key) => {
                const muebleId = mid++;
                newMuebles.push({ id: muebleId, nombre: mData.nombre, categoria: mData.categoria, permite_medida_libre: mData.permite_medida_libre, estado: mData.estado });
                (variantesByKey.get(key) || []).forEach(vData => {
                    newVariantes.push({ id: vid++, mueble_id: muebleId, etiqueta: vData.etiqueta, volumen_m3: vData.volumen_m3, suplemento_montaje_eur: vData.suplemento_montaje_eur, requiere_grua: vData.requiere_grua });
                });
            });

            mueblesCategorias = newMuebles;
            mueblesVariantes = newVariantes;
            saveInventoryToStorage();
            renderInventory();
            updateInventoryStats();
            showInvToast(newMuebles.length + ' muebles y ' + newVariantes.length + ' variantes importadas');
        } catch (err) {
            alert('Error al importar el CSV:\n' + err.message);
        }
        event.target.value = '';
    };
    reader.readAsText(file, 'UTF-8');
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (inQuotes) {
            if (char === '"') {
                if (i + 1 < line.length && line[i + 1] === '"') { current += '"'; i++; }
                else { inQuotes = false; }
            } else { current += char; }
        } else {
            if (char === '"') { inQuotes = true; }
            else if (char === ',' || char === ';') { result.push(current); current = ''; }
            else { current += char; }
        }
    }
    result.push(current);
    return result;
}

// ── Helpers ──
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function showInvToast(message) {
    document.querySelectorAll('.inv-toast').forEach(t => t.remove());
    const toast = document.createElement('div');
    toast.className = 'inv-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.classList.add('show'); });
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}



function saveFurnitureConfig() {
    const baseFee = parseFloat(document.getElementById('base_fee').value) || 150;

    // Save furniture config
    localStorage.setItem('pompa_furniture_config', JSON.stringify(currentFurnitureConfig));

    // Legacy sync for base fee
    const savedPrices = localStorage.getItem('pompa_prices') ? JSON.parse(localStorage.getItem('pompa_prices')) : {};
    savedPrices.base_fee = baseFee;
    localStorage.setItem('pompa_prices', JSON.stringify(savedPrices));

    // UI Feedback
    const btn = document.getElementById('btn-save-furniture');
    btn.innerText = "Configuración Guardada";
    btn.style.backgroundColor = "var(--success)";

    document.getElementById('save-alert').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('save-alert').classList.add('hidden');
    }, 3000);
}


/* ═══════════════════════════════════════════════════════════
   DISPONIBILIDAD Y CALENDARIO
   ═══════════════════════════════════════════════════════════ */

const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

function loadCalendarSettings() {
    const savedBlocked = localStorage.getItem('pompa_blocked_dates');
    if (savedBlocked) adminCalendarState.blockedDates = JSON.parse(savedBlocked);
    else adminCalendarState.blockedDates = [];

    const savedSurcharge = localStorage.getItem('pompa_weekend_surcharge');
    if (savedSurcharge) {
        document.getElementById('weekend_surcharge').value = savedSurcharge;
    }
}

function saveCalendarSettings() {
    const surcharge = document.getElementById('weekend_surcharge').value;
    localStorage.setItem('pompa_weekend_surcharge', surcharge);
    localStorage.setItem('pompa_blocked_dates', JSON.stringify(adminCalendarState.blockedDates));
}

function renderAdminCalendar() {
    const grid = document.getElementById('admin-cal-grid');
    const monthLbl = document.getElementById('admin-cal-month');
    if (!grid || !monthLbl) return;

    grid.innerHTML = '';
    monthLbl.textContent = `${monthNames[adminCalendarState.month]} ${adminCalendarState.year}`;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDay = new Date(adminCalendarState.year, adminCalendarState.month, 1).getDay();
    const firstDayAdjusted = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(adminCalendarState.year, adminCalendarState.month + 1, 0).getDate();

    for (let i = 0; i < firstDayAdjusted; i++) {
        const empty = document.createElement('div');
        empty.className = 'admin-cal-day empty';
        grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(adminCalendarState.year, adminCalendarState.month, d);
        const dateStr = date.toISOString().split('T')[0];
        const isBlocked = adminCalendarState.blockedDates.includes(dateStr);
        const isToday = date.getTime() === today.getTime();

        const div = document.createElement('div');
        div.className = `admin-cal-day ${isBlocked ? 'blocked' : ''} ${isToday ? 'today' : ''}`;
        div.innerHTML = `<span class="d-num">${d}</span>`;
        div.onclick = () => toggleDateBlock(dateStr);
        grid.appendChild(div);
    }
}

function changeAdminMonth(dir) {
    adminCalendarState.month += dir;
    if (adminCalendarState.month > 11) {
        adminCalendarState.month = 0;
        adminCalendarState.year++;
    } else if (adminCalendarState.month < 0) {
        adminCalendarState.month = 11;
        adminCalendarState.year--;
    }
    renderAdminCalendar();
}

function toggleDateBlock(dateStr) {
    const index = adminCalendarState.blockedDates.indexOf(dateStr);
    if (index > -1) {
        adminCalendarState.blockedDates.splice(index, 1);
    } else {
        adminCalendarState.blockedDates.push(dateStr);
    }
    saveCalendarSettings();
    renderAdminCalendar();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFurnitureData();
    loadInventory();
});
