import { Inbox, Search, X } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';

export function renderOrderTrackingAdminSection(): string {
  return `<section class="order-tracking-admin" data-shipping-panel="tracking" hidden aria-labelledby="order-tracking-admin-title">
    <header class="orders-heading"><div class="orders-heading-copy"><p class="orders-eyebrow">LOGÍSTICA <span aria-hidden="true">/</span> OPERACIÓN</p><h1 id="order-tracking-admin-title">Seguimiento de pedidos</h1><p>Actualiza la preparación y la información de envío que verá el cliente.</p></div></header>
    <section class="card orders-card tracking-admin-card" aria-label="Seguimiento de pedidos">
      <div class="orders-filters tracking-admin-filters" aria-label="Filtros de seguimiento">
        <label class="orders-search tracking-admin-search"><span class="sr-only">Buscar pedido o cliente</span>${renderAdminIcon(Search)}<input id="tracking-admin-query" type="search" placeholder="Número de pedido, nombre o correo" autocomplete="off" /></label>
        <label class="orders-select-label" for="tracking-admin-status"><span>Estado</span><select id="tracking-admin-status"><option value="">Todos</option><option value="confirmed">Confirmado</option><option value="prepared">Preparado</option><option value="shipped">Enviado</option><option value="delivered">Entregado</option></select></label>
        <button class="orders-button orders-button--secondary" type="button" data-tracking-action="search">Buscar</button>
      </div>
      <div id="order-tracking-admin-table-region" class="orders-table-region tracking-admin-table-region" role="region" aria-label="Resultados de seguimiento" tabindex="0">
        <table class="orders-table tracking-admin-table">
          <thead><tr><th scope="col">Pedido / Cliente</th><th scope="col">Estado</th><th scope="col">Transportadora / Guía</th><th scope="col">Entrega estimada</th><th scope="col">Acciones</th></tr></thead>
          <tbody id="order-tracking-admin-body"><tr><td colspan="5" class="orders-loading">Consultando seguimiento…</td></tr></tbody>
        </table>
      </div>
      <div id="order-tracking-admin-empty" class="orders-empty tracking-admin-empty" role="status" aria-live="polite" hidden>
        <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(Inbox)}</span>
        <h3 id="order-tracking-admin-empty-title">No encontramos pedidos</h3>
        <p id="order-tracking-admin-empty-description">No hay pedidos que coincidan con la búsqueda o los filtros seleccionados.</p>
        <button id="tracking-admin-retry" class="orders-button orders-button--secondary" type="button" data-tracking-action="search" hidden>Reintentar</button>
      </div>
      <nav class="admin-pagination orders-pagination" id="order-tracking-admin-pagination" aria-label="Paginación de seguimiento de pedidos" hidden><button class="orders-page-button" type="button" data-page-direction="previous" disabled>Anterior</button><span>Página 1</span><button class="orders-page-button" type="button" data-page-direction="next" disabled>Siguiente</button></nav>
    </section>
    <dialog id="order-tracking-edit-dialog" class="shipping-detail-dialog tracking-admin-dialog" aria-labelledby="tracking-edit-title">
      <form id="order-tracking-edit-form"><header><div><h2 id="tracking-edit-title">Actualizar seguimiento</h2><p id="tracking-edit-customer"></p></div><button class="orders-button orders-button--secondary orders-button--compact tracking-dialog-close" type="button" data-tracking-action="close" aria-label="Cerrar">${renderAdminIcon(X)}</button></header>
        <input id="tracking-edit-order-id" type="hidden" />
        <section class="tracking-admin-block tracking-order-status"><h3>Estado del pedido</h3><p>Este estado describe la preparación y entrega del pedido; no indica si MiPaquete ya confirmó una guía.</p>
          <section class="tracking-admin-timeline"><h4>Historial del pedido</h4><ol id="tracking-edit-timeline"></ol></section>
          <label for="tracking-edit-status"><span>Estado del pedido</span><select id="tracking-edit-status"><option value="placed">Recibido</option><option value="confirmed">Confirmado</option><option value="prepared">Preparado</option><option value="shipped">Enviado</option><option value="delivered">Entregado</option><option value="cancelled">Cancelado</option></select></label>
          <label for="tracking-edit-status-note"><span>Nota del cambio (opcional)</span><input id="tracking-edit-status-note" maxlength="300" /></label>
          <button id="tracking-edit-status-submit" class="orders-button orders-button--primary" type="button" data-tracking-action="save-status">Actualizar estado del pedido</button>
          <p id="tracking-order-message" role="status"></p>
        </section>
        <section class="tracking-admin-block tracking-shipment-status"><h3>Guía y estado del envío</h3><p>Estado independiente del pedido, informado por MiPaquete. Una guía pendiente no debe generarse de nuevo.</p>
          <p class="tracking-shipment-state"><strong>Estado de la guía:</strong> <span id="tracking-shipment-status">Consultando…</span></p>
          <p id="tracking-shipment-provider-status" class="tracking-provider-hint" role="status"></p>
          <label for="tracking-edit-carrier"><span>Transportadora</span><input id="tracking-edit-carrier" maxlength="100" placeholder="Se completa con la respuesta de MiPaquete" /></label>
          <label for="tracking-edit-number"><span>Número de guía</span><input id="tracking-edit-number" maxlength="120" placeholder="Se completa cuando MiPaquete confirma la guía" /></label>
          <label for="tracking-edit-url"><span>PDF de la guía</span><input id="tracking-edit-url" type="url" placeholder="Enlace del PDF devuelto por MiPaquete" /></label>
          <label for="tracking-edit-date"><span>Fecha estimada de entrega (opcional)</span><input id="tracking-edit-date" type="date" /><small>Completa una fecha exacta solo si el proveedor la informa.</small></label>
          <p id="tracking-shipment-message" role="status"></p>
          <div class="tracking-shipment-actions"><button class="orders-button orders-button--primary" type="button" data-tracking-action="create-guide">Generar guía MiPaquete</button><button class="orders-button orders-button--secondary" type="submit">Guardar datos de guía</button></div>
        </section>
        <footer><button class="orders-button orders-button--secondary" type="button" data-tracking-action="close">Cerrar</button></footer>
      </form>
    </dialog>
  </section>`;
}
