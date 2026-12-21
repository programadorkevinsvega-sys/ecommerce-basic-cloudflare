import { Printer } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';

export function renderShippingLabelsAdminSection(): string {
  return `<div class="shipping-labels-screen">
    <header class="orders-heading"><div class="orders-heading-copy"><p class="orders-eyebrow">LOGÍSTICA <span aria-hidden="true">/</span> DOCUMENTOS</p><h1 id="shipping-labels-title">Imprimir guías</h1><p>Consulta las guías de MiPaquete y prepara las etiquetas de entrega local.</p></div></header>
    <section class="card orders-card shipping-labels-card" aria-labelledby="shipment-label-heading">
      <div class="orders-card-heading"><div><p class="orders-section-kicker">ENVÍOS NACIONALES</p><h2 id="shipment-label-heading">Guías de MiPaquete</h2><p>Documentos oficiales generados y confirmados por la transportadora.</p><span id="shipment-label-count" class="orders-result-count" aria-live="polite">Consultando guías…</span></div><button class="orders-button orders-button--primary" type="button" data-tracking-action="print-shipment-batch">${renderAdminIcon(Printer)}<span>Imprimir lote visible</span></button></div>
      <div class="orders-table-region shipping-table-scroll" role="region" aria-label="Guías pendientes de MiPaquete" tabindex="0">
        <table class="orders-table shipping-labels-table"><thead><tr><th scope="col">Pedido</th><th scope="col">Transportadora</th><th scope="col">Guía</th><th scope="col">Acciones</th></tr></thead><tbody id="shipment-label-body" aria-live="polite"><tr><td colspan="4" class="orders-loading">Consultando guías…</td></tr></tbody></table>
      </div>
      <nav class="admin-pagination shipping-labels-pagination" id="shipment-label-pagination" aria-label="Paginación de guías MiPaquete"><button class="orders-page-button" type="button" data-page-direction="previous" aria-controls="shipment-label-body" disabled>Anterior</button><span aria-live="polite">Página 1</span><button class="orders-page-button" type="button" data-page-direction="next" aria-controls="shipment-label-body" disabled>Siguiente</button></nav>
    </section>
    <section class="card orders-card shipping-labels-card" aria-labelledby="local-label-heading">
      <div class="orders-card-heading"><div><p class="orders-section-kicker">ENTREGA LOCAL</p><h2 id="local-label-heading">Etiquetas de entrega local</h2><p>Etiquetas internas para pedidos despachados por el comercio; no son guías de transportadora.</p><span id="local-label-count" class="orders-result-count" aria-live="polite">Consultando etiquetas…</span></div><button class="orders-button orders-button--primary" type="button" data-tracking-action="print-local-batch">${renderAdminIcon(Printer)}<span>Imprimir lote local visible</span></button></div>
      <div class="orders-table-region shipping-table-scroll" role="region" aria-label="Etiquetas pendientes de entrega local" tabindex="0">
        <table class="orders-table shipping-labels-table"><thead><tr><th scope="col">Pedido</th><th scope="col">Destinatario</th><th scope="col">Destino</th><th scope="col">Acciones</th></tr></thead><tbody id="local-label-body" aria-live="polite"><tr><td colspan="4" class="orders-loading">Consultando etiquetas locales…</td></tr></tbody></table>
      </div>
      <nav class="admin-pagination shipping-labels-pagination" id="local-label-pagination" aria-label="Paginación de etiquetas locales"><button class="orders-page-button" type="button" data-page-direction="previous" aria-controls="local-label-body" disabled>Anterior</button><span aria-live="polite">Página 1</span><button class="orders-page-button" type="button" data-page-direction="next" aria-controls="local-label-body" disabled>Siguiente</button></nav>
    </section>
  </div>`;
}
