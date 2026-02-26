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
    sections: [
        {
            id: 'dormitorio',
            name: 'Dormitorio',
            icon: 'bed',
            items: [
                { id: 'cama', name: 'Cama', price: 30, has_dimensions: true, dim_id: 'dim-cama' },
                { id: 'armario', name: 'Armario', price: 45, has_dimensions: true, dim_id: 'dim-armario' },
                { id: 'zapatero', name: 'Zapatero', price: 12 },
                { id: 'mesita_noche', name: 'Mesita de noche', price: 10 },
                { id: 'comoda', name: 'Cómoda / Sinfonier', price: 25 }
            ]
        },
        {
            id: 'salon_comedor',
            name: 'Salón',
            icon: 'sofa',
            items: [
                { id: 'sofa', name: 'Sofá', price: 45, has_dimensions: true, dim_id: 'dim-sofa' },
                { id: 'mesa_comedor', name: 'Mesa de comedor', price: 30, has_dimensions: true, dim_id: 'dim-mesa-comedor' },
                { id: 'mueble_comedor', name: 'Mueble de comedor', price: 35, has_dimensions: true, dim_id: 'dim-mueble-comedor' },
                { id: 'estanteria', name: 'Estantería / Librería', price: 25, has_dimensions: true, dim_id: 'dim-estanteria' },
                { id: 'complementos_salon', name: 'Complementos', price: 15, has_dimensions: true, dim_id: 'dim-complementos' }
            ]
        },
        {
            id: 'recibidor',
            name: 'Recibidor',
            icon: 'lamp',
            items: [
                { id: 'espejo', name: 'Espejo', price: 12, has_dimensions: true, dim_id: 'dim-espejo' },
                { id: 'mueble_entrada', name: 'Mueble de entrada', price: 30, has_dimensions: true, dim_id: 'dim-mueble-entrada' }
            ]
        },
        {
            id: 'electrodomesticos',
            name: 'Cocina',
            icon: 'fridge',
            items: [
                { id: 'frigorifico', name: 'Frigorífico', price: 40, has_dimensions: true, dim_id: 'dim-frigorifico' },
                { id: 'lavado', name: 'Lavado', price: 35, has_dimensions: true, dim_id: 'dim-lavado' },
                { id: 'otros_cocina', name: 'Otros', price: 10, has_dimensions: true, dim_id: 'dim-otros-cocina' }
            ]
        },
        {
            id: 'despacho',
            name: 'Despacho',
            icon: 'lamp',
            items: [
                { id: 'escritorio', name: 'Escritorio', price: 25, has_dimensions: true, dim_id: 'dim-escritorio' },
                { id: 'silla_oficina', name: 'Silla', price: 15, has_dimensions: true, dim_id: 'dim-silla' },
                { id: 'television', name: 'Televisión', price: 18, has_dimensions: true, dim_id: 'dim-tv' }
            ]
        },
        {
            id: 'terraza_jardin',
            name: 'Terraza',
            icon: 'lamp',
            items: [
                { id: 'conjunto_jardin', name: 'Conjunto de jardín', price: 50, has_dimensions: true, dim_id: 'dim-conj-jardin' },
                { id: 'mesa_jardin', name: 'Mesa de jardín', price: 20, has_dimensions: true, dim_id: 'dim-mesa-jardin' },
                { id: 'sillas_exterior', name: 'Sillas de exterior', price: 8, has_dimensions: true, dim_id: 'dim-sillas-ext' },
                { id: 'sombrilla', name: 'Sombrilla', price: 8 },
                { id: 'maceta', name: 'Maceta / Jardinera', price: 10, has_dimensions: true, dim_id: 'dim-maceta' }
            ]
        },
        {
            id: 'cajas_bultos',
            name: 'Cajas',
            icon: 'box',
            items: [
                { id: 'bolsas', name: 'Bolsas', price: 3, has_dimensions: true, dim_id: 'dim-bolsas' },
                { id: 'equipaje', name: 'Equipaje', price: 8, has_dimensions: true, dim_id: 'dim-equipaje' },
                { id: 'cajas', name: 'Cajas', price: 5, has_dimensions: true, dim_id: 'dim-cajas' }
            ]
        },
        {
            id: 'varios',
            name: 'Varios',
            icon: 'box',
            items: [
                { id: 'infantil', name: 'Infantil', price: 20, has_dimensions: true, dim_id: 'dim-infantil' },
                { id: 'deporte_vehiculos', name: 'Deporte / Vehículos', price: 20, has_dimensions: true, dim_id: 'dim-deporte' },
                { id: 'iluminacion', name: 'Iluminación', price: 12, has_dimensions: true, dim_id: 'dim-iluminacion' },
                { id: 'especiales', name: 'Especiales', price: 80, has_dimensions: true, dim_id: 'dim-especiales' }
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

const INVENTORY_CATEGORIES = ['Dormitorio', 'Salón', 'Recibidor', 'Cocina', 'Despacho', 'Terraza', 'Cajas', 'Varios'];

// ── Tabla A: Muebles_Categorias (Elementos padre) ──
const DEFAULT_MUEBLES = [
    // ── 1. Dormitorio ──
    { id: 1, nombre: 'Cama', categoria: 'Dormitorio', permite_medida_libre: false, estado: true },
    { id: 2, nombre: 'Armario', categoria: 'Dormitorio', permite_medida_libre: true, estado: true },
    { id: 3, nombre: 'Zapatero', categoria: 'Dormitorio', permite_medida_libre: false, estado: true },
    { id: 4, nombre: 'Mesita de noche', categoria: 'Dormitorio', permite_medida_libre: false, estado: true },
    { id: 5, nombre: 'Cómoda / Sinfonier', categoria: 'Dormitorio', permite_medida_libre: false, estado: true },
    // ── 2. Salón ──
    { id: 6, nombre: 'Sofá', categoria: 'Salón', permite_medida_libre: false, estado: true },
    { id: 7, nombre: 'Mesa de comedor', categoria: 'Salón', permite_medida_libre: false, estado: true },
    { id: 8, nombre: 'Mueble de comedor', categoria: 'Salón', permite_medida_libre: true, estado: true },
    { id: 9, nombre: 'Estantería / Librería', categoria: 'Salón', permite_medida_libre: true, estado: true },
    { id: 10, nombre: 'Complementos', categoria: 'Salón', permite_medida_libre: false, estado: true },
    // ── 3. Recibidor ──
    { id: 11, nombre: 'Espejo', categoria: 'Recibidor', permite_medida_libre: false, estado: true },
    { id: 12, nombre: 'Mueble de entrada', categoria: 'Recibidor', permite_medida_libre: false, estado: true },
    // ── 4. Cocina ──
    { id: 13, nombre: 'Frigorífico', categoria: 'Cocina', permite_medida_libre: false, estado: true },
    { id: 14, nombre: 'Lavado', categoria: 'Cocina', permite_medida_libre: false, estado: true },
    { id: 15, nombre: 'Otros (Cocina)', categoria: 'Cocina', permite_medida_libre: false, estado: true },
    // ── 5. Despacho ──
    { id: 16, nombre: 'Escritorio', categoria: 'Despacho', permite_medida_libre: false, estado: true },
    { id: 17, nombre: 'Silla', categoria: 'Despacho', permite_medida_libre: false, estado: true },
    { id: 18, nombre: 'Televisión', categoria: 'Despacho', permite_medida_libre: false, estado: true },
    // ── 6. Terraza ──
    { id: 19, nombre: 'Conjunto de jardín', categoria: 'Terraza', permite_medida_libre: false, estado: true },
    { id: 20, nombre: 'Mesa de jardín', categoria: 'Terraza', permite_medida_libre: false, estado: true },
    { id: 21, nombre: 'Sillas de exterior', categoria: 'Terraza', permite_medida_libre: false, estado: true },
    { id: 22, nombre: 'Sombrilla', categoria: 'Terraza', permite_medida_libre: false, estado: true },
    { id: 23, nombre: 'Maceta / Jardinera', categoria: 'Terraza', permite_medida_libre: true, estado: true },
    // ── 7. Cajas ──
    { id: 24, nombre: 'Bolsas', categoria: 'Cajas', permite_medida_libre: false, estado: true },
    { id: 25, nombre: 'Equipaje', categoria: 'Cajas', permite_medida_libre: false, estado: true },
    { id: 26, nombre: 'Cajas', categoria: 'Cajas', permite_medida_libre: false, estado: true },
    // ── 8. Varios ──
    { id: 27, nombre: 'Infantil', categoria: 'Varios', permite_medida_libre: false, estado: true },
    { id: 28, nombre: 'Deporte / Vehículos', categoria: 'Varios', permite_medida_libre: false, estado: true },
    { id: 29, nombre: 'Iluminación', categoria: 'Varios', permite_medida_libre: false, estado: true },
    { id: 30, nombre: 'Especiales', categoria: 'Varios', permite_medida_libre: false, estado: true },
];

// ── Tabla B: Muebles_Variantes ──
// Campos: id, mueble_id, etiqueta, volumen_m3, suplemento_montaje_eur, coste_embalaje_eur, requiere_grua
const DEFAULT_VARIANTES = [
    // ── 1. Cama (id:1) ──
    { id: 1, mueble_id: 1, etiqueta: '90 cm', volumen_m3: 1.00, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 2, mueble_id: 1, etiqueta: 'Cama Nido', volumen_m3: 1.20, suplemento_montaje_eur: 10, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 3, mueble_id: 1, etiqueta: 'Litera', volumen_m3: 1.80, suplemento_montaje_eur: 30, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 4, mueble_id: 1, etiqueta: '135 cm', volumen_m3: 1.50, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 5, mueble_id: 1, etiqueta: '150 cm', volumen_m3: 1.70, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 6, mueble_id: 1, etiqueta: '180 cm', volumen_m3: 2.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 2. Armario (id:2) ──
    { id: 7, mueble_id: 2, etiqueta: 'Individual (hasta 1m)', volumen_m3: 1.00, suplemento_montaje_eur: 15, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 8, mueble_id: 2, etiqueta: 'Doble (más de 1m)', volumen_m3: 1.80, suplemento_montaje_eur: 25, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 9, mueble_id: 2, etiqueta: 'Triple', volumen_m3: 2.70, suplemento_montaje_eur: 40, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 10, mueble_id: 2, etiqueta: 'Esquinero', volumen_m3: 2.50, suplemento_montaje_eur: 60, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 11, mueble_id: 2, etiqueta: 'Hecho a medida / L gigante', volumen_m3: 4.00, suplemento_montaje_eur: 90, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 3. Zapatero (id:3) ──
    { id: 12, mueble_id: 3, etiqueta: 'Estándar', volumen_m3: 0.25, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 4. Mesita de noche (id:4) ──
    { id: 13, mueble_id: 4, etiqueta: 'Estándar', volumen_m3: 0.12, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 5. Cómoda / Sinfonier (id:5) ──
    { id: 14, mueble_id: 5, etiqueta: 'Estándar', volumen_m3: 0.55, suplemento_montaje_eur: 10, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 6. Sofá (id:6) ──
    { id: 15, mueble_id: 6, etiqueta: 'Sillón (1 plaza)', volumen_m3: 0.80, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 16, mueble_id: 6, etiqueta: '2 plazas estándar', volumen_m3: 1.50, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 17, mueble_id: 6, etiqueta: '3 plazas', volumen_m3: 2.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 18, mueble_id: 6, etiqueta: 'Chaise Longue', volumen_m3: 3.00, suplemento_montaje_eur: 20, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 19, mueble_id: 6, etiqueta: '4 plazas', volumen_m3: 2.80, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 7. Mesa de comedor (id:7) ──
    { id: 20, mueble_id: 7, etiqueta: '4 comensales', volumen_m3: 0.60, suplemento_montaje_eur: 10, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 21, mueble_id: 7, etiqueta: '6 comensales', volumen_m3: 0.90, suplemento_montaje_eur: 15, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 22, mueble_id: 7, etiqueta: '8 comensales', volumen_m3: 1.30, suplemento_montaje_eur: 20, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 8. Mueble de comedor (id:8) ──
    { id: 23, mueble_id: 8, etiqueta: 'Estándar', volumen_m3: 1.20, suplemento_montaje_eur: 15, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 24, mueble_id: 8, etiqueta: 'Gigante (más de 3 metros)', volumen_m3: 3.00, suplemento_montaje_eur: 50, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 9. Estantería / Librería (id:9) ──
    { id: 25, mueble_id: 9, etiqueta: 'Fina o pequeña', volumen_m3: 0.40, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 26, mueble_id: 9, etiqueta: 'Grande (tipo Kallax 2×1.50m)', volumen_m3: 1.00, suplemento_montaje_eur: 15, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 27, mueble_id: 9, etiqueta: 'Atornillada a la pared', volumen_m3: 0.80, suplemento_montaje_eur: 25, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 10. Complementos (id:10) ──
    { id: 28, mueble_id: 10, etiqueta: 'Mesa de centro', volumen_m3: 0.35, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 29, mueble_id: 10, etiqueta: 'Alfombra grande', volumen_m3: 0.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 30, mueble_id: 10, etiqueta: 'Cuadro grande / Espejo delicado', volumen_m3: 0.15, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 11. Espejo (id:11) ──
    { id: 31, mueble_id: 11, etiqueta: 'Pequeño', volumen_m3: 0.04, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 32, mueble_id: 11, etiqueta: 'Mediano', volumen_m3: 0.10, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 33, mueble_id: 11, etiqueta: 'De pie (cuerpo entero)', volumen_m3: 0.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 12. Mueble de entrada (id:12) ──
    { id: 34, mueble_id: 12, etiqueta: 'Estándar', volumen_m3: 0.30, suplemento_montaje_eur: 5, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 35, mueble_id: 12, etiqueta: 'Antiguo/Clásico con espejo grande (1.50m–2m)', volumen_m3: 1.20, suplemento_montaje_eur: 20, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 13. Frigorífico (id:13) ──
    { id: 36, mueble_id: 13, etiqueta: 'Estándar', volumen_m3: 0.80, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 37, mueble_id: 13, etiqueta: 'Americano (Doble puerta)', volumen_m3: 1.30, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 14. Lavado (id:14) ──
    { id: 38, mueble_id: 14, etiqueta: 'Lavadora', volumen_m3: 0.45, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 39, mueble_id: 14, etiqueta: 'Secadora', volumen_m3: 0.45, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 40, mueble_id: 14, etiqueta: 'Lavavajillas', volumen_m3: 0.40, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 15. Otros cocina (id:15) ──
    { id: 41, mueble_id: 15, etiqueta: 'Microondas', volumen_m3: 0.06, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 42, mueble_id: 15, etiqueta: 'Horno portátil', volumen_m3: 0.10, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 16. Escritorio (id:16) ──
    { id: 43, mueble_id: 16, etiqueta: 'Estándar', volumen_m3: 0.50, suplemento_montaje_eur: 10, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 44, mueble_id: 16, etiqueta: 'Grande / Esquinero', volumen_m3: 0.90, suplemento_montaje_eur: 20, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 17. Silla (id:17) ──
    { id: 45, mueble_id: 17, etiqueta: 'Silla de oficina / Estudio', volumen_m3: 0.30, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 18. Televisión (id:18) ──
    { id: 46, mueble_id: 18, etiqueta: 'Pequeña/Mediana', volumen_m3: 0.15, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 47, mueble_id: 18, etiqueta: 'Grande (Más de 50 pulgadas)', volumen_m3: 0.35, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 19. Conjunto de jardín (id:19) ──
    { id: 48, mueble_id: 19, etiqueta: 'Completo (Mesa + Sillones + Sillas)', volumen_m3: 2.50, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 20. Mesa de jardín (id:20) ──
    { id: 49, mueble_id: 20, etiqueta: 'Suelta', volumen_m3: 0.60, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 21. Sillas de exterior (id:21) ──
    { id: 50, mueble_id: 21, etiqueta: 'De jardín', volumen_m3: 0.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 51, mueble_id: 21, etiqueta: 'De playa', volumen_m3: 0.10, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 52, mueble_id: 21, etiqueta: 'Plegables', volumen_m3: 0.08, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 22. Sombrilla (id:22) ──
    { id: 53, mueble_id: 22, etiqueta: 'Estándar', volumen_m3: 0.15, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 23. Maceta / Jardinera (id:23) ──
    { id: 54, mueble_id: 23, etiqueta: 'Pequeña', volumen_m3: 0.05, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 55, mueble_id: 23, etiqueta: 'Mediana', volumen_m3: 0.25, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 56, mueble_id: 23, etiqueta: 'Gigante (⚠ Presupuesto especial)', volumen_m3: 1.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: true },
    // ── 24. Bolsas (id:24) ──
    { id: 57, mueble_id: 24, etiqueta: 'De vacío (para ropa)', volumen_m3: 0.02, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 58, mueble_id: 24, etiqueta: 'De plástico (supermercado)', volumen_m3: 0.04, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 59, mueble_id: 24, etiqueta: 'De rafia (grandes de cuadritos)', volumen_m3: 0.08, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 25. Equipaje (id:25) ──
    { id: 60, mueble_id: 25, etiqueta: 'Maletas', volumen_m3: 0.10, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 61, mueble_id: 25, etiqueta: 'Mochilas', volumen_m3: 0.04, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 26. Cajas (id:26) ──
    { id: 62, mueble_id: 26, etiqueta: 'De plástico', volumen_m3: 0.06, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 63, mueble_id: 26, etiqueta: 'Caja de cartón premium mudanza', volumen_m3: 0.08, suplemento_montaje_eur: 0, coste_embalaje_eur: 4.00, requiere_grua: false },
    // ── 27. Infantil (id:27) ──
    { id: 64, mueble_id: 27, etiqueta: 'Cuna', volumen_m3: 0.80, suplemento_montaje_eur: 15, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 65, mueble_id: 27, etiqueta: 'Cambiador', volumen_m3: 0.40, suplemento_montaje_eur: 10, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 28. Deporte / Vehículos (id:28) ──
    { id: 66, mueble_id: 28, etiqueta: 'Bicicleta', volumen_m3: 0.50, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 67, mueble_id: 28, etiqueta: 'Patinete eléctrico', volumen_m3: 0.20, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    { id: 68, mueble_id: 28, etiqueta: 'Máquina de gimnasio (Cinta/Elíptica)', volumen_m3: 1.50, suplemento_montaje_eur: 30, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 29. Iluminación (id:29) ──
    { id: 69, mueble_id: 29, etiqueta: 'Lámpara de pie', volumen_m3: 0.15, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: false },
    // ── 30. Especiales (id:30) ──
    { id: 70, mueble_id: 30, etiqueta: 'Piano (⚠ Presupuesto especial)', volumen_m3: 2.00, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: true },
    { id: 71, mueble_id: 30, etiqueta: 'Caja fuerte', volumen_m3: 0.40, suplemento_montaje_eur: 0, coste_embalaje_eur: 0, requiere_grua: true },
];

// ── Estado ──
let mueblesCategorias = [];
let mueblesVariantes = [];
let inventorySort = { field: 'nombre', asc: true };
let currentInvTab = 'list';
let modalVariantes = [];

// Versión del catálogo → al cambiarla, se fuerza la recarga de los datos por defecto
const CATALOG_VERSION = '2.2.0';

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
            <td><span class="inv-cat-tag ${catClass}">${mueble.categoria}</span></td>
            <td><span class="inv-variant-count">${variants.length} variante${variants.length !== 1 ? 's' : ''}</span></td>
            <td>
                ${mueble.permite_medida_libre
                ? '<span class="inv-badge-medida">📐 Sí</span>'
                : '<span class="inv-bool-no">—</span>'
            }
            </td>
            <td onclick="event.stopPropagation()">
                <label class="inv-toggle" title="${mueble.estado ? 'Activo' : 'Inactivo'}">
                    <input type="checkbox" ${mueble.estado ? 'checked' : ''} onchange="toggleMuebleEstado(${mueble.id}, this.checked)">
                    <span class="inv-toggle-slider"></span>
                </label>
            </td>
            <td onclick="event.stopPropagation()">
                <div class="inv-row-actions">
                    <button class="inv-btn-edit" onclick="openInventoryModal(${mueble.id})" title="Editar ficha">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="inv-btn-del" onclick="deleteMueble(${mueble.id})" title="Eliminar">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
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
