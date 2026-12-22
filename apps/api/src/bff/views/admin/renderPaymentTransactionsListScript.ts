export function renderPaymentTransactionsListScript(): string {
  return `
    function renderAdminPaymentTransactions(meta) {
      const body = document.getElementById('payments-table-body');
      const region = document.getElementById('payments-transactions-table-region');
      const empty = document.getElementById('payments-transactions-empty');
      const error = document.getElementById('payments-transactions-error');
      const count = document.getElementById('payments-transactions-result-count');
      const hasRows = _adminPaymentTransactions.length > 0;
      if (body) body.innerHTML = _adminPaymentTransactions.map(transaction => {
        const order = _adminPaymentOrders.get(transaction.orderId) || {};
        const invoice = _adminPaymentInvoices.get(transaction.orderId) || {};
        const amount = Math.round(Number(transaction.amountInCents || 0) / 100);
        const badgeClass = paymentStatusClass(transaction.status);
        return '<tr>' +
          '<td data-label="Referencia transacción"><span class="orders-id-cell"><code>' + escapeHtml(transaction.reference || '—') + '</code></span></td>' +
          '<td data-label="Factura"><strong>' + escapeHtml(invoice.invoiceNumber || '—') + '</strong></td>' +
          '<td data-label="Pedido"><span class="orders-id-cell"><code>' + escapeHtml(transaction.orderId || '—') + '</code></span></td>' +
          '<td data-label="Cliente"><div><strong>' + escapeHtml(order.customerName || invoice.customerName || '—') + '</strong><small>' + escapeHtml(order.customerEmail || invoice.customerEmail || '') + '</small></div></td>' +
          '<td data-label="Método">' + escapeHtml(transaction.paymentMethod || '—') + '</td>' +
          '<td data-label="Monto" class="orders-align-right"><span class="orders-money">$' + amount.toLocaleString('es-CO') + '</span></td>' +
          '<td data-label="Estado"><span class="orders-badge orders-badge--' + badgeClass + '">' + escapeHtml(paymentStatusLabel(transaction.status)) + '</span></td>' +
          '<td data-label="Fecha">' + escapeHtml(new Date(transaction.createdAt).toLocaleString('es-CO')) + '</td>' +
        '</tr>';
      }).join('');
      if (count) count.textContent = Number(meta.total || 0).toLocaleString('es-CO') + ' transacciones';
      if (region) region.hidden = !hasRows;
      if (empty) empty.hidden = hasRows;
      if (error) error.hidden = true;
      renderPaymentPagination('transactions', meta);
    }
  `;
}
