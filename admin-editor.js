/* ═══════════════════════════════════════════════════════════
   NOTION-STYLE SLASH MENU (50 Elements)
   ═══════════════════════════════════════════════════════════ */

const BLOG_BLOCKS = [
    // 1. Textos
    { id: 'h2', cat: 'Textos', icon: 'H2', label: 'Títular Principal', desc: 'Sección principal H2', html: '<h2 class="blog-block-h2">Título Principal</h2><p class="blog-block-p"><br></p>' },
    { id: 'h3', cat: 'Textos', icon: 'H3', label: 'Subtítulo', desc: 'Subsección H3', html: '<h3 class="blog-block-h3">Subtítulo</h3><p class="blog-block-p"><br></p>' },
    { id: 'h4', cat: 'Textos', icon: 'H4', label: 'Titular Pequeño', desc: 'Detalle H4', html: '<h4 class="blog-block-h4">Titular Pequeño</h4><p class="blog-block-p"><br></p>' },
    { id: 'h5', cat: 'Textos', icon: 'H5', label: 'Titular Mínimo', desc: 'Detalle H5', html: '<h5 class="blog-block-h5">Titular Mínimo</h5><p class="blog-block-p"><br></p>' },
    { id: 'p', cat: 'Textos', icon: '¶', label: 'Párrafo', desc: 'Texto normal', html: '<p class="blog-block-p">Escribe aquí...</p>' },
    { id: 'lead', cat: 'Textos', icon: 'A', label: 'Párrafo Destacado', desc: 'Texto introductorio más grande', html: '<p class="blog-block-lead">Texto destacado introductorio...</p><p class="blog-block-p"><br></p>' },
    { id: 'small', cat: 'Textos', icon: 'a', label: 'Letra Pequeña', desc: 'Notas o aclaraciones', html: '<p class="blog-block-small">Nota en letra pequeña...</p><p class="blog-block-p"><br></p>' },
    { id: 'quote', cat: 'Textos', icon: '❝', label: 'Cita', desc: 'Cita con borde lateral', html: '<blockquote class="blog-block-quote">Escribe una cita inspiradora aquí...</blockquote><p class="blog-block-p"><br></p>' },
    { id: 'pullquote', cat: 'Textos', icon: '❞', label: 'Cita Gigante', desc: 'Cita centrada editorial', html: '<div class="blog-block-pullquote">Una frase que destaca en el centro del artículo</div><p class="blog-block-p"><br></p>' },
    { id: 'signature', cat: 'Textos', icon: '✍️', label: 'Firma', desc: 'Firma elegante al final', html: '<div class="blog-signature">El equipo de La Pompa</div><p class="blog-block-p"><br></p>' },

    // 2. Listas
    { id: 'ul', cat: 'Listas', icon: '•', label: 'Lista de Puntos', desc: 'Desordenada', html: '<ul class="blog-block-ul"><li>Punto 1</li><li>Punto 2</li></ul><p class="blog-block-p"><br></p>' },
    { id: 'ol', cat: 'Listas', icon: '1.', label: 'Lista Numerada', desc: 'Ordenada', html: '<ol class="blog-block-ol"><li>Primer paso</li><li>Segundo paso</li></ol><p class="blog-block-p"><br></p>' },
    { id: 'checklist', cat: 'Listas', icon: '☑', label: 'Checklist', desc: 'Lista de tareas', html: '<ul class="blog-block-checklist"><li>Tarea completada</li><li>Tarea pendiente</li></ul><p class="blog-block-p"><br></p>' },
    { id: 'alpha', cat: 'Listas', icon: 'a.', label: 'Lista Alfabética', desc: 'Desplegable A, B, C', html: '<ol class="blog-block-alpha"><li>Opción A</li><li>Opción B</li></ol><p class="blog-block-p"><br></p>' },
    { id: 'roman', cat: 'Listas', icon: 'I.', label: 'Lista Romana', desc: 'Formato I, II, III', html: '<ol class="blog-block-roman"><li>Punto I</li><li>Punto II</li></ol><p class="blog-block-p"><br></p>' },

    // 3. Media
    { id: 'img-full', cat: 'Media', icon: '🖼️', label: 'Imagen Completa', desc: '100% del ancho', html: '<img src="https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=1200" alt="Imagen" class="blog-block-img-full" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><p class="blog-block-p"><br></p>' },
    { id: 'img-center', cat: 'Media', icon: '🖼️', label: 'Imagen Centrada', desc: 'Pequeña en el medio', html: '<img src="https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=1200" alt="Imagen" class="blog-block-img-center" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><p class="blog-block-p"><br></p>' },
    { id: 'img-left', cat: 'Media', icon: '⬅️', label: 'Imagen Izquierda', desc: 'Texto a la derecha', html: '<img src="https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=1200" alt="IMG" class="blog-block-img-left" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><p class="blog-block-p">El texto fluye al lado de la imagen...</p><div style="clear:both"></div><p class="blog-block-p"><br></p>' },
    { id: 'img-right', cat: 'Media', icon: '➡️', label: 'Imagen Derecha', desc: 'Texto a la izquierda', html: '<img src="https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=1200" alt="IMG" class="blog-block-img-right" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><p class="blog-block-p">El texto fluye al lado de la imagen...</p><div style="clear:both"></div><p class="blog-block-p"><br></p>' },
    { id: 'grid-2', cat: 'Media', icon: '⊞', label: 'Galería 2 Cols', desc: '2 imágenes juntas', html: '<div class="blog-grid-2"><img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200" alt="G1" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200" alt="G2" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"></div><p class="blog-block-p"><br></p>' },
    { id: 'grid-3', cat: 'Media', icon: '▦', label: 'Galería 3 Cols', desc: '3 imágenes juntas', html: '<div class="blog-grid-3"><img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200" alt="G1" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200" alt="G2" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"><img src="https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=1200" alt="G3" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200\';"></div><p class="blog-block-p"><br></p>' },
    { id: 'video', cat: 'Media', icon: '▶️', label: 'Vídeo (Marcador)', desc: 'Caja negra estilo reproductor', html: '<div class="blog-video-sim"><svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg></div><p class="blog-block-p"><br></p>' },

    // 4. Estructura
    { id: 'hr-solid', cat: 'Estructura', icon: '—', label: 'Línea Separadora', desc: 'Separador clásico', html: '<hr class="blog-block-hr-solid"><p class="blog-block-p"><br></p>' },
    { id: 'hr-dashed', cat: 'Estructura', icon: '- -', label: 'Línea Punteada', desc: 'Separador ligero', html: '<hr class="blog-block-hr-dashed"><p class="blog-block-p"><br></p>' },
    { id: 'hr-dots', cat: 'Estructura', icon: '•••', label: 'Tres Puntos', desc: 'Separador elegante', html: '<div class="blog-block-hr-dots"></div><p class="blog-block-p"><br></p>' },
    { id: 'spacer-sm', cat: 'Estructura', icon: '↕', label: 'Espaciador Pequeño', desc: 'Hueco en blanco', html: '<div class="blog-block-spacer-sm"></div><p class="blog-block-p"><br></p>' },
    { id: 'spacer-lg', cat: 'Estructura', icon: '↕️', label: 'Espaciador Grande', desc: 'Hueco grande', html: '<div class="blog-block-spacer-lg"></div><p class="blog-block-p"><br></p>' },
    { id: 'col-2', cat: 'Estructura', icon: '◫', label: '2 Columnas Text', desc: 'Texto dividido', html: '<div class="blog-layout-2col"><div><p class="blog-block-p">Columna izquierda...</p></div><div><p class="blog-block-p">Columna derecha...</p></div></div><p class="blog-block-p"><br></p>' },
    { id: 'col-3', cat: 'Estructura', icon: '▥', label: '3 Columnas Text', desc: 'Texto dividido en 3', html: '<div class="blog-layout-3col"><div><p class="blog-block-p">Columna 1...</p></div><div><p class="blog-block-p">Columna 2...</p></div><div><p class="blog-block-p">Columna 3...</p></div></div><p class="blog-block-p"><br></p>' },

    // 5. Destacados / Cajas
    { id: 'box-info', cat: 'Cajas', icon: 'ℹ️', label: 'Caja de Información', desc: 'Azul clariro', html: '<div class="blog-box blog-box-info"><div class="blog-box-icon">ℹ️</div><p class="blog-box-content">Información relevante para el lector que quieres destacar.</p></div><p class="blog-block-p"><br></p>' },
    { id: 'box-alert', cat: 'Cajas', icon: '⚠️', label: 'Caja de Alerta', desc: 'Naranja aviso', html: '<div class="blog-box blog-box-alert"><div class="blog-box-icon">⚠️</div><p class="blog-box-content">Aviso importante. Ten cuidado con este paso.</p></div><p class="blog-block-p"><br></p>' },
    { id: 'box-success', cat: 'Cajas', icon: '✅', label: 'Caja de Éxito', desc: 'Verde positivo', html: '<div class="blog-box blog-box-success"><div class="blog-box-icon">✅</div><p class="blog-box-content">¡Consejo aplicado con éxito! Este es un tip recomendado.</p></div><p class="blog-block-p"><br></p>' },
    { id: 'box-error', cat: 'Cajas', icon: '❌', label: 'Caja de Error', desc: 'Rojo peligro', html: '<div class="blog-box blog-box-error"><div class="blog-box-icon">❌</div><p class="blog-box-content">Lo que NO debes hacer bajo ninguna circunstancia.</p></div><p class="blog-block-p"><br></p>' },
    { id: 'box-tip', cat: 'Cajas', icon: '💡', label: 'Caja de Consejo', desc: 'Amarillo bombilla', html: '<div class="blog-box blog-box-tip"><div class="blog-box-icon">💡</div><p class="blog-box-content">Truco de experto para acelerar tu mudanza.</p></div><p class="blog-block-p"><br></p>' },
    { id: 'pros-cons', cat: 'Cajas', icon: '⚖️', label: 'Pros y Contras', desc: 'Cajas verde y roja', html: '<div class="blog-pros-cons"><div class="blog-pros"><h4>Ventajas</h4><ul><li>Rápido</li><li>Económico</li></ul></div><div class="blog-cons"><h4>Inconvenientes</h4><ul><li>Requiere esfuerzo</li><li>No apto para pianos</li></ul></div></div><p class="blog-block-p"><br></p>' },

    // 6. Botones
    { id: 'btn-primary', cat: 'Botones y Links', icon: '🔘', label: 'Botón Principal', desc: 'Fondo de color', html: '<div style="text-align: center;"><a href="#" class="blog-block-btn-primary">Pedir Presupuesto</a></div><p class="blog-block-p"><br></p>' },
    { id: 'btn-secondary', cat: 'Botones y Links', icon: '⚪', label: 'Botón Secundario', desc: 'Borde', html: '<div style="text-align: center;"><a href="#" class="blog-block-btn-secondary">Saber más</a></div><p class="blog-block-p"><br></p>' },
    { id: 'link-highlight', cat: 'Botones y Links', icon: '🔗', label: 'Enlace Destacado', desc: 'Subrayado grueso', html: '<p class="blog-block-p">Visita nuestro <a href="#" class="blog-block-link-highlight">servicio especial</a> para más info.</p><p class="blog-block-p"><br></p>' },
    { id: 'btn-download', cat: 'Botones y Links', icon: '📥', label: 'Botón Descarga', desc: 'Pack checklist', html: '<div style="text-align: center;"><a href="#" class="blog-block-btn-primary">📥 Descargar Guía PDF</a></div><p class="blog-block-p"><br></p>' },

    // 7. Datos y Código
    { id: 'table', cat: 'Datos y Tablas', icon: '▦', label: 'Tabla Simple', desc: '2 columnas', html: '<table class="blog-block-table"><thead><tr><th>Material</th><th>Uso recomendado</th></tr></thead><tbody><tr><td>Plástico Burbuja</td><td>Cristalería y espejos</td></tr><tr><td>Cartón Doble</td><td>Libros pesados</td></tr></tbody></table><p class="blog-block-p"><br></p>' },
    { id: 'table-comp', cat: 'Datos y Tablas', icon: '▤', label: 'Tabla Comparativa', desc: '3 columnas', html: '<table class="blog-block-table blog-block-table-compare"><thead><tr><th>Característica</th><th>Básico</th><th>Premium</th></tr></thead><tbody><tr><td>Embalaje</td><td>No</td><td>Sí</td></tr><tr><td>Montaje</td><td>Opcional</td><td>Incluido</td></tr></tbody></table><p class="blog-block-p"><br></p>' },
    { id: 'code', cat: 'Datos y Tablas', icon: '</>', label: 'Bloque de Código', desc: 'Fondo oscuro', html: '<div class="blog-block-code">npm install mudanzas-la-pompa<br>run start</div><p class="blog-block-p"><br></p>' },
    { id: 'kbd', cat: 'Datos y Tablas', icon: '⌨️', label: 'Tecla (Atajo)', desc: 'Estilo teclado', html: '<p class="blog-block-p">Pulsa <kbd>Ctrl</kbd> + <kbd>P</kbd> para imprimir esta checklist.</p>' },

    // 8. Gráficos y UI
    { id: 'chart-bar', cat: 'Gráficos y Extras', icon: '📊', label: 'Gráfico de Barras', desc: 'Estadísticas Visuales', html: '<div class="blog-chart-container"><div class="blog-chart-title">Motivos de Mudanza (España)</div><div class="blog-bar-chart"><div class="blog-bar-item"><div class="blog-bar-label">Trabajo</div><div class="blog-bar-track"><div class="blog-bar-fill" style="width: 45%;"></div></div><div class="blog-bar-value">45%</div></div><div class="blog-bar-item"><div class="blog-bar-label">Vivienda</div><div class="blog-bar-track"><div class="blog-bar-fill" style="width: 30%;"></div></div><div class="blog-bar-value">30%</div></div><div class="blog-bar-item"><div class="blog-bar-label">Familia</div><div class="blog-bar-track"><div class="blog-bar-fill" style="width: 25%;"></div></div><div class="blog-bar-value">25%</div></div></div></div><p class="blog-block-p"><br></p>' },
    { id: 'progress', cat: 'Gráficos y Extras', icon: '🚥', label: 'Barra de Progreso', desc: 'Porcentaje', html: '<div class="blog-progress"><p><span>Nivel de estrés si lo haces solo</span><span>95%</span></p><div class="blog-progress-track"><div class="blog-progress-fill" style="width: 95%; background: var(--error);"></div></div></div><div class="blog-progress"><p><span>Nivel de estrés con nosotros</span><span>5%</span></p><div class="blog-progress-track"><div class="blog-progress-fill" style="width: 5%;"></div></div></div><p class="blog-block-p"><br></p>' },
    { id: 'stats', cat: 'Gráficos y Extras', icon: '🔢', label: 'KPIs Estadísticas', desc: '3 números grandes', html: '<div class="blog-stats-block"><div><div class="blog-stat-num">500+</div><div class="blog-stat-desc">Mudanzas</div></div><div><div class="blog-stat-num">100%</div><div class="blog-stat-desc">Seguro</div></div><div><div class="blog-stat-num">4.9</div><div class="blog-stat-desc">Estrellas</div></div></div><p class="blog-block-p"><br></p>' },
    { id: 'testimonial', cat: 'Gráficos y Extras', icon: '⭐', label: 'Testimonio', desc: 'Reseña de cliente', html: '<div class="blog-testimonial"><p>"La mejor decisión fue contratarles. Llegaron a la hora, empaquetaron todo súper rápido y nada se rompió."</p><div class="blog-testimonial-author">María G. - Castellón</div></div><p class="blog-block-p"><br></p>' },
    { id: 'author', cat: 'Gráficos y Extras', icon: '👤', label: 'Perfil de Autor', desc: 'Avatar y Bio', html: '<div class="blog-author-bio"><img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300" alt="Autor" class="blog-author-avatar" onerror="this.onerror=null;this.src=\'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=300\';"><div class="blog-author-info"><h4>Laura Martínez</h4><p>Especialista en logística y organización de espacios en La Pompa. Te ayuda a hacer que tu mudanza sea un paseo.</p></div></div><p class="blog-block-p"><br></p>' },
    { id: 'accordion', cat: 'Gráficos y Extras', icon: '🔽', label: 'Acordeón / FAQ', desc: 'Desplegable interactivo', html: '<details class="blog-accordion"><summary>¿Cuánto cuesta un embalaje premium?</summary><p>El coste varía dependiendo del volumen, pero suele partir de 50€ adicionales al presupuesto base.</p></details><details class="blog-accordion"><summary>¿Incluye cajas fuertes?</summary><p>Sí, aunque requieren un suplemento especial por maquinaria pesada.</p></details><p class="blog-block-p"><br></p>' },
    { id: 'map', cat: 'Gráficos y Extras', icon: '🗺️', label: 'Mapa Simulado', desc: 'Ubicación local', html: '<div class="blog-map-sim">Ubicación de Mudanzas La Pompa</div><p class="blog-block-p"><br></p>' },
    { id: 'social', cat: 'Gráficos y Extras', icon: '🐦', label: 'Embed de Redes', desc: 'Ejemplo de Tweet simulado', html: '<div class="blog-social-embed"><div class="blog-social-header"><div class="blog-social-avatar"></div><div><div class="blog-social-name">Mudanzas La Pompa</div><div class="blog-social-handle">@lapompa_mudanzas</div></div></div><div class="blog-social-content">¡Hoy hemos batido el récord bajando un sofá por un 5º sin ascensor! Seguimos💪📦</div></div><p class="blog-block-p"><br></p>' }
];

