export function renderInvoiceRowScript(): string {
  return `
    function renderInvoiceRow(invoice) {
      const electronicAccepted = invoice.status === 'issued' && invoice.electronicStatus === 'accepted' && invoice.electronicNumber;
      const emailDispatch = invoice.electronicErrors?.emailDispatch;
      const secondaryAction = 'invoice-action orders-button orders-button--secondary orders-button--compact';
      const primaryAction = 'invoice-action orders-button orders-button--primary orders-button--compact';
      const dangerAction = 'invoice-action orders-button orders-button--danger orders-button--compact';
      const actions = _invoiceView === 'electronic'
        ? (electronicAccepted
          ? '<a class="' + primaryAction + '" aria-label="Ver PDF electrónico de Factus" href="/api/v1/admin/invoices/' + encodeURIComponent(invoice.id) + '/electronic-document?view=1" target="_blank" rel="noopener noreferrer">Ver PDF</a>' +
            '<a class="' + secondaryAction + '" aria-label="Descargar PDF electrónico de Factus" href="/api/v1/admin/invoices/' + encodeURIComponent(invoice.id) + '/electronic-document">Descargar PDF</a>' +
            (invoice.electronicEmailSent
              ? '<small class="invoice-electronic-status">Envío solicitado a Factus</small>'
              : emailDispatch === 'sending'
                ? '<small class="invoice-electronic-status">Envío de correo en curso.</small>'
                : '<button class="' + secondaryAction + '" data-invoice-action="send-electronic-email" data-invoice-id="' + escapeHtml(String(invoice.id)) + '">Enviar por correo</button>') +
            '<button class="' + dangerAction + '" data-invoice-action="credit-note" data-invoice-id="' + escapeHtml(String(invoice.id)) + '" data-invoice-number="' + escapeHtml(String(invoice.invoiceNumber)) + '" data-total-cents="' + Number(invoice.totalCents) + '">Nota crédito</button>'
          : '<span class="invoice-electronic-status">El PDF electrónico de Factus estará disponible cuando la factura sea aceptada.</span>')
        : '<a class="' + primaryAction + '" href="/api/v1/invoices/' + encodeURIComponent(invoice.id) + '/document?view=1" target="_blank" rel="noopener noreferrer">Ver PDF</a>' +
          '<a class="' + secondaryAction + '" href="/api/v1/invoices/' + encodeURIComponent(invoice.id) + '/document">Descargar PDF</a>';
      const badgeClass = _invoiceView === 'electronic'
        ? (invoice.electronicStatus === 'accepted' ? 'success' : invoice.electronicStatus === 'rejected' ? 'danger' : invoice.electronicStatus === 'pending' ? 'warning' : 'neutral')
        : (invoice.status === 'issued' ? 'success' : 'neutral');
      const statusLabel = _invoiceView === 'electronic' ? electronicStatusLabel(invoice.electronicStatus) : invoice.status;
      const status = '<span class="orders-badge orders-badge--' + badgeClass + '">' + escapeHtml(statusLabel) + '</span>' +
        (_invoiceView === 'electronic' && invoice.electronicNumber ? '<small class="invoice-electronic-status">' + escapeHtml(invoice.electronicNumber) + '</small>' : '') +
        (_invoiceView === 'electronic' && invoice.cufe ? '<small class="invoice-electronic-status">CUFE: ' + escapeHtml(invoice.cufe) + '</small>' : '') +
        (_invoiceView === 'electronic' && invoice.electronicErrors ? '<small class="invoice-electronic-status invoice-electronic-error">' + escapeHtml(electronicErrorSummary(invoice.electronicErrors)) + '</small>' : '');
      const statusLabelCell = _invoiceView === 'electronic' ? 'Estado ante DIAN' : 'Estado de factura';
      return '<tr><td data-label="Factura"><strong class="invoice-number">' + escapeHtml(invoice.invoiceNumber) + '</strong></td>' +
        '<td data-label="Pedido"><span class="orders-id-cell"><code>#' + escapeHtml(invoice.orderId.replace('ord-', '')) + '</code></span></td>' +
        '<td data-label="Cliente"><div class="invoice-client"><strong>' + escapeHtml(invoice.customerName) + '</strong><small>' + escapeHtml(invoice.customerEmail) + '</small></div></td>' +
        '<td data-label="Total"><strong class="orders-money">$' + Math.round(Number(invoice.totalCents) / 100).toLocaleString('es-CO') + '</strong></td>' +
        '<td data-label="' + statusLabelCell + '">' + status + '</td>' +
        '<td data-label="Fecha">' + escapeHtml(new Date(invoice.createdAt).toLocaleString('es-CO')) + '</td>' +
        '<td data-label="Acciones"><div class="invoice-actions">' + actions + '</div></td></tr>';
    }

  `;
}
