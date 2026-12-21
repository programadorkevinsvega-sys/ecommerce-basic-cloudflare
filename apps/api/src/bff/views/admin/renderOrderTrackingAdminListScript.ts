export function renderOrderTrackingAdminListScript(): string {
  return `
    async function loadAdminOrderTracking(page = trackingAdminPage) {
      trackingAdminPage = page;
      const body = document.getElementById('order-tracking-admin-body');
      const tableRegion = document.getElementById('order-tracking-admin-table-region');
      const emptyState = document.getElementById('order-tracking-admin-empty');
      const emptyTitle = document.getElementById('order-tracking-admin-empty-title');
      const emptyDescription = document.getElementById('order-tracking-admin-empty-description');
      const retryButton = document.getElementById('tracking-admin-retry');
      const pager = document.getElementById('order-tracking-admin-pagination');
      if (!body || !tableRegion || !emptyState || !pager) return;
      tableRegion.hidden = false; emptyState.hidden = true; pager.hidden = true;
      body.innerHTML = '<tr><td colspan="5" class="orders-loading">Consultando seguimiento…</td></tr>';
      const params = new URLSearchParams({ page: String(page), pageSize: '25', q: document.getElementById('tracking-admin-query').value.trim(), status: document.getElementById('tracking-admin-status').value });
      try {
        const response = await fetch('/api/v1/admin/orders/tracking?' + params);
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.error || 'No se pudo cargar el seguimiento');
        trackingAdminItems = data.items || []; trackingAdminTotal = data.total || 0;
        renderAdminOrderTracking();
      } catch (error) {
        tableRegion.hidden = true; emptyState.hidden = false; pager.hidden = true;
        if (emptyTitle) emptyTitle.textContent = 'No se pudo cargar el seguimiento';
        if (emptyDescription) emptyDescription.textContent = error.message || 'Error al consultar los pedidos. Intenta nuevamente.';
        if (retryButton) retryButton.hidden = false;
        body.innerHTML = '';
      }
    }
    function renderAdminOrderTracking() {
      const body = document.getElementById('order-tracking-admin-body');
      const tableRegion = document.getElementById('order-tracking-admin-table-region');
      const emptyState = document.getElementById('order-tracking-admin-empty');
      const emptyTitle = document.getElementById('order-tracking-admin-empty-title');
      const emptyDescription = document.getElementById('order-tracking-admin-empty-description');
      const retryButton = document.getElementById('tracking-admin-retry');
      const pager = document.getElementById('order-tracking-admin-pagination');
      const hasItems = trackingAdminItems.length > 0;
      tableRegion.hidden = !hasItems; emptyState.hidden = hasItems;
      if (hasItems) {
        retryButton.hidden = true;
        body.innerHTML = trackingAdminItems.map((item) => '<tr><td data-label="Pedido / Cliente"><div class="orders-client-cell"><strong>#' + escapeHtml(item.orderId) + '</strong><span>' + escapeHtml(item.customerName) + '</span><small>' + escapeHtml(item.customerEmail) + '</small></div></td><td data-label="Estado"><span class="orders-badge orders-badge--' + (trackingStatusBadgeClasses[item.status] || 'neutral') + '">' + escapeHtml(trackingStatusLabels[item.status] || item.status) + '</span></td><td data-label="Transportadora / Guía"><div class="orders-client-cell"><strong>' + escapeHtml(item.shippingCarrier || '—') + '</strong><small>' + escapeHtml(item.shippingTrackingNumber || 'Sin guía') + '</small></div></td><td data-label="Entrega estimada">' + escapeHtml(item.estimatedDeliveryDate || (item.minEstimatedDays != null ? item.minEstimatedDays + '–' + item.maxEstimatedDays + ' días hábiles' : 'No definida')) + '</td><td data-label="Acciones"><div class="tracking-admin-row-actions"><button class="orders-button orders-button--secondary orders-button--compact" type="button" data-order-id="' + encodeURIComponent(item.orderId) + '">Gestionar</button></div></td></tr>').join('');
        body.querySelectorAll('[data-order-id]').forEach((button) => button.addEventListener('click', () => openOrderTrackingEditor(button.dataset.orderId)));
      } else {
        body.innerHTML = '';
        emptyTitle.textContent = 'No encontramos pedidos';
        emptyDescription.textContent = 'No hay pedidos que coincidan con la búsqueda o los filtros seleccionados.';
        retryButton.hidden = true;
      }
      const totalPages = Math.max(1, Math.ceil(trackingAdminTotal / 25));
      const from = trackingAdminTotal ? (trackingAdminPage - 1) * 25 + 1 : 0;
      pager.querySelector('span').textContent = from + '–' + Math.min(trackingAdminPage * 25, trackingAdminTotal) + ' de ' + trackingAdminTotal + ' · Página ' + trackingAdminPage + ' de ' + totalPages;
      pager.hidden = totalPages <= 1;
      pager.querySelector('[data-page-direction="previous"]').disabled = trackingAdminPage <= 1;
      pager.querySelector('[data-page-direction="next"]').disabled = trackingAdminPage >= totalPages;
    }
  `;
}