let slashState = {
    active: false,
    query: '',
    range: null,
    selectedIndex: 0,
    filtered: []
};

// Se llamará desde admin.js cuando se inicialice o se abra el modal del blog
function initSlashMenuLogic() {
    const editor = document.getElementById('blog-edit-body');
    if (!editor) return;

    // Crear el menú si no existe
    if (!document.getElementById('slash-menu')) {
        const menu = document.createElement('div');
        menu.id = 'slash-menu';
        menu.className = 'slash-menu hidden';
        document.body.appendChild(menu);
    }

    editor.addEventListener('keydown', handleSlashKeydown);
    editor.addEventListener('keyup', handleSlashKeyup);
    // Para click fuera
    document.addEventListener('click', (e) => {
        const menu = document.getElementById('slash-menu');
        if (menu && !menu.contains(e.target) && e.target !== editor) {
            closeSlashMenu();
        }
    });
}

function handleSlashKeydown(e) {
    if (!slashState.active) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (slashState.selectedIndex < slashState.filtered.length - 1) {
            slashState.selectedIndex++;
            renderSlashMenu();
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (slashState.selectedIndex > 0) {
            slashState.selectedIndex--;
            renderSlashMenu();
        }
    } else if (e.key === 'Enter') {
        e.preventDefault();
        insertSelectedBlock();
    } else if (e.key === 'Escape') {
        closeSlashMenu();
    }
}

