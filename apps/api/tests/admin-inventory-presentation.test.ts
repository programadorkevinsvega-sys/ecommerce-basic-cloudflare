import { describe, expect, it } from 'vitest';
import { Search, X } from 'lucide-static';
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

  it('applies the documented green-neutral palette and normalizes Lucide icon sizing', () => {
    const css = renderInventoryDashboardCss();
    expect(renderAdminOrdersCss()).toContain('--vs-admin-primary:#18563b');
    expect(renderAdminOrdersCss()).toContain('--vs-admin-danger-border:#efcfcc');
    expect(renderAdminOrdersCss()).toContain('--vs-admin-modal-shadow:rgba(27,41,33,.28)');
    expect(css).toContain('--border:var(--vs-admin-border)');
    expect(css).toContain('--vs-admin-primary');
    expect(css).not.toContain('--vs-admin-primary:#18563b');
    expect(css).toContain('.inventory-primary-button { border:0; background:var(--vs-admin-primary);');
    expect(css).toContain('.inventory-search svg { position:absolute; left:12px; width:18px; height:18px;');
    expect(css).toContain('.inventory-modal-close svg { width:20px; height:20px; }');
    expect(css).toContain('@media(max-width:760px)');
  });

  it('keeps the existing inventory routes and safely previews absolute stock adjustments', () => {
    const script = renderInventoryAdminScript() + renderInventoryListScript() + renderInventoryAdjustScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain("/api/v1/admin/inventory/adjust");
    expect(script).toContain('targetQuantity, reason');
    expect(script).toContain("/api/v1/admin/inventory?");
    expect(script).toContain("/api/v1/admin/audit");
    expect(script).toContain('stock.quantity + value');
    expect(script).toContain('stock.quantity - value');
    expect(script).toContain('target < Number(stock?.reservedQuantity || 0)');
    expect(script).not.toContain('BASE =');
  });
});
