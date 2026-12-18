import { renderAdminOrderDetailModal } from './renderAdminOrderDetailModal.js';

export function renderOrdersManagementSection(): string {
  return \`<section class="orders-screen" aria-labelledby="orders-title">
    <header class="orders-heading">
      <div class="orders-heading-copy">
        <p class="orders-eyebrow">OPERACIÓN COMERCIAL <span aria-hidden="true">/</span> VENTAS</p>
        <h1 id="orders-title">Pedidos</h1>
        <p>Supervisa cada compra y gestiona su preparación, despacho y pago desde un solo lugar.</p>
      </div>
      <div class="orders-heading-actions">
        <button class="orders-button orders-button--secondary" id="orders-refresh" type="button">\${icon('refresh')}<span>Actualizar lista</span></button>
        <button class="orders-button orders-button--primary" id="orders-export" type="button">\${icon('download')}<span>Exportar página</span></button>
      </div>
    </header>

    <section class="orders-card" aria-label="Gestión de pedidos">
      <div class="orders-card-heading">
        <div>
          <p class="orders-section-kicker">SEGUIMIENTO</p>
          <h2>Estado de los pedidos</h2>
        </div>
        <span id="orders-result-count" class="orders-result-count" aria-live="polite">Cargando pedidos…</span>
      </div>

      <nav class="orders-status-tabs" aria-label="Filtrar pedidos por estado">
        \${statusTab('all', 'Todos')}\${statusTab('placed', 'Recibidos')}\${statusTab('confirmed', 'Confirmados')}\${statusTab('prepared', 'Preparados')}\${statusTab('shipped', 'Enviados')}\${statusTab('delivered', 'Entregados')}\${statusTab('cancelled', 'Cancelados')}
      </nav>

      <div class="orders-filters" aria-label="Filtros de pedidos">
        <label class="orders-search">
          \${icon('search')}
          <span class="sr-only">Buscar por pedido, cliente o teléfono</span>
          <input id="orders-search" type="search" placeholder="N.º de pedido, cliente o teléfono" autocomplete="off">
        </label>
        <label class="orders-select-label" for="orders-method-filter">
          <span>Medio de pago</span>
          <select id="orders-method-filter">
            <option value="all">Todos</option>
            <option value="wompi">Wompi</option>
            <option value="cod">Contra entrega</option>
          </select>
        </label>
        <label class="orders-select-label" for="orders-payment-filter">
          <span>Estado del pago</span>
          <select id="orders-payment-filter">
            <option value="all">Todos</option>
            <option value="approved">Aprobado</option>
            <option value="pending">Pendiente</option>
            <option value="collected">Recaudado</option>
            <option value="failed">Fallido</option>
          </select>
        </label>
        <button class="orders-reset-button" id="orders-reset-filters" type="button" hidden>Limpiar filtros</button>
      </div>

      <div id="orders-empty" class="orders-empty" role="status" aria-live="polite" hidden>
        <span class="orders-empty-icon" aria-hidden="true">\${icon('inbox')}</span>
        <h3>No encontramos pedidos</h3>
        <p>No hay resultados para los filtros seleccionados. Ajusta la búsqueda o limpia los filtros para consultar otros pedidos.</p>
        <button class="orders-button orders-button--secondary" id="orders-reset-empty" type="button">Limpiar filtros</button>
      </div>

      <div id="orders-table-region" class="orders-table-region" role="region" aria-label="Resultados de pedidos" tabindex="0">
        <table class="orders-table">
          <thead><tr>
            <th scope="col">Pedido</th>
            <th scope="col">Cliente</th>
            <th scope="col" class="orders-align-right">Total</th>
            <th scope="col">Medio de pago</th>
            <th scope="col">Estado del pedido</th>
            <th scope="col">Pago</th>
            <th scope="col">Acciones</th>
          </tr></thead>
          <tbody id="orders-table-body"><tr><td colspan="7" class="orders-loading">Cargando pedidos…</td></tr></tbody>
        </table>
      </div>

      <nav id="orders-pagination" class="admin-pagination" aria-label="Paginación de pedidos"></nav>
      <footer id="orders-summary" class="orders-summary" aria-live="polite">
        <span>Esperando resultados…</span><span>Total de esta página <strong>—</strong></span>
      </footer>
    </section>
    \${renderAdminOrderDetailModal()}
  </section>\`;
}

function statusTab(status: string, label: string): string {
  return '<button class="orders-status-tab' + (status === 'all' ? ' selected' : '') +
    '" type="button" data-orders-status="' + status + '" aria-pressed="' + (status === 'all') + '">' +
    label + '</button>';
}

function icon(name: 'refresh' | 'search' | 'download' | 'inbox'): string {
  const paths: Record<typeof name, string> = {
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.8-2L20 12M4 12l2.6 5a7 7 0 0 0 11.8-2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    download: '<path d="M12 3v11m0 0 4-4m-4 4-4-4"/><path d="M4 17v3h16v-3"/>',
    inbox: '<path d="M4 4h16l2 11v4H2v-4L4 4Z"/><path d="M2 14h5l2 3h6l2-3h5"/>',
  };
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
}
