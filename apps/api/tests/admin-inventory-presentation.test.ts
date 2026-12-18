import { describe, expect, it } from 'vitest';
import { Download, RefreshCw, Search, X } from 'lucide-static';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';
import { renderAdminDashboardCss } from '../src/bff/views/admin/renderAdminDashboardCss.js';
import { renderAdminModuleDesignSystemCss } from '../src/bff/views/admin/renderAdminModuleDesignSystemCss.js';
import { renderAdminOrdersCss } from '../src/bff/views/admin/renderAdminOrdersCss.js';
import { renderInventoryDashboardCss } from '../src/bff/views/admin/renderInventoryDashboardCss.js';
import { renderInventoryManagementSection } from '../src/bff/views/admin/renderInventoryManagementSection.js';
import { renderInventoryAdminScript } from '../src/bff/views/admin/renderInventoryAdminScript.js';
import { renderInventoryListScript } from '../src/bff/views/admin/renderInventoryListScript.js';
import { renderInventoryAdjustScript } from '../src/bff/views/admin/renderInventoryAdjustScript.js';

describe('admin inventory presentation', () => {
  it('reuses the exact Orders components for page heading, filters, tabs and action buttons', () => {
    const html = renderInventoryManagementSection();
    expect(html).toContain('class="orders-heading"');
    expect(html).toContain('class="orders-heading-copy"');
    expect(html).toContain('class="orders-eyebrow"');
    expect(html).toContain('<h1 id="inventory-title">Inventario</h1>');
    expect(html).toContain('class="orders-heading-actions"');
    expect(html).toContain('class="orders-button orders-button--secondary"');
    expect(html).toContain('class="orders-button orders-button--primary"');
    expect(html).toContain('class="orders-card-heading"');
    expect(html).toContain('class="orders-section-kicker"');
    expect(html).toContain('class="orders-status-tabs"');
    expect(html).toContain('class="orders-status-tab selected"');
    expect(html).toContain('class="orders-filters"');
    expect(html).toContain('class="orders-search"');
    expect(html).toContain('class="admin-pagination"');
    expect(html).not.toContain('class="inventory-heading"');
    expect(html).not.toContain('class="inventory-filter-tab');
    expect(html).not.toContain('class="inventory-search"');
  });

  it('renders only official Lucide Static 1.93.0 icons through the shared helper', () => {
    const html = renderInventoryManagementSection();
    for (const icon of [Download, RefreshCw, Search, X]) {
      expect(html).toContain(renderAdminIcon(icon));
    }
    expect(html.match(/<svg aria-hidden="true" focusable="false"/g)).toHaveLength(4);
    expect(html).not.toMatch(/<svg(?! aria-hidden="true" focusable="false")/);
    expect(html).not.toContain('>🔍<');
    expect(html).not.toContain('>↻<');
  });

  it('uses the same typography, icon scale and button dimensions as Orders', () => {
    const ordersCss = renderAdminOrdersCss();
    const inventoryCss = renderInventoryDashboardCss();
    const sharedCss = renderAdminModuleDesignSystemCss();
    expect(ordersCss).toContain('--vs-admin-font-sans:system-ui,-apple-system,BlinkMacSystemFont');
    expect(ordersCss).toContain('--vs-admin-font-mono:ui-monospace,SFMono-Regular');
    expect(ordersCss).toContain('.orders-heading h1 { margin:0; font-size:30px;');
    expect(ordersCss).toContain('.orders-button { display:inline-flex; min-height:40px;');
    expect(ordersCss).toContain('.orders-button svg { width:16px; height:16px; flex:none; }');
    expect(ordersCss).toContain('.orders-button:disabled { opacity:.55; cursor:not-allowed; }');
    expect(ordersCss).toContain('.orders-search svg { position:absolute; left:12px; width:16px; height:16px;');
    expect(inventoryCss).toContain('.inventory-modal-close svg { width:18px; height:18px; }');
    expect(inventoryCss).toContain('.inventory-table .inventory-row-action { min-height:34px;');
    expect(inventoryCss).not.toContain('.inventory-heading');
    expect(inventoryCss).not.toContain('.inventory-primary-button');
    expect(inventoryCss).not.toContain('.inventory-secondary-button');
    expect(inventoryCss).not.toContain('.inventory-search svg');
    expect(sharedCss).toContain('font-size:30px!important');
    expect(sharedCss).toContain('font-size:27px!important');
    expect(sharedCss).toContain('font-size:25px!important');
    expect(renderAdminDashboardCss()).toContain('font-family:var(--vs-admin-font-sans); font-size:13px; line-height:1.5;');
    expect(renderAdminDashboardCss()).not.toContain('Hanken Grotesk');
    expect(renderAdminDashboardCss()).not.toContain('IBM Plex Mono');
    expect(ordersCss).not.toContain('IBM Plex Mono');
    expect(inventoryCss).not.toContain('IBM Plex Mono');
  });

  it('keeps stock states semantic and preserves empty, loading and pagination states', () => {
    const css = renderInventoryDashboardCss();
    const listScript = renderInventoryListScript();
    expect(css).toContain('.inventory-badge--low { background:var(--vs-admin-warning-bg); color:var(--vs-admin-warning); }');
    expect(css).toContain('.inventory-stock-meter--out .inventory-stock-meter-fill { background:var(--vs-admin-danger); }');
    expect(css).toContain('.inventory-tab-count');
    expect(css).toContain('.inventory-list .admin-pagination[hidden] { display:none!important; }');
    expect(listScript).toContain("inventory-badge inventory-badge--' + state[1]");
    expect(listScript).toContain('inventory-stock-meter-fill');
    expect(listScript).toContain('const noResults = items.length === 0 && Number(meta.total || 0) === 0;');
    expect(listScript).toContain('nav.hidden = Number(meta.total || 0) === 0;');
    expect(listScript).not.toContain('#fbe9e7');
    expect(listScript).not.toContain('#fcf1dc');
    expect(listScript).not.toContain('#e6f4ec');
  });

  it('preserves inventory routes, absolute stock adjustments and audit requirements', () => {
    const script = renderInventoryAdminScript() + renderInventoryListScript() + renderInventoryAdjustScript();
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain('/api/v1/admin/inventory/adjust');
    expect(script).toContain('targetQuantity, reason');
    expect(script).toContain('/api/v1/admin/inventory?');
    expect(script).toContain('/api/v1/admin/audit');
    expect(script).toContain("document.getElementById('inventory-refresh')");
    expect(script).toContain("setAttribute('aria-busy', 'true')");
    expect(script).toContain("resultCount.textContent = 'No disponible'");
    expect(script).toContain('inventory-movement-kind--increase');
    expect(script).toContain('stock.quantity + value');
    expect(script).toContain('stock.quantity - value');
    expect(script).toContain('target < Number(stock?.reservedQuantity || 0)');
    expect(script).toContain('class="orders-button orders-button--secondary inventory-row-action"');
    expect(script).not.toContain('BASE =');
  });
});
