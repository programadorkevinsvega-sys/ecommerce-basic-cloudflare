export function renderPaymentSettlementsListScript(): string {
  return `
    function renderPaymentSettlementsList(meta) {
      const body = document.getElementById('settlement-table-body');
      const region = document.getElementById('settlement-table-region');
      const empty = document.getElementById('settlement-empty');
      const error = document.getElementById('settlement-error');
      const count = document.getElementById('settlement-result-count');
      const hasRows = _adminPaymentSettlements.length > 0;
      if (body) body.innerHTML = _adminPaymentSettlements.map(row => \`<tr><td data-label='Pedido'><span class='orders-id-cell'><code>\${escapeHtml(row.orderId)}</code>\${row.corrected ? '<span class="orders-badge orders-badge--info">Corregida</span>' : ''}</span></td><td data-label='Estimación'><span class='orders-money'>$\${(Number(row.estimatedFeeCents)/100).toLocaleString('es-CO')}</span></td><td data-label='Liquidación real'><span class='orders-money'>$\${(Number(row.actualFeeCents)/100).toLocaleString('es-CO')}</span></td><td data-label='Diferencia'><span class='orders-money'>$\${(Number(row.varianceCents)/100).toLocaleString('es-CO')}</span></td><td data-label='Reporte'>\${escapeHtml(row.reportReference || '—')}</td><td data-label='Acciones'><div class='settlements-row-actions'><button class='orders-button orders-button--secondary orders-button--compact' type='button' data-payment-action='view-settlement' data-settlement-order='\${escapeHtml(row.orderId)}'>Ver detalle</button><button class='orders-button orders-button--secondary orders-button--compact' type='button' data-payment-action='correct-settlement' data-settlement-order='\${escapeHtml(row.orderId)}'>Corregir</button></div></td></tr>\`).join('');
      if (count) count.textContent = Number(meta.total || 0).toLocaleString('es-CO') + ' conciliaciones';
      if (region) region.hidden = !hasRows;
      if (empty) empty.hidden = hasRows;
      if (error) error.hidden = true;
      renderPaymentPagination('settlements', meta);
    }

    function showAdminPaymentsLoadError(transactionsBody) {
      const collectionsRegion = document.getElementById('cod-collections-table-region');
      const collectionsEmpty = document.getElementById('cod-collections-empty');
      const collectionsError = document.getElementById('cod-collections-error');
      const collectionsCount = document.getElementById('cod-collections-result-count');
      const settlementsRegion = document.getElementById('settlement-table-region');
      const settlementsEmpty = document.getElementById('settlement-empty');
      const settlementsError = document.getElementById('settlement-error');
      const settlementsCount = document.getElementById('settlement-result-count');
      if (collectionsRegion) collectionsRegion.hidden = true;
      if (collectionsEmpty) collectionsEmpty.hidden = true;
      if (collectionsError) collectionsError.hidden = false;
      if (collectionsCount) collectionsCount.textContent = 'No disponible';
      if (settlementsRegion) settlementsRegion.hidden = true;
      if (settlementsEmpty) settlementsEmpty.hidden = true;
      if (settlementsError) settlementsError.hidden = false;
      if (settlementsCount) settlementsCount.textContent = 'No disponible';
      if (transactionsBody) transactionsBody.innerHTML = '<tr><td colspan="8" class="orders-loading">No se pudieron cargar los pagos.</td></tr>';
    }
  `;
}
