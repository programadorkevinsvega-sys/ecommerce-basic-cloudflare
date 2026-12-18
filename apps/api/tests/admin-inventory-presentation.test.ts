import { describe, expect, it } from 'vitest';
import { Download, RefreshCw, Search, X } from 'lucide-static';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';
import { renderInventoryDashboardCss } from '../src/bff/views/admin/renderInventoryDashboardCss.js';
import { renderAdminOrdersCss } from '../src/bff/views/admin/renderAdminOrdersCss.js';
import { renderInventoryManagementSection } from '../src/bff/views/admin/renderInventoryManagementSection.js';
import { renderInventoryAdminScript } from '../src/bff/views/admin/renderInventoryAdminScript.js';
import { renderInventoryListScript } from '../src/bff/views/admin/renderInventoryListScript.js';
import { renderInventoryAdjustScript } from '../src/bff/views/admin/renderInventoryAdjustScript.js';

describe('admin inventory presentation', () => {
  it('renders the inventory overview, filters, stock table, movement list, and adjustment modal', () => {
    const html = renderInventoryManagementSection();
    expect(html).toContain('id="inv-kpi-total"');
    expect(html).toContain('data-inventory-level="low"');
    expect(html).toContain('id="inventory-search"');
    expect(html).toContain('id="inventory-table-body"');
    expect(html).toContain('id="inventory-movements"');
    expect(html).toContain('role="dialog"');
    expect(html).toContain('name="inventory-movement-type"');
    expect(html).toContain('id="inv-adjust-quantity"');
    expect(html).toContain('id="inv-adjust-preview"');
    expect(html).toContain(renderAdminIcon(Search));
    expect(html).toContain(renderAdminIcon(X));
    expect(html).not.toContain('<circle cx="11" cy="11" r="7"');
    expect(html).not.toContain('<path d="M6 6l12 12');
  });

  it('uses the same contextual heading and actions as Orders', () => {
    const html = renderInventoryManagementSection();
    expect(html).toContain('OPERACIÓN COMERCIAL');
    expect(html).toContain('EXISTENCIAS');
    expect(html).toContain('<h1 id="inventory-title">Inventario</h1>');
    expect(html).toContain('id="inventory-refresh"');
    expect(html).toContain('id="inventory-export"');
    expect(html).toContain(renderAdminIcon(RefreshCw));
    expect(html).toContain(renderAdminIcon(Download));
    expect(html).toContain('class="orders-button orders-button--secondary"');
    expect(html).toContain('class="orders-button orders-button--primary"');
    expect(html).toContain('id="inventory-list-title">Stock por producto</h2>');
    expect(html).toContain('No encontramos productos');
    expect(html).toContain('Limpiar filtros');
    expect(html).toContain('<th scope="col">Producto</th>');
  });

  it('applies the documented green-neutral palette and normalizes Lucide icon sizing', () => {
    const css = renderInventoryDashboardCss();
    expect(renderAdminOrdersCss()).toContain('--vs-admin-primary:#18563b');
    expect(renderAdminOrdersCss()).toContain('--vs-admin-danger-border:#efcfcc');
    expect(renderAdminOrdersCss()).toContain('--vs-admin-modal-shadow:rgba(27,41,33,.28)');
    expect(css).toContain('--border:var(--vs-admin-border)');
    expect(css).toContain('--vs-admin-primary');
    expect(css).not.toContain('--vs-admin-primary:#18563b');
    expect(css).toContain('.inventory-primary-button { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary); color:#fff; }');
    expect(css).toContain('.inventory-search svg { position:absolute; left:12px; width:16px; height:16px; pointer-events:none; }');
    expect(css).toContain('.inventory-modal-close svg { width:18px; height:18px; }');
    expect(css).toContain('.inventory-card-heading');
    expect(css).toContain('#admin-legacy-tabs .inventory-screen .inventory-filter-tab.selected { border-bottom-color:var(--vs-admin-primary);');
    expect(css).toContain('.inventory-badge--low { background:var(--vs-admin-warning-bg); color:var(--vs-admin-warning); }');
    expect(css).toContain('.inventory-stock-meter--out .inventory-stock-meter-fill { background:var(--vs-admin-danger); }');
    expect(css).toContain('.inventory-heading-actions .orders-button { min-height:40px; }');
    expect(css).toContain('.inventory-list .taxonomy-pagination[hidden] { display:none!important; }');
    expect(css).toContain('@media(max-width:760px)');
  });

  it('keeps the existing inventory routes and safely previews absolute stock adjustments', () => {
    const script = renderInventoryAdminScript() + renderInventoryListScript() + renderInventoryAdjustScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain("/api/v1/admin/inventory/adjust");
    expect(script).toContain('targetQuantity, reason');
    expect(script).toContain("/api/v1/admin/inventory?");
    expect(script).toContain("/api/v1/admin/audit");
    expect(script).toContain("document.getElementById('inventory-refresh')");
    expect(script).toContain("setAttribute('aria-busy', 'true')");
    expect(script).toContain("resultCount.textContent = 'No disponible'");
    expect(script).toContain('inventory-movement-kind--increase');
    expect(script).toContain('stock.quantity + value');
    expect(script).toContain('stock.quantity - value');
    expect(script).toContain('target < Number(stock?.reservedQuantity || 0)');
    expect(script).not.toContain('BASE =');
    const listScript = renderInventoryListScript();
    expect(listScript).toContain("inventory-badge inventory-badge--' + state[1]");
    expect(listScript).toContain('inventory-stock-meter-fill');
    expect(listScript).toContain('const noResults = items.length === 0 && Number(meta.total || 0) === 0;');
    expect(listScript).toContain('nav.hidden = Number(meta.total || 0) === 0;');
    expect(listScript).not.toContain('#fbe9e7');
    expect(listScript).not.toContain('#fcf1dc');
    expect(listScript).not.toContain('#e6f4ec');
  });
});
