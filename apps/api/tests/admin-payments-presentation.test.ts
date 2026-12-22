import { describe, expect, it } from 'vitest';
import { AlertCircle, Inbox, Plus, X } from 'lucide-static';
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
    for (const icon of [AlertCircle, Inbox, Plus, X]) {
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
});