function handleSlashKeyup(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === 'Escape') return;

    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    if (range.startContainer.nodeType !== Node.TEXT_NODE) {
        closeSlashMenu();
        return;
    }

    const textPrefix = range.startContainer.textContent.slice(0, range.startOffset);
    // Regex para detectar / o /texto al final del cursor
    const match = textPrefix.match(/(?:^|\s)\/([^/\s]*)$/);

    if (match) {
        slashState.active = true;
        slashState.query = match[1].toLowerCase();
        slashState.range = range.cloneRange();

        // El inicio del range para la barra "/"
        const matchLength = match[0].length;
        const offsetAdjustment = match[0].startsWith(' ') || match[0].startsWith('\u00A0') ? 1 : 0;
        slashState.range.setStart(range.startContainer, range.startOffset - matchLength + offsetAdjustment);

        filterBlocks();
        showSlashMenu(range);
        renderSlashMenu();
    } else {
        closeSlashMenu();
    }
}

function filterBlocks() {
    if (!slashState.query) {
        slashState.filtered = [...BLOG_BLOCKS];
    } else {
        slashState.filtered = BLOG_BLOCKS.filter(b =>
            b.label.toLowerCase().includes(slashState.query) ||
            b.id.toLowerCase().includes(slashState.query) ||
            b.cat.toLowerCase().includes(slashState.query)
        );
    }
    slashState.selectedIndex = 0;
}

