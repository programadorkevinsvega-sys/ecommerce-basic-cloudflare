import { Printer } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';

export function renderShippingLabelsAdminSection(): string {
  return `<header class="orders-heading"><div class="orders-heading-copy"><p class="orders-eyebrow">LOGÍSTICA <span>/</span> DOCUMENTOS</p><h1 id="shipping-labels-title">Imprimir guías</h1><p>Administra las guías de MiPaquete y las etiquetas internas de entregas locales.</p></div></header>
    <section class="card orders-card tracking-admin-card shipping-labels-card">
      <div class="orders-card-heading"><div><p class="orders-section-kicker">ENVÍOS NACIONALES</p><h2>Transportadoras · MiPaquete</h2><p>La transportadora genera el PDF oficial de la guía.</p></div><button class="orders-button orders-button--primary" type="button" data-tracking-action="print-shipment-batch">${renderAdminIcon(Printer)}Imprimir lote visible</button></div>
      <div class="shipping-table-scroll"><table class="shipping-table"><thead><tr><th>Pedido</th><th>Transportadora</th><th>Guía</th><th>Acción</th></tr></thead><tbody id="shipment-label-body"><tr><td colspan="4" class="shipping-empty">Cargando guías…</td></tr></tbody></table></div>
      <nav class="admin-pagination" id="shipment-label-pagination"><button class="admin-page-button" type="button" data-page-direction="previous" disabled>Anterior</button><span>Página 1</span><button class="admin-page-button" type="button" data-page-direction="next" disabled>Siguiente</button></nav>
    </section>
    <section class="card orders-card tracking-admin-card shipping-labels-card">
      <div class="orders-card-heading"><div><p class="orders-section-kicker">ENTREGA LOCAL</p><h2>Vega Store</h2><p>Etiquetas internas para pedidos que despacha el comercio. No son guías oficiales de transportadora.</p></div><button class="orders-button orders-button--primary" type="button" data-tracking-action="print-local-batch">${renderAdminIcon(Printer)}Imprimir lote local visible</button></div>
      <div class="shipping-table-scroll"><table class="shipping-table"><thead><tr><th>Pedido</th><th>Destinatario</th><th>Destino</th><th>Acción</th></tr></thead><tbody id="local-label-body"><tr><td colspan="4" class="shipping-empty">Cargando etiquetas locales…</td></tr></tbody></table></div>
      <nav class="admin-pagination" id="local-label-pagination"><button class="admin-page-button" type="button" data-page-direction="previous" disabled>Anterior</button><span>Página 1</span><button class="admin-page-button" type="button" data-page-direction="next" disabled>Siguiente</button></nav>
    </section>`;
}
