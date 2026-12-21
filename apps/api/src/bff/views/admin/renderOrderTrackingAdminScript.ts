import { renderOrderTrackingAdminShipmentScript } from './renderOrderTrackingAdminShipmentScript.js';

export function renderOrderTrackingAdminScript(): string {
  return `
    let trackingAdminPage = 1;
    let trackingAdminTotal = 0;
    let trackingAdminItems = [];
    let trackingAdminTimer;
    let trackingEditingStatus = '';
    let labelPage = 1; let labelItems = []; let labelTotal = 0;
    let localLabelPage = 1; let localLabelItems = []; let localLabelTotal = 0;
    async function loadLocalDeliveryLabels(page = localLabelPage) {
      localLabelPage = page; const body = document.getElementById('local-label-body'); if (!body) return;
      try { const params = new URLSearchParams({ page: String(page), pageSize: '25', unprinted: 'true' });
        const response = await fetch('/api/v1/admin/shipping/local/labels?' + params); const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'No se pudieron cargar las etiquetas locales');
        localLabelItems = data.items || []; localLabelTotal = data.total || 0;
        body.innerHTML = localLabelItems.length ? localLabelItems.map((item) => '<tr><td>#' + escapeHtml(item.orderId) + '</td><td>' + escapeHtml(item.customerName) + '<small>' + escapeHtml(item.customerPhone) + '</small></td><td>' + escapeHtml(item.municipality) + '<small>' + escapeHtml(item.addressLine) + '</small></td><td><div class="shipping-row-actions"><button class="orders-button orders-button--secondary orders-button--compact" type="button" data-local-print="' + escapeHtml(item.orderId) + '">Imprimir etiqueta</button><button class="orders-button orders-button--secondary orders-button--compact" type="button" data-local-mark="' + escapeHtml(item.orderId) + '">Marcar impresa</button></div></td></tr>').join('') : '<tr><td colspan="4" class="shipping-empty">No hay etiquetas locales pendientes de impresión.</td></tr>';
        body.querySelectorAll('[data-local-print]').forEach((button) => button.addEventListener('click', () => { window.open('/api/v1/admin/shipping/local/labels/' + encodeURIComponent(button.dataset.localPrint) + '/print', '_blank', 'noopener'); }));
        body.querySelectorAll('[data-local-mark]').forEach((button) => button.addEventListener('click', () => markLocalLabelPrinted(button.dataset.localMark)));
        const pager = document.getElementById('local-label-pagination'); const pages = Math.max(1, Math.ceil(localLabelTotal / 25));
        pager.querySelector('span').textContent = (localLabelTotal ? (page - 1) * 25 + 1 : 0) + '–' + Math.min(page * 25, localLabelTotal) + ' de ' + localLabelTotal + ' · Página ' + page + ' de ' + pages;
        pager.querySelector('[data-page-direction="previous"]').disabled = page <= 1; pager.querySelector('[data-page-direction="next"]').disabled = page >= pages;
      } catch (error) { body.innerHTML = '<tr><td colspan="4" class="shipping-empty">' + escapeHtml(error.message || 'Error al cargar etiquetas') + '</td></tr>'; }
    }
    async function markLocalLabelPrinted(orderId) { const response = await fetch('/api/v1/admin/shipping/local/labels/' + encodeURIComponent(orderId) + '/printed', { method: 'POST', headers: adminHeaders(true) }); if (!response.ok) { alert('No se pudo registrar la impresión'); return; } await loadLocalDeliveryLabels(localLabelPage); }
    async function printLocalLabelBatch() { const pending = localLabelItems; if (!pending.length) { alert('No hay etiquetas locales pendientes en esta página.'); return; } pending.forEach((item) => window.open('/api/v1/admin/shipping/local/labels/' + encodeURIComponent(item.orderId) + '/print', '_blank', 'noopener')); if (confirm('¿Confirmas que imprimiste las ' + pending.length + ' etiquetas abiertas?')) for (const item of pending) await markLocalLabelPrinted(item.orderId); }
    async function loadShipmentLabels(page = labelPage) {
      labelPage = page; const body = document.getElementById('shipment-label-body'); if (!body) return;
      const params = new URLSearchParams({ page: String(page), pageSize: '25', unprinted: 'true' });
      try { const response = await fetch('/api/v1/admin/shipping/mipaquete/labels?' + params);
        const data = await response.json(); if (!response.ok) throw new Error(data.error || 'No se pudieron cargar las guías');
        labelItems = data.items || []; labelTotal = data.total || 0;
        body.innerHTML = labelItems.length ? labelItems.map((item) => '<tr><td>#' + escapeHtml(item.orderId) + '</td><td>' + escapeHtml(item.carrierName || 'MiPaquete') + '</td><td>' + escapeHtml(item.guideNumber || item.mipaqueteCode || '—') + '</td><td><div class="shipping-row-actions"><button class="orders-button orders-button--secondary orders-button--compact" type="button" data-print-id="' + escapeHtml(item.id) + '">Abrir guía</button><button class="orders-button orders-button--secondary orders-button--compact" type="button" data-mark-id="' + escapeHtml(item.id) + '">Marcar impresa</button></div></td></tr>').join('') : '<tr><td colspan="4" class="shipping-empty">No hay guías pendientes de impresión.</td></tr>';
        body.querySelectorAll('[data-print-id]').forEach((button) => button.addEventListener('click', () => { const item = labelItems.find((entry) => entry.id === button.dataset.printId); if (item) window.open(item.guideUrl, '_blank', 'noopener'); }));
        body.querySelectorAll('[data-mark-id]').forEach((button) => button.addEventListener('click', () => markShipmentPrinted(button.dataset.markId)));
        const pager = document.getElementById('shipment-label-pagination'); const pages = Math.max(1, Math.ceil(labelTotal / 25));
        pager.querySelector('span').textContent = (labelTotal ? (page - 1) * 25 + 1 : 0) + '–' + Math.min(page * 25, labelTotal) + ' de ' + labelTotal + ' · Página ' + page + ' de ' + pages;
        pager.querySelector('[data-page-direction="previous"]').disabled = page <= 1; pager.querySelector('[data-page-direction="next"]').disabled = page >= pages;
      } catch (error) { body.innerHTML = '<tr><td colspan="5" class="shipping-empty">' + escapeHtml(error.message || 'Error al cargar guías') + '</td></tr>'; }
    }
    async function markShipmentPrinted(id) { const response = await fetch('/api/v1/admin/shipping/mipaquete/' + encodeURIComponent(id) + '/printed', { method: 'POST', headers: adminHeaders(true) }); if (!response.ok) { alert('No se pudo registrar la impresión'); return; } await loadShipmentLabels(labelPage); }
    async function printUnprintedGuideBatch() { const unprinted = labelItems.filter((item) => !item.printedAt && item.guideUrl); if (!unprinted.length) { alert('No hay guías pendientes de impresión en esta página.'); return; } unprinted.forEach((item) => window.open(item.guideUrl, '_blank', 'noopener')); if (confirm('¿Confirmas que imprimiste las ' + unprinted.length + ' guías abiertas?')) { for (const item of unprinted) await markShipmentPrinted(item.id); }     }
    const trackingStatusLabels = {placed:'Recibido',confirmed:'Confirmado',prepared:'Preparado',shipped:'Enviado',delivered:'Entregado',cancelled:'Cancelado'};
    const trackingStatusBadgeClasses = {placed:'info',confirmed:'info',prepared:'warning',shipped:'info',delivered:'success',cancelled:'danger'};
    ${renderOrderTrackingAdminShipmentScript()}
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
    async function openOrderTrackingEditor(encodedId) {
      const orderId = decodeURIComponent(encodedId);
      const response = await fetch('/api/v1/admin/orders/tracking/' + encodeURIComponent(orderId));
      const data = await response.json();
      if (!response.ok || !data.success) { alert(data.error || 'No se pudo abrir el seguimiento'); return; }
      const item = data.tracking;
      document.getElementById('tracking-edit-order-id').value = item.orderId;
      document.getElementById('tracking-edit-customer').textContent = item.customerName + ' · ' + item.customerEmail;
      document.getElementById('tracking-edit-carrier').value = item.shippingCarrier || '';
      document.getElementById('tracking-edit-number').value = item.shippingTrackingNumber || '';
      document.getElementById('tracking-edit-url').value = item.shippingTrackingUrl || '';
      document.getElementById('tracking-edit-date').value = item.estimatedDeliveryDate || '';
      trackingEditingStatus = item.status;
      document.getElementById('tracking-edit-status').value = item.status;
      document.getElementById('tracking-edit-status-note').value = '';
      const events = item.events.reduce((history, event) => {
        if (history.length && history[history.length - 1].status === event.status) history[history.length - 1] = event;
        else history.push(event);
        return history;
      }, []);
      document.getElementById('tracking-edit-timeline').innerHTML = events.map((event) => '<li><strong>' + escapeHtml(trackingStatusLabels[event.status] || event.status) + '</strong><time>' + escapeHtml(new Date(event.createdAt).toLocaleString('es-CO')) + '</time></li>').join('') || '<li>Sin cambios de estado registrados.</li>';
      document.getElementById('tracking-order-message').textContent = '';
      document.getElementById('tracking-shipment-message').textContent = '';
      document.getElementById('tracking-shipment-status').textContent = 'Consultando…';
      document.getElementById('tracking-shipment-provider-status').textContent = '';
      const guideButton = document.querySelector('[data-tracking-action="create-guide"]');
      guideButton.textContent = 'Generar guía MiPaquete';
      updateOrderTrackingStatusActionState();
      document.getElementById('order-tracking-edit-dialog').showModal();
      await loadMiPaqueteShipment(item.orderId);
    }
    function closeOrderTrackingEditor() { document.getElementById('order-tracking-edit-dialog')?.close(); }
    function updateOrderTrackingStatusActionState() {
      const button = document.getElementById('tracking-edit-status-submit');
      const sameStatus = document.getElementById('tracking-edit-status')?.value === trackingEditingStatus;
      if (button) { button.disabled = sameStatus; button.title = sameStatus ? 'Este estado ya está aplicado' : ''; }
    }
    async function saveOrderTrackingStatus() {
      const orderId = document.getElementById('tracking-edit-order-id').value;
      const message = document.getElementById('tracking-order-message');
      if (document.getElementById('tracking-edit-status').value === trackingEditingStatus) {
        message.textContent = 'Selecciona un estado diferente para registrar el cambio.';
        return;
      }
      try {
        const response = await fetch('/api/v1/admin/orders/' + encodeURIComponent(orderId) + '/status', { method: 'PATCH', headers: adminHeaders(true), body: JSON.stringify({ status: document.getElementById('tracking-edit-status').value, note: document.getElementById('tracking-edit-status-note').value.trim() || undefined }) });
        const data = await response.json(); if (!response.ok) throw new Error(data.error || 'No se pudo actualizar el estado');
        await openOrderTrackingEditor(encodeURIComponent(orderId)); await loadAdminOrderTracking(trackingAdminPage);
      } catch (error) { message.textContent = error.message || 'Error al actualizar el estado'; }
    }
    async function createMiPaqueteGuide() {
      const orderId = document.getElementById('tracking-edit-order-id').value;
      const message = document.getElementById('tracking-shipment-message');
      const button = document.querySelector('[data-tracking-action="create-guide"]');
      button.disabled = true; message.textContent = 'Consultando o recuperando la guía…';
      try {
        let response = await fetch('/api/v1/admin/orders/' + encodeURIComponent(orderId) + '/mipaquete', { method: 'POST', headers: adminHeaders(true) });
        let data = await response.json(); if (!response.ok) throw new Error(data.error || 'No se pudo generar la guía');
        if (data.shipment?.id && data.shipment?.mipaqueteCode) {
          response = await fetch('/api/v1/admin/shipping/mipaquete/' + encodeURIComponent(data.shipment.id) + '/sync', { method: 'POST', headers: adminHeaders(true) });
          const synced = await response.json(); if (response.ok && synced.shipment) data.shipment = synced.shipment;
        }
        const shipment = data.shipment;
        renderMiPaqueteShipment(shipment);
        document.getElementById('tracking-edit-carrier').value = shipment.carrierName || 'MiPaquete';
        document.getElementById('tracking-edit-number').value = shipment.guideNumber || '';
        document.getElementById('tracking-edit-url').value = shipment.guideUrl || '';
        message.innerHTML = 'Guía ' + escapeHtml(shipment.guideNumber || shipment.mipaqueteCode || 'creada') +
          (shipment.guideUrl ? ' · <a href="' + escapeHtml(shipment.guideUrl) + '" target="_blank" rel="noopener">Abrir PDF</a>' : '') +
          (shipment.pickupCode ? ' · Recolección: ' + escapeHtml(shipment.pickupCode) : '');
        await loadAdminOrderTracking(trackingAdminPage);
      } catch (error) {
        message.textContent = error.message || 'Error al consultar la guía';
        await loadMiPaqueteShipment(orderId);
      }
      finally { button.disabled = false; }
    }
    document.getElementById('order-tracking-edit-form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget; const button = form.querySelector('[type="submit"]'); button.disabled = true;
      const orderId = document.getElementById('tracking-edit-order-id').value;
      const message = document.getElementById('tracking-shipment-message');
      try {
        const response = await fetch('/api/v1/admin/orders/tracking/' + encodeURIComponent(orderId) + '/shipping', { method: 'PATCH', headers: adminHeaders(true), body: JSON.stringify({ shippingCarrier: document.getElementById('tracking-edit-carrier').value.trim() || null, shippingTrackingNumber: document.getElementById('tracking-edit-number').value.trim() || null, shippingTrackingUrl: document.getElementById('tracking-edit-url').value.trim() || null, estimatedDeliveryDate: document.getElementById('tracking-edit-date').value || null }) });
        const data = await response.json(); if (!response.ok) throw new Error(data.error || 'No se pudo guardar');
        closeOrderTrackingEditor(); await loadAdminOrderTracking(trackingAdminPage);
      } catch (error) { message.textContent = error.message || 'Error al guardar'; }
      finally { button.disabled = false; }
    });
    document.getElementById('tracking-admin-query')?.addEventListener('input', () => { clearTimeout(trackingAdminTimer); trackingAdminTimer = setTimeout(() => loadAdminOrderTracking(1), 250); });
    document.getElementById('tracking-admin-status')?.addEventListener('change', () => loadAdminOrderTracking(1));
    document.getElementById('order-tracking-admin-pagination')?.querySelector('[data-page-direction="previous"]')?.addEventListener('click', () => loadAdminOrderTracking(Math.max(1, trackingAdminPage - 1)));
    document.getElementById('order-tracking-admin-pagination')?.querySelector('[data-page-direction="next"]')?.addEventListener('click', () => loadAdminOrderTracking(trackingAdminPage + 1));
    document.getElementById('shipment-label-pagination')?.querySelector('[data-page-direction="previous"]')?.addEventListener('click', () => loadShipmentLabels(Math.max(1, labelPage - 1)));
    document.getElementById('shipment-label-pagination')?.querySelector('[data-page-direction="next"]')?.addEventListener('click', () => loadShipmentLabels(labelPage + 1));
    document.getElementById('local-label-pagination')?.querySelector('[data-page-direction="previous"]')?.addEventListener('click', () => loadLocalDeliveryLabels(Math.max(1, localLabelPage - 1)));
    document.getElementById('local-label-pagination')?.querySelector('[data-page-direction="next"]')?.addEventListener('click', () => loadLocalDeliveryLabels(localLabelPage + 1));
    document.getElementById('tracking-edit-status')?.addEventListener('change', updateOrderTrackingStatusActionState);
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-tracking-action]');
      if (!button) return;
      const action = button.dataset.trackingAction;
      if (action === 'search') loadAdminOrderTracking(1);
      if (action === 'close') closeOrderTrackingEditor();
      if (action === 'save-status') saveOrderTrackingStatus();
      if (action === 'create-guide') createMiPaqueteGuide();
      if (action === 'print-shipment-batch') printUnprintedGuideBatch();
      if (action === 'print-local-batch') printLocalLabelBatch();
    });
    window.loadAdminOrderTracking = loadAdminOrderTracking;
    window.openOrderTrackingEditor = openOrderTrackingEditor;
    window.closeOrderTrackingEditor = closeOrderTrackingEditor;
    window.saveOrderTrackingStatus = saveOrderTrackingStatus;
    window.createMiPaqueteGuide = createMiPaqueteGuide;
    window.updateOrderTrackingStatusActionState = updateOrderTrackingStatusActionState;
  `;
}
