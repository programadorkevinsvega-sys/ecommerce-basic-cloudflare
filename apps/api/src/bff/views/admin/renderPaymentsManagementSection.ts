import { AlertCircle, Inbox, Plus, Search, X } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';
export function renderPaymentsManagementSection(): string {
  return `
    <section class="orders-screen payments-screen" aria-labelledby="payments-title">
      <header class="orders-heading">
        <div class="orders-heading-copy">
          <p class="orders-eyebrow">OPERACIÓN FINANCIERA <span aria-hidden="true">/</span> PAGOS</p>
          <h1 id="payments-title">Pagos</h1>
          <p>Administra los recaudos contra entrega, las conciliaciones y los movimientos de pago.</p>
        </div>
      </header>
      <section class="payments-page-panel" data-payment-panel="collections" aria-labelledby="payments-page-collections">
        <div id="cod-collection-section" class="orders-card">
          <header class="orders-card-heading">
            <div>
              <p class="orders-section-kicker">HISTORIAL DE RECAUDOS</p>
              <h2 id="payments-page-collections">Recaudos contra entrega</h2>
            </div>
            <div class="orders-heading-actions">
              <span id="cod-collections-result-count" class="orders-result-count" aria-live="polite">Cargando recaudos…</span>
              <button type="button" class="orders-button orders-button--primary" data-payment-action="open-cod">${renderAdminIcon(Plus)}<span>Crear nuevo recaudo</span></button>
            </div>
          </header>
          <div id="cod-collections-empty" class="orders-empty" role="status" aria-live="polite" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(Inbox)}</span>
            <h3>No hay recaudos registrados</h3>
            <p>Los recaudos confirmados aparecerán aquí con su pedido, valor, fecha y responsable.</p>
          </div>
          <div id="cod-collections-error" class="orders-empty" role="alert" aria-live="assertive" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(AlertCircle)}</span>
            <h3>No se pudieron cargar los recaudos</h3>
            <p>Verifica la conexión e inténtalo de nuevo.</p>
          </div>
          <div id="cod-collections-table-region" class="orders-table-region" role="region" aria-label="Recaudos registrados" tabindex="0">
            <table class="orders-table">
              <thead><tr>
                <th scope="col">Pedido</th>
                <th scope="col">Recibo / guía</th>
                <th scope="col" class="orders-align-right">Monto recibido</th>
                <th scope="col">Fecha</th>
                <th scope="col">Registrado por</th>
                <th scope="col">Acciones</th>
              </tr></thead>
              <tbody id="cod-collections-table-body"><tr><td colspan="6" class="orders-loading">Cargando recaudos…</td></tr></tbody>
            </table>
          </div>
          <nav id="payments-pagination-collections" class="admin-pagination" aria-label="Paginación de recaudos"></nav>
        </div>
      </section>
      <section class="payments-page-panel" data-payment-panel="conciliation" aria-labelledby="payments-page-conciliation" hidden>
        <div id="settlement-section" class="orders-card">
          <header class="orders-card-heading">
            <div>
              <p class="orders-section-kicker">CONCILIACIÓN DE LIQUIDACIONES</p>
              <h2 id="payments-page-conciliation">Conciliaciones de Wompi</h2>
            </div>
            <div class="orders-heading-actions">
              <span id="settlement-result-count" class="orders-result-count" aria-live="polite">Cargando conciliaciones…</span>
              <button type="button" class="orders-button orders-button--primary" data-payment-action="open-settlement">${renderAdminIcon(Plus)}<span>Crear conciliación</span></button>
            </div>
          </header>
          <div id="settlement-empty" class="orders-empty" role="status" aria-live="polite" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(Inbox)}</span>
            <h3>No hay conciliaciones registradas</h3>
            <p>Las liquidaciones de Wompi que registres aparecerán aquí para comparar la comisión estimada con la real.</p>
          </div>
          <div id="settlement-error" class="orders-empty" role="alert" aria-live="assertive" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(AlertCircle)}</span>
            <h3>No se pudieron cargar las conciliaciones</h3>
            <p>Verifica la conexión e inténtalo de nuevo.</p>
          </div>
          <div id="settlement-table-region" class="orders-table-region" role="region" aria-label="Conciliaciones registradas" tabindex="0">
            <table class="orders-table">
              <thead><tr>
                <th scope="col">Pedido</th>
                <th scope="col" class="orders-align-right">Estimación</th>
                <th scope="col" class="orders-align-right">Liquidación real</th>
                <th scope="col" class="orders-align-right">Diferencia</th>
                <th scope="col">Reporte</th>
                <th scope="col">Acciones</th>
              </tr></thead>
              <tbody id="settlement-table-body"><tr><td colspan="6" class="orders-loading">Cargando conciliaciones…</td></tr></tbody>
            </table>
          </div>
          <nav id="payments-pagination-settlements" class="admin-pagination" aria-label="Paginación de conciliaciones"></nav>
        </div>
      </section>
      <section class="payments-page-panel" data-payment-panel="transactions" aria-labelledby="payments-page-transactions" hidden>
        <div id="payment-transactions-section" class="orders-card">
          <header class="orders-card-heading">
            <div>
              <p class="orders-section-kicker">MOVIMIENTOS DE PAGO</p>
              <h2 id="payments-page-transactions">Transacciones recientes</h2>
              <p>Consulta los movimientos de Wompi y los pagos contra entrega.</p>
            </div>
            <div class="orders-heading-actions">
              <span id="payments-transactions-result-count" class="orders-result-count" aria-live="polite">Cargando transacciones…</span>
            </div>
          </header>
          <div class="orders-filters" aria-label="Filtros de transacciones">
            <label class="orders-search" for="payments-search">
              <span class="sr-only">Buscar por referencia, pedido o estado</span>
              ${renderAdminIcon(Search)}
              <input id="payments-search" type="search" placeholder="Referencia Wompi o número de pedido" autocomplete="off" />
            </label>
          </div>
          <div id="payments-transactions-empty" class="orders-empty" role="status" aria-live="polite" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(Inbox)}</span>
            <h3>No encontramos transacciones</h3>
            <p>No hay movimientos que coincidan con la búsqueda. Ajusta el criterio e inténtalo de nuevo.</p>
          </div>
          <div id="payments-transactions-error" class="orders-empty" role="alert" aria-live="assertive" hidden>
            <span class="orders-empty-icon" aria-hidden="true">${renderAdminIcon(AlertCircle)}</span>
            <h3>No se pudieron cargar las transacciones</h3>
            <p>Verifica la conexión e inténtalo de nuevo.</p>
          </div>
          <div id="payments-transactions-table-region" class="orders-table-region" role="region" aria-label="Transacciones recientes" tabindex="0">
            <table class="orders-table">
              <thead><tr>
                <th scope="col">Referencia de transacción</th>
                <th scope="col">Factura</th>
                <th scope="col">Pedido</th>
                <th scope="col">Cliente</th>
                <th scope="col">Método</th>
                <th scope="col" class="orders-align-right">Monto</th>
                <th scope="col">Estado</th>
                <th scope="col">Fecha</th>
              </tr></thead>
              <tbody id="payments-table-body"><tr><td colspan="8" class="orders-loading">Cargando transacciones…</td></tr></tbody>
            </table>
          </div>
          <nav id="payments-pagination-transactions" class="admin-pagination" aria-label="Paginación de transacciones"></nav>
        </div>
      </section>
            <div id="cod-collection-modal" class="payments-modal" hidden>
        <button class="payments-modal-backdrop" type="button" data-payment-action="close-cod" aria-label="Cerrar formulario de recaudo"></button>
        <section class="payments-modal-dialog cod-collection-dialog" role="dialog" aria-modal="true" aria-labelledby="cod-modal-title" tabindex="-1">
          <header><div><h2 id="cod-modal-title">Crear nuevo recaudo</h2><p>Elige un pedido local marcado como entregado y registra el efectivo recibido.</p></div><button class="payments-modal-close" type="button" data-payment-action="close-cod" aria-label="Cerrar">${renderAdminIcon(X)}</button></header>
          <form class="payments-modal-form" data-payment-form="cod">
            <div class="payments-modal-field"><label for="cod-order-id">Entrega local pendiente de recaudo *</label><select id="cod-order-id" required><option value="">Cargando entregas…</option></select><nav class="admin-pagination cod-order-pager" aria-label="Paginación de entregas pendientes"><button class="orders-page-button" type="button" id="cod-order-prev" disabled>Anterior</button><span id="cod-order-page">Página 1</span><button class="orders-page-button" type="button" id="cod-order-next" disabled>Siguiente</button></nav></div>
            <div class="payments-modal-field"><label for="cod-amount">Monto recibido (COP) *</label><input id="cod-amount" data-cop-input inputmode="numeric" autocomplete="off" type="text" placeholder="50.000" required /></div>
            <div class="payments-modal-field"><label for="cod-receipt">Recibo / referencia de entrega local</label><input id="cod-receipt" type="text" maxlength="120" placeholder="Se completa al elegir el pedido" /></div>
            <footer><button type="button" class="orders-button orders-button--secondary" data-payment-action="close-cod">Cancelar</button><button type="submit" class="orders-button orders-button--primary">Registrar recaudo</button></footer>
          </form>
        </section>
      </div>
      <div id="settlement-modal" class="payments-modal" hidden>
        <button class="payments-modal-backdrop" type="button" data-payment-action="close-settlement" aria-label="Cerrar formulario de conciliación"></button>
        <section class="payments-modal-dialog settlement-dialog" role="dialog" aria-modal="true" aria-labelledby="settlement-modal-title" tabindex="-1">
          <header><div><h2 id="settlement-modal-title">Crear conciliación</h2><p>Usa los datos reales del reporte de liquidación de Wompi.</p></div><button class="payments-modal-close" type="button" data-payment-action="close-settlement" aria-label="Cerrar">${renderAdminIcon(X)}</button></header>
          <form class="payments-modal-form" data-payment-form="settlement">
            <div class="payments-modal-field"><label for="settlement-order-id">Pedido Wompi aprobado *</label><input id="settlement-order-id" required /></div>
            <div class="payments-modal-field"><label for="settlement-fee">Comisión real (COP) *</label><input id="settlement-fee" data-cop-input type="text" inputmode="numeric" autocomplete="off" placeholder="1.450" required /></div>
            <div class="payments-modal-field"><label for="settlement-report-ref">Referencia del reporte *</label><input id="settlement-report-ref" maxlength="120" required /></div>
            <footer><button type="button" class="orders-button orders-button--secondary" data-payment-action="close-settlement">Cancelar</button><button type="submit" class="orders-button orders-button--primary">Guardar conciliación</button></footer>
          </form>
        </section>
      </div>
      <div id="settlement-correction-modal" class="payments-modal" hidden>
        <button class="payments-modal-backdrop" type="button" data-payment-action="close-correction" aria-label="Cerrar corrección"></button>
        <section class="payments-modal-dialog settlement-correction-dialog" role="dialog" aria-modal="true" aria-labelledby="settlement-correction-title" tabindex="-1">
          <header><div><h2 id="settlement-correction-title">Corregir conciliación</h2><p>Se conservará el registro anterior y esta corrección quedará en la auditoría.</p></div><button class="payments-modal-close" type="button" data-payment-action="close-correction" aria-label="Cerrar">${renderAdminIcon(X)}</button></header>
          <form class="payments-modal-form" data-payment-form="correction">
            <input id="settlement-correction-order" type="hidden" />
            <div class="payments-modal-field"><label for="settlement-correction-fee">Comisión real corregida (COP) *</label><input id="settlement-correction-fee" data-cop-input type="text" inputmode="numeric" autocomplete="off" required /></div>
            <div class="payments-modal-field"><label for="settlement-correction-reference">Referencia del reporte *</label><input id="settlement-correction-reference" maxlength="120" required /></div>
            <div class="payments-modal-field"><label for="settlement-correction-reason">Motivo de la corrección *</label><textarea id="settlement-correction-reason" minlength="5" maxlength="500" rows="3" required></textarea></div>
            <footer><button type="button" class="orders-button orders-button--secondary" data-payment-action="close-correction">Cancelar</button><button type="submit" class="orders-button orders-button--primary">Guardar corrección</button></footer>
          </form>
        </section>
      </div>
      <dialog id="payment-record-details" class="payments-detail-dialog" aria-labelledby="payment-detail-title">
        <header><h2 id="payment-detail-title">Detalle del movimiento</h2><form method="dialog"><button class="payments-modal-close" aria-label="Cerrar">${renderAdminIcon(X)}</button></form></header>
        <dl id="payment-detail-fields"></dl>
      </dialog>
    </section>
  `;
}
