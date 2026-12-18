import { renderInventoryAdjustModal } from './renderInventoryAdjustModal.js';
import { Download, RefreshCw, Search } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';

export function renderInventoryManagementSection(): string {
  return `<section class="inventory-screen" aria-labelledby="inventory-title">
    <header class="inventory-heading">
      <div class="inventory-heading-copy">
        <p class="inventory-eyebrow">OPERACIÓN COMERCIAL <span aria-hidden="true">/</span> EXISTENCIAS</p>
        <h1 id="inventory-title">Inventario</h1>
        <p>Consulta existencias disponibles, controla niveles de stock y registra movimientos por producto.</p>
      </div>
      <div class="inventory-heading-actions">
        <button class="orders-button orders-button--secondary" id="inventory-refresh" type="button">${renderAdminIcon(RefreshCw)}<span>Actualizar lista</span></button>
        <button class="orders-button orders-button--primary" id="inventory-export" type="button">${renderAdminIcon(Download)}<span>Exportar página</span></button>
      </div>
    </header>
    <div id="inventory-message" class="inventory-message" role="status" hidden></div>
    <section class="inventory-kpis" aria-label="Resumen del inventario">
      ${metric('inv-kpi-total', 'SKUs registrados', 'Productos con inventario')}
      ${metric('inv-kpi-available', 'Unidades disponibles', 'Stock menos unidades reservadas')}
      ${metric('inv-kpi-reserved', 'Unidades reservadas', 'Apartadas para pedidos')}
      ${metric('inv-kpi-low', 'Alertas de stock', 'Disponibles por debajo de 10 unidades')}
    </section>
    <div class="inventory-columns">
      <section class="inventory-card inventory-list" aria-labelledby="inventory-list-title">
        <div class="inventory-card-heading">
          <div><p class="inventory-section-kicker">CONTROL DE EXISTENCIAS</p><h2 id="inventory-list-title">Stock por producto</h2></div>
          <span id="inventory-result-count" class="inventory-result-count" aria-live="polite">Cargando inventario…</span>
        </div>
        <div class="inventory-status-tabs" role="group" aria-label="Filtrar por nivel de stock">
          ${filterTab('all', 'Todos')}${filterTab('low', 'Stock bajo')}${filterTab('out', 'Agotado')}
        </div>
        <div class="inventory-search-wrap"><label class="inventory-search">${renderAdminIcon(Search)}<span class="sr-only">Buscar producto o SKU</span><input id="inventory-search" type="search" placeholder="Buscar producto o SKU"></label></div>
        <div id="inventory-empty" class="inventory-empty" role="status" hidden><h2>No encontramos productos</h2><p>No hay resultados para los filtros seleccionados. Ajusta la búsqueda o limpia los filtros para consultar otras existencias.</p><button class="inventory-secondary-button" id="inventory-reset" type="button">Limpiar filtros</button></div>
        <div id="inventory-table-region" class="inventory-table-region" role="region" aria-label="Tabla de inventario, desplazable" tabindex="0">
          <table class="inventory-table"><thead><tr><th scope="col">Producto</th><th scope="col">Stock total · reservado · disponible</th><th scope="col" class="inventory-align-right">Umbral</th><th scope="col">Estado</th><th scope="col">Acción</th></tr></thead>
          <tbody id="inventory-table-body"><tr><td colspan="5" class="inventory-loading">Carga el inventario para consultar existencias…</td></tr></tbody></table>
        </div>
        <div id="inventory-summary" class="inventory-summary" aria-live="polite">—</div>
        <nav id="inventory-pagination" class="taxonomy-pagination" aria-label="Paginación del inventario"></nav>
      </section>
      <aside class="inventory-card inventory-movement-card" aria-labelledby="inventory-movements-title"><h2 id="inventory-movements-title">Movimientos recientes</h2><p class="inventory-movement-caption">Ajustes registrados en la bitácora administrativa.</p><ul id="inventory-movements" class="inventory-movements" aria-live="polite"><li class="inventory-movement-empty">Cargando movimientos…</li></ul></aside>
    </div>
    ${renderInventoryAdjustModal()}
  </section>`;
}

function metric(id: string, label: string, note: string): string {
  return `<article class="inventory-metric"><span>${label}</span><strong id="${id}">—</strong><small>${note}</small></article>`;
}

function filterTab(level: string, label: string): string {
  return `<button class="inventory-filter-tab${level === 'all' ? ' selected' : ''}" type="button" data-inventory-level="${level}" aria-pressed="${level === 'all'}">${label}<span data-inventory-count="${level}">0</span></button>`;
}

