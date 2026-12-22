import { describe, expect, it } from 'vitest';
import { AlertCircle, Inbox, Plus, Search, X } from 'lucide-static';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';
import { renderPaymentsManagementSection } from '../src/bff/views/admin/renderPaymentsManagementSection.js';
import { renderPaymentsDashboardCss } from '../src/bff/views/admin/renderPaymentsDashboardCss.js';
import { renderPaymentsAdminScript } from '../src/bff/views/admin/renderPaymentsAdminScript.js';

describe('admin COD collections presentation', () => {
  it('uses the shared Orders layout and table for the collection history', () => {
    const html = renderPaymentsManagementSection();
    const start = html.indexOf('id="cod-collection-section"');
    const end = html.indexOf('data-payment-panel="conciliation"');
    const panel = html.slice(start, end);

    expect(html).toContain('class="orders-screen payments-screen"');
    expect(html).toContain('class="orders-heading"');
    expect(panel).toContain('class="orders-card"');
    expect(panel).toContain('class="orders-card-heading"');
    expect(panel).toContain('class="orders-table"');
    expect(panel).toContain('scope="col"');
    expect(panel).toContain('id="cod-collections-result-count"');
    expect(panel).toContain('id="cod-collections-empty"');
    expect(panel).toContain('id="cod-collections-error"');
    expect(panel).toContain('id="cod-collections-table-region"');
    expect(panel).not.toContain('payments-table');
    expect(panel).not.toContain('btn-primary');
    expect(panel).not.toContain('payments-row-action');
  });

  it('renders only Lucide Static icons in the collection and modal controls', () => {
    const html = renderPaymentsManagementSection();
    for (const icon of [AlertCircle, Inbox, Plus, Search, X]) {
      expect(html).toContain(renderAdminIcon(icon));
    }
    expect(html).toContain('<svg aria-hidden="true" focusable="false"');
  });

  it('keeps the collection APIs and actions while rendering responsive rows and explicit states', () => {
    const script = renderPaymentsAdminScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain('/api/v1/admin/payments?');
    expect(script).toContain('/api/v1/admin/payments/cod/local-deliveries');
    expect(script).toContain('/api/v1/admin/payments/cod/collect');
    expect(script).toContain('data-label=\'Pedido\'');
    expect(script).toContain('data-payment-action=\'view-collection\'');
    expect(script).toContain('collectionsRegion.hidden = !hasCollections');
    expect(script).toContain('collectionsEmpty.hidden = hasCollections');
    expect(script).toContain('collectionsError.hidden = false');
    expect(script).toContain('orders-page-button');
  });

  it('styles the collection dialog with the shared palette, controls and aligned actions', () => {
    const css = renderPaymentsDashboardCss();
    expect(css).toContain('cod-collection-dialog');
    expect(css).toContain('var(--vs-admin-border-strong)');
    expect(css).toContain('var(--vs-admin-focus)');
    expect(css).toContain('.cod-order-pager');
    expect(css).toContain('.payments-modal-form footer .orders-button');
    expect(css).toContain('@media(max-width:560px)');
  });

  it('uses the shared Orders card, table and states for Wompi settlements', () => {
    const html = renderPaymentsManagementSection();
    const start = html.indexOf('data-payment-panel="conciliation"');
    const end = html.indexOf('data-payment-panel="transactions"', start);
    const panel = html.slice(start, end);
    expect(panel).toContain('class="orders-card"');
    expect(panel).toContain('class="orders-card-heading"');
    expect(panel).toContain('class="orders-table"');
    expect(panel).toContain('scope="col"');
    expect(panel).toContain('id="settlement-result-count"');
    expect(panel).toContain('id="settlement-empty"');
    expect(panel).toContain('id="settlement-error"');
    expect(panel).toContain('id="settlement-table-region"');
    expect(panel).not.toContain('payments-table');
    expect(panel).not.toContain('btn-primary');
    expect(panel).not.toContain('payments-row-action');
  });

  it('keeps Wompi settlement operations and row actions while rendering the responsive list', () => {
    const script = renderPaymentsAdminScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain('function renderPaymentSettlementsList(meta)');
    expect(script).toContain("data-label='Pedido'");
    expect(script).toContain("data-payment-action='view-settlement'");
    expect(script).toContain("data-payment-action='correct-settlement'");
    expect(script).toContain('/settlement');
    expect(script).toContain('/settlement/corrections');
    expect(script).toContain('settlementsRegion.hidden = true');
    expect(script).toContain('settlementsError.hidden = false');
  });

  it('styles the create and correction dialogs with shared controls and aligned actions', () => {
    const html = renderPaymentsManagementSection();
    const css = renderPaymentsDashboardCss();
    expect(html).toContain('class="payments-modal-dialog settlement-dialog"');
    expect(html).toContain('class="payments-modal-dialog settlement-correction-dialog"');
    expect(html).toContain('class="orders-button orders-button--primary">Guardar conciliación</button>');
    expect(html).toContain('class="orders-button orders-button--primary">Guardar corrección</button>');
    expect(css).toContain('.settlements-row-actions');
    expect(css).toContain('grid-template-columns:repeat(2,minmax(0,1fr))');
    expect(css).toContain('settlement-correction-dialog');
    expect(css).toContain('var(--vs-admin-focus)');
  });
  it('uses the shared Orders card, search, responsive table and states for recent transactions', () => {
    const html = renderPaymentsManagementSection();
    const start = html.indexOf('data-payment-panel="transactions"');
    const end = html.indexOf('id="cod-collection-modal"', start);
    const panel = html.slice(start, end);
    expect(panel).toContain('class="orders-card"');
    expect(panel).toContain('class="orders-card-heading"');
    expect(panel).toContain('class="orders-filters"');
    expect(panel).toContain('class="orders-search"');
    expect(panel).toContain('class="orders-table"');
    expect(panel).toContain('scope="col"');
    expect(panel).toContain('id="payments-transactions-result-count"');
    expect(panel).toContain('id="payments-transactions-empty"');
    expect(panel).toContain('id="payments-transactions-error"');
    expect(panel).toContain('id="payments-transactions-table-region"');
    expect(panel).not.toContain('payments-page-card');
    expect(panel).not.toContain('payments-table-scroll');
    expect(panel).not.toContain('class="payments-transactions-table"');
  });

  it('preserves transaction search and pagination while using accessible status badges and server states', () => {
    const script = renderPaymentsAdminScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain('function renderAdminPaymentTransactions(meta)');
    expect(script).toContain('data-label="Referencia transacción"');
    expect(script).toContain('data-label="Factura"');
    expect(script).toContain('data-label="Pedido"');
    expect(script).toContain('data-label="Cliente"');
    expect(script).toContain('orders-badge orders-badge--');
    expect(script).toContain("renderPaymentPagination('transactions', meta)");
    expect(script).toContain("params.set('q', query)");
    expect(script).toContain("setTimeout(() => loadAdminPayments({ transactions: 1 }), 250)");
    expect(script).toContain('transactionsRegion.hidden = true');
    expect(script).toContain('transactionsEmpty.hidden = true');
    expect(script).toContain('transactionsError.hidden = false');
    expect(script).not.toContain('payments-status-badge');
  });
});
