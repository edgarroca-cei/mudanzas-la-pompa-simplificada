/* ── Services Accordion ── */
function toggleServiceAccordion(el) {
    const items = document.querySelectorAll('.srv-accordion-item');
    const isActive = el.classList.contains('active');
    items.forEach(item => item.classList.remove('active'));
    if (!isActive) el.classList.add('active');
}

// Default Furniture Configuration (will be synced with localStorage)
const DEFAULT_FURNITURE_CONFIG = {
    sections: [
        {
            id: 'dormitorio',
            name: 'Dormitorio',
            icon: 'bed',
            items: [
                { id: 'cama', name: 'Cama', price: 30, has_dimensions: true },
                { id: 'armario', name: 'Armario', price: 45, has_dimensions: true },
                { id: 'zapatero', name: 'Zapatero', price: 12 },
                { id: 'mesita_noche', name: 'Mesita de noche', price: 10 },
                { id: 'comoda', name: 'Cómoda / Sinfonier', price: 25 }
            ]
        },
        {
            id: 'salon_comedor',
            name: 'Salón',
            icon: 'couch',
            items: [
                { id: 'sofa', name: 'Sofá', price: 45, has_dimensions: true },
                { id: 'mesa_comedor', name: 'Mesa de comedor', price: 30, has_dimensions: true },
                { id: 'mueble_comedor', name: 'Mueble de comedor', price: 35, has_dimensions: true },
                { id: 'estanteria', name: 'Estantería / Librería', price: 25, has_dimensions: true },
                { id: 'complementos_salon', name: 'Complementos', price: 15, has_dimensions: true }
            ]
        },
        {
            id: 'recibidor',
            name: 'Recibidor',
            icon: 'lamp',
            items: [
                { id: 'espejo', name: 'Espejo', price: 12, has_dimensions: true },
                { id: 'mueble_entrada', name: 'Mueble de entrada', price: 30, has_dimensions: true }
            ]
        },
        {
            id: 'electrodomesticos',
            name: 'Cocina',
            icon: 'fridge',
            items: [
                { id: 'frigorifico', name: 'Frigorífico', price: 40, has_dimensions: true },
                { id: 'lavado', name: 'Lavado', price: 35, has_dimensions: true },
                { id: 'otros_cocina', name: 'Otros', price: 10, has_dimensions: true }
            ]
        },
        {
            id: 'despacho',
            name: 'Despacho',
            icon: 'briefcase',
            items: [
                { id: 'escritorio', name: 'Escritorio', price: 25, has_dimensions: true },
                { id: 'silla_oficina', name: 'Silla', price: 15, has_dimensions: true },
                { id: 'television', name: 'Televisión', price: 18, has_dimensions: true }
            ]
        },
        {
            id: 'terraza_jardin',
            name: 'Terraza',
            icon: 'sun',
            items: [
                { id: 'conjunto_jardin', name: 'Conjunto de jardín', price: 50, has_dimensions: true },
                { id: 'mesa_jardin', name: 'Mesa de jardín', price: 20, has_dimensions: true },
                { id: 'sillas_exterior', name: 'Sillas de exterior', price: 8, has_dimensions: true },
                { id: 'sombrilla', name: 'Sombrilla', price: 8 },
                { id: 'maceta', name: 'Maceta / Jardinera', price: 10, has_dimensions: true }
            ]
        },
        {
            id: 'cajas_bultos',
            name: 'Cajas',
            icon: 'boxes',
            items: [
                { id: 'bolsas', name: 'Bolsas', price: 3, has_dimensions: true },
                { id: 'equipaje', name: 'Equipaje', price: 8, has_dimensions: true },
                { id: 'cajas', name: 'Cajas', price: 5, has_dimensions: true }
            ]
        },
        {
            id: 'varios',
            name: 'Varios',
            icon: 'box',
            items: [
                { id: 'infantil', name: 'Infantil', price: 20, has_dimensions: true },
                { id: 'deporte_vehiculos', name: 'Deporte / Vehículos', price: 20, has_dimensions: true },
                { id: 'iluminacion', name: 'Iluminación', price: 12, has_dimensions: true },
                { id: 'especiales', name: 'Especiales', price: 80, has_dimensions: true }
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
        { label: 'Litera (requiere montaje)', multiplier: 1.3 },
        { label: '135 cm', multiplier: 1.0 },
        { label: '150 cm', multiplier: 1.1 },
        { label: '180 cm', multiplier: 1.3 }
    ],
    'armario': [
        { label: 'Individual (hasta 1m)', multiplier: 0.8 },
        { label: 'Doble (más de 1m)', multiplier: 1.0 },
        { label: 'Triple', multiplier: 1.4 },
        { label: 'Esquinero (requiere montaje)', multiplier: 1.6 },
        { label: 'Hecho a medida / L gigante (requiere montaje)', multiplier: 2.0 }
    ],
    // ── Salón y Comedor ──
    'sofa': [
        { label: 'Sillón (1 plaza)', multiplier: 0.6 },
        { label: '2 plazas estándar', multiplier: 1.0 },
        { label: '3 plazas', multiplier: 1.3 },
        { label: 'Chaise Longue (requiere montaje)', multiplier: 1.5 },
        { label: '4 plazas', multiplier: 1.6 }
    ],
    'mesa_comedor': [
        { label: '4 comensales', multiplier: 0.8 },
        { label: '6 comensales', multiplier: 1.0 },
        { label: '8 comensales', multiplier: 1.3 }
    ],
    'mueble_comedor': [
        { label: 'Estándar', multiplier: 1.0 },
        { label: 'Gigante (más de 3 metros, requiere montaje)', multiplier: 1.8 }
    ],
    'estanteria': [
        { label: 'Fina o pequeña', multiplier: 0.7 },
        { label: 'Grande (tipo Kallax 2×1.50m)', multiplier: 1.0 },
        { label: 'Atornillada a la pared (requiere desmontaje)', multiplier: 1.3 }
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
        { label: 'Completo (Mesa + Sillones + Sillas)', multiplier: 1.0 }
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
        { label: 'Gigante (⚠ Presupuesto especial)', multiplier: 3.0 }
    ],
    // ── Cajas y Bultos ──
    'bolsas': [
        { label: 'De vacío (para ropa)', multiplier: 0.8 },
        { label: 'De plástico (supermercado)', multiplier: 1.0 },
        { label: 'De rafia (grandes de cuadritos)', multiplier: 1.2 }
    ],
    'equipaje': [
        { label: 'Maletas', multiplier: 1.0 },
        { label: 'Mochilas', multiplier: 0.6 }
    ],
    'cajas': [
        { label: 'De plástico', multiplier: 1.0 },
        { label: 'Caja de cartón premium mudanza (+4€ embalaje)', multiplier: 1.8 }
    ],
    // ── Varios, Deporte e Infantil ──
    'infantil': [
        { label: 'Cuna', multiplier: 1.0 },
        { label: 'Cambiador', multiplier: 0.8 }
    ],
    'deporte_vehiculos': [
        { label: 'Bicicleta', multiplier: 1.0 },
        { label: 'Patinete eléctrico', multiplier: 0.7 },
        { label: 'Máquina de gimnasio (Cinta/Elíptica)', multiplier: 2.5 }
    ],
    'iluminacion': [
        { label: 'Lámpara de pie', multiplier: 1.0 }
    ],
    'especiales': [
        { label: 'Piano (⚠ Presupuesto especial)', multiplier: 3.0 },
        { label: 'Caja fuerte', multiplier: 2.0 }
    ]
};

function hasDimensions(itemId) {
    return Object.prototype.hasOwnProperty.call(DIMENSION_OPTIONS, itemId);
}

// Versión del catálogo → al cambiarla, se fuerza la recarga de los datos por defecto
const CATALOG_VERSION = '2.2.0';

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
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`
};

let map = null;
let routingControl = null;
let markerA = null;
let markerB = null;

function createLetterMarkerIcon(letter) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="46" viewBox="0 0 100 105">
        <path d="M50,15 C30.67,15 15,30.67 15,50 C15,75 50,105 50,105 C50,105 85,75 85,50 C85,30.67 69.33,15 50,15 Z" fill="#2c2418"/>
        <text x="50" y="58" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="30" font-weight="bold" letter-spacing="1" fill="#ffffff" text-anchor="middle">${letter}</text>
    </svg>`;
    return L.divIcon({
        html: svg,
        className: 'custom-map-marker',
        iconSize: [36, 46],
        iconAnchor: [18, 46],
        popupAnchor: [0, -46]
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
            fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=es`)
                .then(res => res.json())
                .then(data => {
                    dropdown.innerHTML = '';
                    if (data.length > 0) {
                        dropdown.style.display = 'block';
                        data.slice(0, 5).forEach(item => {
                            let div = document.createElement('div');
                            div.className = 'autocomplete-item';
                            div.innerText = item.display_name;
                            div.onclick = () => {
                                input.value = item.display_name;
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

    const propWrapper = document.querySelector('.property-dropdown-wrapper');
    const propTrigger = document.getElementById('prop-dropdown-trigger');
    const propTriggerLabel = document.getElementById('prop-trigger-label');
    const propTriggerIcon = document.getElementById('prop-trigger-icon');

    propTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        propWrapper.classList.toggle('open');
    });

    document.querySelectorAll('.prop-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.prop-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            propTriggerLabel.textContent = card.dataset.label;
            propTriggerIcon.innerHTML = card.querySelector('.prop-icon').innerHTML;
            propWrapper.classList.remove('open');
        });
    });

    document.addEventListener('click', () => {
        propWrapper.classList.remove('open');
    });
});

const state = {
    origin: 'La Vall d\'Uixó',
    dest: '',
    propType: 'Piso',
    inventory: {},
    itemDimensions: {}, // { itemId: [{label, multiplier}] }
    date: null,
    totalBase: BASE_FEE,
    dateMultiplier: 1,
    calMonth: new Date().getMonth(),
    calYear: new Date().getFullYear(),
    inventorySearch: '',
    openSidebarSections: new Set(), // Track which sections are expanded in the sidebar
    aplica_suplemento_fin_de_semana: false,
    weekendSurchargePercent: 15,
    plan: null,
    planVariant: 'pie_calle'
};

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
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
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

function openAddDimModal(itemId, itemName) {
    const modal = createDimModal();
    let options = DIMENSION_OPTIONS[itemId] || [];

    // Si no tiene opciones específicas de tamaño, mostrar "Estándar"
    if (options.length === 0) {
        options = [{ label: 'Tamaño estándar', multiplier: 1 }];
    }

    // Usamos el modal retornado para buscar sus elementos internos de forma segura
    const titleEl = modal.querySelector('#dim-modal-title');
    const bodyEl = modal.querySelector('#dim-modal-body');

    if (titleEl) titleEl.textContent = `¿De qué tamaño es tu ${itemName}?`;
    if (bodyEl) {
        // if there are a lot of predefined options, let the list become horizontally scrollable
        const listClass = 'dim-options-list';
        bodyEl.innerHTML = `
            <div class="dim-modal-section">
                <span class="dim-label">Opciones frecuentes:</span>
                <div class="${listClass}">
                    ${options.map(opt =>
            `<button class="dim-option-btn-v2" onclick="addItemWithDim('${itemId}', '${opt.label.replace(/'/g, "\\'")}', ${opt.multiplier}); closeDimModal();">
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
                    <input type="number" id="dim-w" class="dim-measure-input" placeholder="Ancho" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}')" />
                    <input type="number" id="dim-h" class="dim-measure-input" placeholder="Alto" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}')" />
                    <input type="number" id="dim-d" class="dim-measure-input" placeholder="Fondo" onkeydown="if(event.key==='Enter') addCustomDim('${itemId}')" />
                </div>
                <button class="dim-custom-add-btn-v3" onclick="addCustomDim('${itemId}')">Añadir medidas</button>
            </div>
        `;
    }

    modal.classList.add('active');
    setTimeout(() => {
        const inp = modal.querySelector('#dim-w');
        if (inp) inp.focus();
    }, 150);
}

function addCustomDim(itemId) {
    const modal = document.getElementById('dim-modal');
    const w = modal?.querySelector('#dim-w')?.value;
    const h = modal?.querySelector('#dim-h')?.value;
    const d = modal?.querySelector('#dim-d')?.value;

    if (!w || !h || !d) {
        alert("Por favor rellena todas las medidas.");
        return;
    }

    const label = `${w}x${h}x${d} cm`;
    addItemWithDim(itemId, label, 1);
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

function addItemWithDim(itemId, dimLabel, dimMultiplier) {
    if (!state.itemDimensions[itemId]) state.itemDimensions[itemId] = [];
    state.itemDimensions[itemId].push({ label: dimLabel, multiplier: dimMultiplier });
    state.inventory[itemId] = state.itemDimensions[itemId].length;

    const qtyEl = document.getElementById(`qty-${itemId}`);
    if (qtyEl) qtyEl.innerText = state.inventory[itemId];

    updateDimDisplay(itemId);
    recalculate();
}

function removeItemWithDim(itemId, index) {
    if (!state.itemDimensions[itemId]) return;
    state.itemDimensions[itemId].splice(index, 1);
    state.inventory[itemId] = state.itemDimensions[itemId].length;

    const qtyEl = document.getElementById(`qty-${itemId}`);
    if (qtyEl) qtyEl.innerText = state.inventory[itemId];

    updateDimDisplay(itemId);
    recalculate();
}

function updateDimDisplay(itemId) {
    const displayEl = document.getElementById(`dim-display-${itemId}`);
    if (!displayEl) return;

    const dims = state.itemDimensions[itemId] || [];
    if (dims.length === 0) {
        displayEl.innerHTML = '';
        return;
    }

    // Group by label to show "2x King Size" if same added twice
    const grouped = {};
    dims.forEach(d => {
        grouped[d.label] = (grouped[d.label] || 0) + 1;
    });

    displayEl.innerHTML = Object.entries(grouped)
        .map(([label, count]) => `<span class="inv-dim-tag">${count > 1 ? count + '× ' : ''}${label}</span>`)
        .join('');
}

// ===========================
// WIZARD FLOW
// ===========================

function openWizard() {
    const quoteWidget = document.querySelector('.quote-widget');
    const wizardOverlay = document.getElementById('wizard-overlay');
    const wizardContainer = wizardOverlay.querySelector('.wizard-container');

    if (!quoteWidget || !wizardOverlay) return;

    const o = document.getElementById('route-origin')?.value || 'La Vall d\'Uixó';
    const d = document.getElementById('route-dest')?.value || 'Pendiente';
    const activeCard = document.querySelector('.prop-card.active');
    const p = activeCard ? activeCard.dataset.label : 'Piso';

    state.origin = o;
    state.dest = d || 'Pendiente';
    state.propType = p;

    document.getElementById('lbl-prop-type').innerText = state.propType;
    const originLbl = document.getElementById('sum-origin-lbl');
    if (originLbl) originLbl.innerText = state.origin.substring(0, 15);
    const destLbl = document.getElementById('sum-dest-lbl');
    if (destLbl) destLbl.innerText = state.dest.substring(0, 15);
    document.getElementById('sum-type').innerText = state.propType;
    const typeDest = document.getElementById('sum-type-dest');
    if (typeDest) typeDest.innerText = state.propType;

    const accTraj = document.querySelector('[onclick="toggleSumAccordion(\'acc-trajectory\')"] .acc-title');
    if (accTraj) accTraj.innerHTML = `${UI_ICONS.mapPin} Ubicación del Trayecto`;
    const accInv = document.querySelector('[onclick="toggleSumAccordion(\'acc-inventory\')"] .acc-title');
    if (accInv) accInv.innerHTML = `${UI_ICONS.package} Inventario (<span id="sum-items-count">0</span>)`;

    renderFurnitureTabs();
    renderSidebarInventory();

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
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                wizardOverlay.classList.add('active');
                wizardContainer.classList.add('visible');

                setTimeout(() => {
                    if (typeof initMap === 'function') initMap();
                }, 500);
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

function closeWizard() {
    const wizardOverlay = document.getElementById('wizard-overlay');
    const wizardContainer = wizardOverlay.querySelector('.wizard-container');
    const quoteWidget = document.querySelector('.quote-widget');

    if (!wizardContainer || !wizardOverlay) return;

    wizardContainer.classList.add('closing');
    wizardContainer.classList.remove('visible');

    setTimeout(() => {
        wizardOverlay.classList.remove('active');
    }, 100);

    setTimeout(() => {
        wizardOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
        wizardContainer.classList.remove('closing');
        cleanupStaggerClasses(wizardContainer);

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
    if (stepNum === 2) {
        openWizard();
    } else if (stepNum === 3) {
        generateCalendar();
    }

    const currentStep = document.querySelector('.step-content.active');

    if (currentStep && stepNum !== 2) {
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

    document.querySelectorAll('.prog-step').forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index + 1 < stepNum) el.classList.add('completed');
        else if (index + 1 === stepNum) el.classList.add('active');
    });

    document.querySelectorAll('.prog-line').forEach((el, index) => {
        el.classList.remove('completed');
        if (index + 1 < stepNum) el.classList.add('completed');
    });

    const title = document.getElementById('wiz-title');
    const sub = document.getElementById('wiz-subtitle');

    title.style.transition = 'opacity 0.2s ease';
    sub.style.transition = 'opacity 0.2s ease';
    title.style.opacity = '0';
    sub.style.opacity = '0';

    setTimeout(() => {
        if (stepNum === 2) {
            title.innerText = '¿Qué estás trasladando?';
            sub.innerHTML = `Añade los muebles y bultos de tu <span id="lbl-prop-type">${state.propType}</span>.`;
        } else if (stepNum === 3) {
            title.innerText = '¿Cuándo te gustaría realizar la mudanza?';
            sub.innerText = 'Selecciona tu fecha preferida. No es una reserva cerrada, nos pondremos en contacto contigo para confirmar.';
        } else if (stepNum === 4) {
            title.innerText = 'Elige tu Nivel de Servicio';
            sub.innerText = 'Selecciona el plan que mejor se adapte a tus necesidades para que podamos calcular el presupuesto.';
        } else if (stepNum === 5) {
            title.innerText = 'Resumen Final';
            sub.innerText = 'Déjanos tus datos para enviarte el presupuesto formal.';
        }
        title.style.opacity = '1';
        sub.style.opacity = '1';
    }, 200);
}

// ===========================
// PLAN SELECTION
// ===========================

function selectPlan(plan) {
    state.plan = plan;

    // Update visual state
    document.querySelectorAll('.plan-card').forEach(card => card.classList.remove('active'));
    const selectedCard = document.getElementById(`plan-${plan}`);
    if (selectedCard) {
        selectedCard.classList.add('active');
    }

    // Auto-select pie_calle if esencial is clicked explicitly (not via variant)
    if (plan === 'esencial') {
        const checkedVariant = document.querySelector('input[name="esencial_variant"]:checked');
        if (checkedVariant) {
            state.planVariant = checkedVariant.value;
        }
    }

    document.getElementById('btn-to-step5').disabled = false;
}

function selectPlanVariant(plan, variant) {
    if (plan === 'esencial') {
        state.planVariant = variant;
        const radio = document.querySelector(`input[name="esencial_variant"][value="${variant}"]`);
        if (radio) radio.checked = true;
    }
    selectPlan(plan);
}

// ===========================
// MAP
// ===========================

function initMap() {
    if (!map) {
        map = L.map('map', { zoomControl: false, attributionControl: false }).setView([39.8228, -0.2225], 8);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    } else {
        setTimeout(() => map.invalidateSize(), 100);
    }

    if (state.origin && state.dest && state.dest !== 'Pendiente') {
        geocodeAndDrawRoute(state.origin, state.dest);
    } else if (state.origin) {
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(state.origin)}&limit=1`)
            .then(r => r.json())
            .then(data => {
                if (data.length > 0) {
                    map.setView([data[0].lat, data[0].lon], 9);
                }
            }).catch(e => console.error(e));
    }
}

function geocodeAndDrawRoute(originStr, destStr) {
    const statsPill = document.getElementById('map-stats');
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
                    fitSelectedRoutes: true,
                    lineOptions: {
                        styles: [{ color: '#2c2418', opacity: 0.85, weight: 7 }]
                    }
                }).addTo(map);

                routingControl.on('routesfound', function (e) {
                    const statsPill = document.getElementById('map-stats');
                    if (!statsPill) return;
                    const routes = e.routes;
                    if (routes && routes.length > 0) {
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

            if (markerA) { map.removeLayer(markerA); markerA = null; }
            if (markerB) { map.removeLayer(markerB); markerB = null; }

            markerA = L.marker(originLatLng, { icon: createLetterMarkerIcon('A') }).addTo(map);
            markerB = L.marker(destLatLng, { icon: createLetterMarkerIcon('B') }).addTo(map);

            routingControl.setWaypoints([originLatLng, destLatLng]);
        } else {
            if (statsPill) statsPill.classList.add('hidden');
        }
    }).catch(err => {
        console.error("Geocoding error", err);
        if (statsPill) statsPill.classList.add('hidden');
    });
}

// ===========================
// INVENTORY CONTROLS
// ===========================

function renderInventoryControls() {
    const step2 = document.getElementById('step-2');
    if (!step2) return;

    let controlsContainer = document.getElementById('inv-controls-container');
    const currentSectionId = state.currentSectionId || furnitureConfig.sections[0].id;
    const isSearching = (state.inventorySearch && state.inventorySearch.length > 0);
    const sectionName = furnitureConfig.sections.find(s => s.id === currentSectionId)?.name || '';

    const roomsHtml = furnitureConfig.sections.map(section => `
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
        step2.insertBefore(controlsContainer, step2.firstChild);
    }

    if (controlsContainer.innerHTML.trim() === '') {
        controlsContainer.innerHTML = `
            <div class="inv-controls-row">
                <div class="room-grid" id="room-grid-container">
                    ${roomsHtml}
                </div>
                <div class="inv-search-bar">
                    <span class="search-icon">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </span>
                    <input type="text" id="inv-search-input"
                           placeholder="Buscar mueble..."
                           value="${state.inventorySearch || ''}"
                           oninput="handleSearch(this.value)">
                    <button class="search-clear ${state.inventorySearch ? '' : 'hidden'}" id="search-clear-btn" onclick="clearInvSearch()">×</button>
                </div>
            </div>
            <div class="current-room-label" id="current-room-lbl">
                ${isSearching ? `Resultados para: <strong>"${state.inventorySearch}"</strong>` : ''}
            </div>
        `;
    } else {
        const btnContainer = document.getElementById('room-grid-container');
        if (btnContainer) btnContainer.innerHTML = roomsHtml;

        const lbl = document.getElementById('current-room-lbl');
        if (lbl) {
            lbl.innerHTML = isSearching
                ? `Resultados para: <strong>"${state.inventorySearch}"</strong>`
                : '';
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
}

function handleSearch(value) {
    state.inventorySearch = value.toLowerCase();
    renderFurnitureTabs(false);
}

function switchRoom(sectionId) {
    state.currentSectionId = sectionId;
    state.inventorySearch = '';
    const input = document.getElementById('inv-search-input');
    if (input) input.value = '';
    renderFurnitureTabs(true);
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

    if (tabsHeader) tabsHeader.style.display = 'none';

    const isSearching = (state.inventorySearch && state.inventorySearch.length > 0);
    const currentSectionId = state.currentSectionId || furnitureConfig.sections[0].id;

    document.querySelectorAll('.tab-content').forEach(el => el.remove());

    const content = document.createElement('div');
    content.className = `tab-content active ${isSearching ? 'search-results-active' : ''}`;
    content.id = 'inventory-active-content';

    let foundItems = false;
    if (isSearching) {
        furnitureConfig.sections.forEach(section => {
            section.items.forEach(item => {
                if (item.name.toLowerCase().includes(state.inventorySearch)) {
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

    const footerActions = document.querySelector('.wizard-footer-actions');
    if (footerActions) {
        footerActions.parentNode.insertBefore(content, footerActions);
    } else {
        mainArea.appendChild(content);
    }
}

function createFurnitureItemElement(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'inv-item';
    itemDiv.id = `item-${item.id}`;

    // Now all items show a div where selected sizes will be listed dynamically
    let detailHtml = `<div id="dim-display-${item.id}" class="dim-display"></div>`;
    if (item.dim_text && !item.has_dimensions) {
        // detailHtml += `<span class="inv-dim">${item.dim_text}</span>`;
    }

    itemDiv.innerHTML = `
        <div class="inv-info">
            <span class="inv-name">${item.name}</span>
            ${detailHtml}
        </div>
        <div class="counter">
            <button class="cnt-btn" onclick="updateInv('${item.id}', -1)">−</button>
            <span id="qty-${item.id}" class="qty">${state.inventory[item.id] || 0}</span>
            <button class="cnt-btn" onclick="updateInv('${item.id}', 1)">+</button>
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
        // Now all items show the dimension selection modal
        const item = furnitureConfig.sections.flatMap(s => s.items).find(i => i.id === itemId);
        openAddDimModal(itemId, item ? item.name : itemId);
    } else {
        const dims = state.itemDimensions[itemId] || [];
        if (dims.length > 1) {
            const item = furnitureConfig.sections.flatMap(s => s.items).find(i => i.id === itemId);
            openRemoveDimModal(itemId, item ? item.name : itemId);
        } else if (dims.length === 1) {
            removeItemWithDim(itemId, 0);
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
        const baseItemPrice = ITEM_RATES[id] || 0;

        if (state.itemDimensions[id] && state.itemDimensions[id].length > 0) {
            // Sum each individual item using its own multiplier (now for all items)
            state.itemDimensions[id].forEach(dim => {
                itemsPrice += baseItemPrice * dim.multiplier;
            });
            totalItemsCount += state.itemDimensions[id].length;
        } else {
            // Fallback for any legacy item or just in case
            itemsPrice += qty * baseItemPrice;
            totalItemsCount += qty;
        }
    }

    state.totalBase = BASE_FEE + itemsPrice;

    const countEl = document.getElementById('sum-items-count');
    if (countEl) countEl.innerText = totalItemsCount;

    renderSidebarInventory();

    const finalPrice = state.totalBase * state.dateMultiplier;
    const priceEl = document.getElementById('sum-price');
    if (priceEl) {
        priceEl.innerText = `${Math.round(finalPrice)} €`;
    }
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

            if (state.itemDimensions[item.id] && state.itemDimensions[item.id].length > 0) {
                // Render each dimension entry individually
                return state.itemDimensions[item.id].map((dim, dimIdx) => `
                    <div class="mini-item">
                        <div class="mini-item-info">
                            <span>${item.name}</span>
                            <span class="mini-dim-label">${dim.label}</span>
                        </div>
                        <div class="mini-actions">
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
                            <span>${item.name}</span>
                        </div>
                        <div class="mini-actions">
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
                <p>Tu inventario está vacío</p>
                <span class="tiny-text">Añade algunos muebles para obtener tu presupuesto</span>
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

    // Load blocked dates and surcharge from "backend"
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
        const isTooSoon = loopDate < securityLimit && loopDate.toDateString() !== today.toDateString(); // Actually we just disable if < today or < 48h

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

        const markupPrice = Math.round(state.totalBase * priceMod);

        div.innerHTML = `
            <span class="c-date">${day}</span>
            ${isWeekend ? '<span class="c-lbl">Sujeto a suplemento</span>' : ''}
        `;

        div.onclick = () => selectDate(div, day, priceMod, targetDateStr, isWeekend);
        grid.appendChild(div);
    }

    // Add surcharge warning below calendar if not already there
    let warningEl = document.getElementById('cal-surcharge-warning');
    if (!warningEl) {
        warningEl = document.createElement('p');
        warningEl.id = 'cal-surcharge-warning';
        warningEl.className = 'cal-info-text';
        grid.parentNode.appendChild(warningEl);
    }
    warningEl.innerHTML = `Mudanzas en fin de semana o festivos llevan un suplemento del <strong>${state.weekendSurchargePercent}%</strong> sobre la tarifa base. <br><small>Nos pondremos en contacto contigo para confirmar la disponibilidad exacta.</small>`;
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

    document.getElementById('sum-date').innerText = state.date;
    document.getElementById('btn-to-step4').disabled = false;

    recalculate();
}

// ===========================
// WHATSAPP SEND
// ===========================

function sendQuoteRequest() {
    const name = document.getElementById('client-name').value;
    const email = document.getElementById('client-email').value;
    const phone = document.getElementById('client-phone').value;

    if (!name || !phone) {
        alert("Por favor, rellena tu nombre y Whatsapp para enviarte el presupuesto.");
        return;
    }

    let invText = "";
    for (const [id, qty] of Object.entries(state.inventory)) {
        if (!qty || qty <= 0) continue;

        // Find item name from config
        let itemName = id.replace(/_/g, ' ');
        furnitureConfig.sections.forEach(sec => {
            sec.items.forEach(item => {
                if (item.id === id) itemName = item.name;
            });
        });

        if (hasDimensions(id) && state.itemDimensions[id]?.length > 0) {
            state.itemDimensions[id].forEach(dim => {
                invText += `- 1× ${itemName} (${dim.label})\n`;
            });
        } else {
            invText += `- ${qty}× ${itemName}\n`;
        }
    }

    const companyPhone = "34600000000";
    const intro = `Hola. Me gustaría pedir un presupuesto para mi mudanza. Estos son los detalles que he preparado:`;
    let textInfo = `${intro}\n\n`;
    textInfo += `*Origen:* ${state.origin}\n*Destino:* ${state.dest}\n*Tipo:* ${state.propType}\n*Fecha:* ${state.date}\n\n`;
    textInfo += `*Inventario:*\n${invText}\n`;
    textInfo += `Quedo a la espera de confirmación. ¡Gracias!`;

    const waLink = `https://wa.me/${companyPhone}?text=${encodeURIComponent(textInfo)}`;
    window.location.href = waLink;

    setTimeout(() => {
        closeWizard();
    }, 1000);
}