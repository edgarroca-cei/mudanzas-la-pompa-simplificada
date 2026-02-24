// Admin Dashboard Logic

let currentFurnitureConfig = { sections: [] };

function switchView(viewId, btn) {
    // Hide all
    document.querySelectorAll('.admin-view').forEach(v => v.classList.add('hidden'));
    document.querySelectorAll('.sidebar-nav .nav-btn').forEach(b => b.classList.remove('active'));

    // Show target
    document.getElementById(`view-${viewId}`).classList.remove('hidden');

    // Set active button
    if (btn) btn.classList.add('active');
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
                { id: 'bed_double', name: 'Cama Doble / Matrimonio', price: 40, has_dimensions: true, dim_id: 'dim-bed' },
                { id: 'closet', name: 'Armario', price: 50, has_dimensions: true, dim_id: 'dim-closet' },
                { id: 'nightstand', name: 'Mesita de Noche', price: 10, dim_text: 'Aprox. 50x40x50 cm' }
            ]
        },
        {
            id: 'salon',
            name: 'Salón',
            icon: 'sofa',
            items: [
                { id: 'sofa_large', name: 'Sofá', price: 60, has_dimensions: true, dim_id: 'dim-sofa' },
                { id: 'tv_stand', name: 'Mueble TV', price: 25, dim_text: 'Hasta 200cm ancho' },
                { id: 'tv', name: 'Televisión', price: 20, dim_text: 'Embalaje especial incluido' }
            ]
        },
        {
            id: 'cocina',
            name: 'Cocina & Electro',
            icon: 'fridge',
            items: [
                { id: 'fridge', name: 'Frigorífico Combi / Nevera', price: 45, dim_text: 'Debe estar descongelada' },
                { id: 'washer', name: 'Lavadora / Secadora', price: 35, dim_text: 'Debe estar desconectada' }
            ]
        },
        {
            id: 'cajas',
            name: 'Cajas & Varios',
            icon: 'box',
            items: [
                { id: 'box_l', name: 'Caja Grande', price: 8, dim_text: '50x50x50 cm aprox' },
                { id: 'box_m', name: 'Caja Mediana', price: 5, dim_text: '40x30x30 cm aprox' }
            ]
        }
    ]
};

function loadFurnitureData() {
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFurnitureData();
});
