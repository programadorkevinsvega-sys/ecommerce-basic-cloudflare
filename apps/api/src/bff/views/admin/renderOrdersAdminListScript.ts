export function renderOrdersAdminListScript(): string {
  return \`
    let activeOrderStatus = 'all';
    const orderStates = {
      placed: ['Recibido', 'orders-badge--neutral'],
      confirmed: ['Confirmado', 'orders-badge--info'],
      prepared: ['Preparado', 'orders-badge--info'],
      shipped: ['Enviado', 'orders-badge--info'],
      delivered: ['Entregado', 'orders-badge--success'],
      cancelled: ['Cancelado', 'orders-badge--danger'],
    };
    const paymentStates = {
      approved: ['Aprobado', 'orders-badge--success'],
      pending: ['Pendiente', 'orders-badge--warning'],
      collected: ['Recaudado', 'orders-badge--success'],
      failed: ['Fallido', 'orders-badge--danger'],
    };

    function filteredAdminOrders() {
      return window._adminOrdersList || [];
    }

    function renderAdminOrdersTable() {
      const visible = filteredAdminOrders();
      const meta = window._adminOrdersMeta || {};
      const total = Number(meta.total || 0);
      const body = document.getElementById('orders-table-body');
      const region = document.getElementById('orders-table-region');
      const empty = document.getElementById('orders-empty');
      if (!body || !region || !empty) return;

      const noResults = visible.length === 0 && total === 0;
      empty.hidden = !noResults;
      region.hidden = noResults;
      body.innerHTML = visible.length
        ? visible.map(renderAdminOrderRow).join('')
        : '<tr><td colspan="7" class="orders-loading">No hay pedidos en esta página.</td></tr>';

      const sum = visible.reduce((amount, order) => amount + Number(order.totalCents || 0), 0);
      const first = total ? (Number(meta.page || 1) - 1) * Number(meta.pageSize || 25) + 1 : 0;
      const last = Math.min(Number(meta.page || 1) * Number(meta.pageSize || 25), total);
      const count = document.getElementById('orders-result-count');
      if (count) count.textContent = total.toLocaleString('es-CO') + (total === 1 ? ' pedido' : ' pedidos');

      const summary = document.getElementById('orders-summary');
      if (summary) {
        summary.innerHTML = '<span>Mostrando <strong>' + first + '–' + last + '</strong> de <strong>' + total.toLocaleString('es-CO') + '</strong> pedidos</span>' +
          '<span>Total de esta página <strong>' + orderMoney(sum) + '</strong></span>';
      }

      const query = (document.getElementById('orders-search')?.value || '').trim();
      const method = document.getElementById('orders-method-filter')?.value || 'all';
      const payment = document.getElementById('orders-payment-filter')?.value || 'all';
      const hasFilters = activeOrderStatus !== 'all' || method !== 'all' || payment !== 'all' || query.length > 0;
      ['orders-reset-filters', 'orders-reset-empty'].forEach(id => {
        const button = document.getElementById(id);
        if (button) button.hidden = !hasFilters && id === 'orders-reset-filters';
      });
      renderOrdersPagination(meta);
    }

    function renderOrdersPagination(meta) {
      const nav = document.getElementById('orders-pagination');
      if (!nav) return;
      const total = Number(meta.total || 0);
      const page = Number(meta.page || 1);
      nav.hidden = total === 0;
      nav.innerHTML = '<button type="button" class="orders-page-button" data-orders-page="previous">Anterior</button>' +
        '<span aria-live="polite">Página ' + page + (meta.hasMore ? '+' : '') + '</span>' +
        '<button type="button" class="orders-page-button" data-orders-page="next">Siguiente</button>';
      nav.querySelector('[data-orders-page="previous"]').disabled = page <= 1;
      nav.querySelector('[data-orders-page="next"]').disabled = !meta.hasMore;
      nav.querySelector('[data-orders-page="previous"]').addEventListener('click', () => loadAdminOrders(page - 1));
      nav.querySelector('[data-orders-page="next"]').addEventListener('click', () => loadAdminOrders(page + 1));
    }

    function renderAdminOrderRow(order) {
      const fullId = String(order.id);
      const shortId = fullId.replace(/^ord-/, '');
      const displayId = (shortId.length > 12 ? shortId.slice(0, 8) : shortId).toUpperCase();
      const state = orderStates[order.status] || ['En proceso', 'orders-badge--neutral'];
      const payment = paymentStates[order.paymentStatus] || ['Pendiente', 'orders-badge--neutral'];
      const date = order.createdAt ? new Date(order.createdAt).toLocaleDateString('es-CO') : '—';
      const orderId = escapeHtml(fullId);
      const safeShortId = escapeHtml(displayId);
      const statusId = 'orders-status-' + shortId.replace(/[^a-zA-Z0-9_-]/g, '');
      const method = order.paymentMethod === 'wompi' ? 'Wompi' : 'Contra entrega';
      return '<tr>' +
        '<td data-label="Pedido"><div class="orders-id-cell"><a href="#" title="Identificador: ' + orderId + '" aria-label="Ver pedido ' + orderId + '" data-order-action="view" data-order-id="' + orderId + '">#' + safeShortId + '</a><small>' + escapeHtml(date) + '</small></div></td>' +
        '<td data-label="Cliente"><div class="orders-client-cell"><strong>' + escapeHtml(order.customerName || 'Cliente') + '</strong><small>' + escapeHtml(order.customerPhone || 'Sin teléfono') + '</small></div></td>' +
        '<td data-label="Total" class="orders-align-right"><strong class="orders-money">' + orderMoney(order.totalCents) + '</strong></td>' +
        '<td data-label="Medio de pago"><span class="orders-method-label">' + method + '</span></td>' +
        '<td data-label="Estado del pedido"><span class="orders-badge ' + state[1] + '">' + escapeHtml(state[0]) + '</span></td>' +
        '<td data-label="Pago"><span class="orders-badge ' + payment[1] + '">' + escapeHtml(payment[0]) + '</span></td>' +
        '<td data-label="Acciones"><div class="orders-action-cell"><button class="orders-row-action" type="button" data-order-action="view" data-order-id="' + orderId + '">Ver detalle</button>' +
        '<label class="sr-only" for="' + escapeHtml(statusId) + '">Cambiar estado del pedido ' + safeShortId + '</label>' +
        '<select class="orders-status-select" id="' + escapeHtml(statusId) + '" aria-label="Cambiar estado del pedido ' + orderId + '" data-order-action="status" data-order-id="' + orderId + '">' + orderStatusOptions(order.status) + '</select></div></td></tr>';
    }

    function orderStatusOptions(current) {
      const options = [['placed', 'Recibido'], ['confirmed', 'Confirmado'], ['prepared', 'Preparado'], ['shipped', 'Enviado'], ['delivered', 'Entregado'], ['cancelled', 'Cancelado']];
      return options.map(([value, label]) => '<option value="' + value + '"' + (current === value ? ' selected' : '') + '>' + label + '</option>').join('');
    }

    function orderMoney(cents) {
      const amount = Number(cents);
      return Number.isSafeInteger(amount) ? '$ ' + (amount / 100).toLocaleString('es-CO', { maximumFractionDigits: 0 }) : '—';
    }

    function exportFilteredAdminOrders() {
      const rows = [['Pedido', 'Fecha', 'Cliente', 'Teléfono', 'Total COP', 'Método', 'Estado', 'Pago']];
      filteredAdminOrders().forEach(order => rows.push([
        order.id, order.createdAt, order.customerName, order.customerPhone, Math.round(Number(order.totalCents || 0) / 100),
        order.paymentMethod, order.status, order.paymentStatus,
      ].map(csvOrderCell)));
      const blob = new Blob(['\\ufeff' + rows.map(row => row.join(',')).join('\\\\r\\\\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'pedidos.csv'; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function csvOrderCell(value) {
      let text = String(value ?? '');
      if (/^[=+@\\\\t\\\\r-]/.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    }

    function resetOrderFilters() {
      activeOrderStatus = 'all';
      const search = document.getElementById('orders-search');
      const method = document.getElementById('orders-method-filter');
      const payment = document.getElementById('orders-payment-filter');
      if (search) search.value = '';
      if (method) method.value = 'all';
      if (payment) payment.value = 'all';
      document.querySelectorAll('[data-orders-status]').forEach(tab => {
        const selected = tab.dataset.ordersStatus === 'all';
        tab.classList.toggle('selected', selected);
        tab.setAttribute('aria-pressed', String(selected));
      });
      loadAdminOrders(1);
    }

    document.querySelectorAll('[data-orders-status]').forEach(button => button.addEventListener('click', () => {
      activeOrderStatus = button.dataset.ordersStatus;
      window._adminOrdersPage = 1;
      document.querySelectorAll('[data-orders-status]').forEach(tab => {
        const selected = tab === button;
        tab.classList.toggle('selected', selected);
        tab.setAttribute('aria-pressed', String(selected));
      });
      loadAdminOrders(1);
    }));
    let orderSearchTimer;
    document.getElementById('orders-search')?.addEventListener('input', () => {
      clearTimeout(orderSearchTimer);
      orderSearchTimer = setTimeout(() => loadAdminOrders(1), 250);
    });
    ['orders-method-filter', 'orders-payment-filter'].forEach(id =>
      document.getElementById(id)?.addEventListener('change', () => loadAdminOrders(1))
    );
    document.getElementById('orders-refresh')?.addEventListener('click', () => loadAdminOrders(1));
    document.getElementById('orders-export')?.addEventListener('click', exportFilteredAdminOrders);
    document.getElementById('orders-reset-filters')?.addEventListener('click', resetOrderFilters);
    document.getElementById('orders-reset-empty')?.addEventListener('click', resetOrderFilters);

    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-order-action="view"], [data-order-modal-action]');
      if (!button) return;
      if (button.dataset.orderModalAction === 'close') window.closeOrderDetailModal?.();
      if (button.dataset.orderModalAction === 'save-status') window.applyModalStatusChange?.();
      if (button.dataset.orderAction === 'view') {
        event.preventDefault();
        window.openOrderDetailModal?.(button.dataset.orderId);
      }
    });
    document.getElementById('orders-table-body')?.addEventListener('change', (event) => {
      const select = event.target.closest('[data-order-action="status"]');
      if (select) window.updateOrderStatus?.(select.dataset.orderId, select.value);
    });
    window.renderAdminOrdersTable = renderAdminOrdersTable;
  \`;
}