function showSlashMenu(range) {
    const menu = document.getElementById('slash-menu');
    if (!menu) return;
    menu.classList.remove('hidden');

    const rect = range.getBoundingClientRect();
    let top = rect.bottom + window.scrollY + 10;
    let left = rect.left + window.scrollX;

    // Boundary check
    if (top + 350 > window.innerHeight + window.scrollY) {
        top = rect.top + window.scrollY - 360; // Mostrar arriba si no hay espacio
    }
    if (left + 320 > window.innerWidth) {
        left = window.innerWidth - 340;
    }

    menu.style.top = top + 'px';
    menu.style.left = left + 'px';
}

function closeSlashMenu() {
    slashState.active = false;
    const menu = document.getElementById('slash-menu');
    if (menu) menu.classList.add('hidden');
}

function renderSlashMenu() {
    const menu = document.getElementById('slash-menu');
    if (!menu) return;

    if (slashState.filtered.length === 0) {
        menu.innerHTML = '<div style="padding: 12px; font-size: 0.85rem; color: #666;">No hay coincidencias...</div>';
        return;
    }

    let html = '';
    let currentCat = '';

    slashState.filtered.forEach((block, index) => {
        if (block.cat !== currentCat) {
            html += `<div class="slash-menu-category">${block.cat}</div>`;
            currentCat = block.cat;
        }

        const selectedClass = index === slashState.selectedIndex ? 'selected' : '';
        html += `
            <div class="slash-menu-item ${selectedClass}" data-index="${index}" onmousedown="slashItemClick(event, ${index})">
                <div class="slash-icon">${block.icon}</div>
                <div class="slash-text">
                    <span class="slash-label">${block.label}</span>
                    <span class="slash-desc">${block.desc}</span>
                </div>
            </div>
        `;
    });

    menu.innerHTML = html;

    // Scroll to selected
    const selectedEl = menu.querySelector('.selected');
    if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest' });
    }
}

function slashItemClick(e, index) {
    e.preventDefault(); // prevents losing focus
    slashState.selectedIndex = index;
    insertSelectedBlock();
}

function insertSelectedBlock() {
    if (!slashState.active || slashState.filtered.length === 0) return;

    const block = slashState.filtered[slashState.selectedIndex];
    const editor = document.getElementById('blog-edit-body');

    // Restaurar sel
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(slashState.range);

    // Insert HTML
    document.execCommand('insertHTML', false, block.html);

    closeSlashMenu();
}
