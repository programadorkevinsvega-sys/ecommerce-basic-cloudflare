import { describe, expect, it } from 'vitest';
import { renderOrdersManagementSection } from '../src/bff/views/admin/renderOrdersManagementSection.js';
import { renderOrdersAdminListScript } from '../src/bff/views/admin/renderOrdersAdminListScript.js';
import { renderOrdersAdminScript } from '../src/bff/views/admin/renderOrdersAdminScript.js';
import { renderAdminSummaryScript } from '../src/bff/views/admin/renderAdminSummaryScript.js';
import { renderAdminOrdersCss } from '../src/bff/views/admin/renderAdminOrdersCss.js';
import { renderAdminActionTokensCss } from '../src/bff/views/admin/renderAdminActionTokensCss.js';
import { Download, Inbox, RefreshCw, Search } from 'lucide-static';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';

describe('admin orders presentation', () => {
  it('renders the order filters, actions and original detail modal fields', () => {
    const html = renderOrdersManagementSection();
    expect(html).toContain('id="orders-search"');
    expect(html).toContain('data-orders-status="placed"');
    expect(html).toContain('id="orders-method-filter"');
    expect(html).toContain('id="orders-payment-filter"');
    expect(html).toContain('id="orders-export"');
    expect(html).toContain('id="orders-table-body"');
    expect(html).toContain('id="modal-tax"');
    expect(html).toContain('id="modal-transaction-fee"');
    expect(html).toContain('id="modal-payment-fee"');
  });

  it('uses the authorized order list for filters and exports without sample data', () => {
    const script = renderOrdersAdminListScript();
    expect(() => new Function(renderOrdersAdminScript() + script)).not.toThrow();
    expect(script).toContain('filteredAdminOrders');
    expect(script).toContain('pedidos.csv');
    expect(script).toContain("data-orders-status");
    expect(script).not.toContain('BASE =');
    expect(renderOrdersAdminScript()).toContain('/api/v1/admin/orders/');
    expect(renderAdminSummaryScript()).toContain('/api/v1/admin/orders/summary');
  });

  it('renders the enterprise orders layout and responsive design tokens', () => {
    const html = renderOrdersManagementSection();
    const css = renderAdminOrdersCss();
    expect(html).toContain('OPERACIÓN COMERCIAL');
    expect(html).toContain('id="orders-refresh"');
    expect(html).toContain('id="orders-result-count"');
    expect(html).toContain('id="orders-reset-empty"');
    expect(html).toContain('Exportar página');
    expect(css).toContain('--vs-admin-primary:#18563b');
    expect(css).toContain('.admin-main.orders-page-active .admin-topbar { display:none!important; }');
    expect(css).not.toContain('.admin-main.orders-page-active #admin-refresh');
    expect(html).toContain('id="orders-refresh"');
    expect(css).toContain('.orders-badge--success');
    expect(css).toContain('@media(max-width:760px)');
    expect(css).toContain('prefers-reduced-motion:reduce');
  });

  it('shows the empty state only when the server reports no matching orders', () => {
    const script = renderOrdersAdminListScript();
    expect(script).toContain('const noResults = visible.length === 0 && total === 0;');
    expect(script).toContain('empty.hidden = !noResults;');
    expect(script).toContain('region.hidden = noResults;');
    expect(script).not.toContain('empty.hidden = visible.length !== 0');
  });

  it('uses only the pinned Lucide Static icon assets for orders UI controls', () => {
    const html = renderOrdersManagementSection();
    for (const icon of [RefreshCw, Download, Search, Inbox]) {
      expect(html).toContain(renderAdminIcon(icon));
    }
    expect(html).toContain('<svg aria-hidden="true" focusable="false"');
    expect(html).not.toContain('function icon(name:');
  });

  it('keeps order detail and status actions side by side despite the legacy admin CSS cascade', () => {
    const css = renderAdminOrdersCss();
    const legacyCss = renderAdminActionTokensCss();
    expect(legacyCss).toContain('#admin-legacy-tabs .orders-action-cell { display:flex;');
    // The module selector must include the same ancestor ID and an extra class,
    // otherwise the legacy flex-wrap rule wins and stacks the controls.
    expect(css).toContain('#admin-legacy-tabs .orders-screen .orders-action-cell { display:grid;');
    expect(css).toContain('grid-template-columns:88px minmax(136px,1fr)');
    expect(css).toContain('#admin-legacy-tabs .orders-screen .orders-action-cell .orders-status-select { display:block; box-sizing:border-box; width:100%; min-width:0;');
    expect(css).toContain('color-scheme:light');
  });

});