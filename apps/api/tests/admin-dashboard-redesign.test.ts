import { describe, expect, it } from 'vitest';
import { renderAdminDashboardPage } from '../src/bff/views/admin/renderAdminDashboardPage.js';
import { renderAdminSummarySection } from '../src/bff/views/admin/renderAdminSummarySection.js';
import { renderAdminSidebar } from '../src/bff/views/admin/renderAdminSidebar.js';
import { renderAdminDashboardCss } from '../src/bff/views/admin/renderAdminDashboardCss.js';
import { renderAdminActionTokensCss } from '../src/bff/views/admin/renderAdminActionTokensCss.js';
import { renderAdminSummaryCss } from '../src/bff/views/admin/renderAdminSummaryCss.js';
import { renderAdminModuleDesignSystemCss } from '../src/bff/views/admin/renderAdminModuleDesignSystemCss.js';
import { renderAdminDashboardScript } from '../src/bff/views/admin/renderAdminDashboardScript.js';
import { Bell, Download, RefreshCw, X } from 'lucide-static';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';
import { renderCollectionFormScript } from '../src/bff/views/admin/renderCollectionFormScript.js';
import type { AdminDashboardProps } from '../src/bff/views/admin/AdminDashboardProps.js';

const props: AdminDashboardProps = {
  products: [], categories: [], brands: [], attributes: [], suppliers: [], variants: [], collections: [], banners: [], announcements: [],
  cmsPages: [], promotionRules: [], coupons: [], shippingZones: [], divipolaLocations: [],
  settings: {
    id: 'settings', storeName: 'Vega Store', footerCopyrightText: 'Todos los derechos reservados.', currency: 'COP', taxRatePercent: 19,
    supportEmail: 'soporte@example.com', requireCodVerification: false, updatedAt: '2026-01-01',
  },
  adminEmail: 'admin@example.com',
  reviewCanRead: true, reviewCanCreate: true, reviewCanEdit: true, reviewCanDelete: true,
};

describe('admin dashboard presentation', () => {
  it('adds the summary design while retaining all existing management sections and controls', () => {
    const html = renderAdminDashboardPage(props);
    expect(html).toContain('id="tab-summary"');
    expect(html).toContain('class="admin-sidebar"');
    expect(html).toContain('id="admin-legacy-tabs"');
    expect(html).toContain('hidden>');
    expect(html).toContain('id="tab-orders"');
    expect(html).toContain('id="orders-title">Pedidos</h1>');
    expect(html).toContain('id="orders-table-body"');
    expect(html).toContain('id="inventory-table-body"');
    expect(html).toContain('id="inv-adjust-modal"');
    expect(html).toContain('inventory-page-active');
    expect(html).toContain('id="newProductForm"');
    expect(html).toContain('id="settingsForm"');
    expect(html).toContain('data-taxonomy-page="collections"');
    expect(html).toContain("collections:'collections'");
    expect(html).toContain('collectionSelectedProducts');
    expect(html).toContain('collectionProductSearch');
    expect(html).toContain('collectionImageFile');
    expect(html.indexOf("showCatalogPage('collections', this)")).toBeLessThan(html.indexOf("showCatalogPage('categories', this)"));
    expect(html).toContain('function switchTab(tabId, navButton)');
    expect(html).toContain("fetch('/api/v1/admin/orders?");
    expect(html).toContain('VEGA STORE');
    expect(html).toContain(renderAdminIcon(X));
    expect(html).not.toContain('>×</button>');
    expect(html).toContain(renderAdminIcon(RefreshCw));
    expect(renderAdminDashboardCss()).toContain('.admin-topbar #admin-refresh svg { width:16px; height:16px; }');
    expect(html).toContain('aria-label="Actualizar esta página"');
    expect(html).not.toContain('$286.790');
  });

  it('renders a collapsed, keyboard-operable mobile navigation without changing destinations', () => {
    const sidebar = renderAdminSidebar('admin@example.com');
    const css = renderAdminDashboardCss();
    const script = renderAdminDashboardScript();
    expect(sidebar).toContain('id="admin-mobile-nav-toggle"');
    expect(sidebar).toContain('aria-expanded="false"');
    expect(sidebar).toContain('aria-controls="admin-navigation"');
    expect(sidebar).toContain('<nav id="admin-navigation" class="admin-nav"');
    expect(css).toContain('.admin-nav { display:none; overflow:visible; }');
    expect(css).toContain('.admin-sidebar.mobile-nav-open .admin-nav { display:block;');
    expect(script).toContain("window.matchMedia?.('(max-width: 760px)').matches");
    expect(script).toContain("event.key === 'Escape'");
    expect(script).toContain('setMobileNavigationOpen(false, true);');
    expect(() => new Function(script)).not.toThrow();
  });

  it('uses the official Lucide bell for real operational notifications and exposes its actual destination', () => {
    const summary = renderAdminSummarySection(props);
    expect(summary).toContain(renderAdminIcon(Bell));
    expect(summary).toContain('aria-label="Abrir Pedidos"');
    expect(summary).toContain('id="notification-bell-badge"');
    expect(summary).not.toContain('<path d="M18 8a6 0 0 0-12 0c0 7-3 7-3 9');
  });

  it('applies the shared page header, palette and controls to Resumen', () => {
    const html = renderAdminDashboardPage(props);
    const summary = renderAdminSummarySection(props);
    const css = renderAdminSummaryCss();
    const shellCss = renderAdminDashboardCss();

    expect(html).toContain('class="admin-main summary-page-active"');
    expect(summary).toContain('Operación comercial');
    expect(summary).toContain('<h1 id="summary-title">Resumen</h1>');
    expect(summary).toContain('Buscar pedido');
    expect(summary).toContain('Periodo');
    expect(summary).toContain(renderAdminIcon(Download));
    expect(summary).not.toContain('Datos operativos');
    expect(summary).not.toContain('›');
    expect(css).toContain('.admin-main.summary-page-active .admin-topbar');
    expect(css).toContain('background:var(--vs-admin-primary)');
    expect(css).toContain('var(--vs-admin-primary-soft)');
    expect(css).not.toContain('#111827');
    expect(shellCss).toContain('background:var(--vs-admin-primary)');
    expect(html).toContain('.summary-export-button');
  });

  it('applies one shared visual contract to every administrative module', () => {
    const html = renderAdminDashboardPage(props);
    const css = renderAdminModuleDesignSystemCss();
    const actionCss = renderAdminActionTokensCss();
    const script = renderAdminDashboardScript();

    expect(html).toContain(css);
    expect(script).toContain("classList.toggle('contextual-admin-page', tabId !== 'summary')");
    expect(css).toContain('#admin-legacy-tabs:not(.orders-mode)');
    expect(css).toContain('var(--vs-admin-primary)');
    expect(css).toContain('var(--vs-admin-border)');
    expect(css).toContain('.inventory-heading');
    expect(css).toContain('.payments-heading');
    expect(css).toContain('.shipping-heading');
    expect(css).toContain('.invoices-heading');
    expect(css).toContain('.products-heading');
    expect(css).toContain('.taxonomy-heading');
    expect(css).toContain('.cms-heading');
    expect(css).toContain('.blog-admin-heading');
    expect(css).toContain('.reviews-admin-heading');
    expect(css).toContain('.menu-admin-heading');
    expect(css).toContain('.audit-heading');
    expect(css).toContain('.settings-heading');
    expect(css).toContain('.marketing-page-heading');
    expect(css).toContain('.btn-action-view');
    expect(html).toContain(actionCss);
    expect(actionCss).toContain('#admin-legacy-tabs table .btn-action-delete');
    expect(actionCss).toContain('var(--vs-admin-danger)');
    expect(css).not.toContain('#111827');
    expect(css).not.toContain('#344a9a');
    expect(() => new Function(script)).not.toThrow();
  });

  it('escapes administrator labels in both the shell and navigation profile', () => {
    const html = renderAdminDashboardPage({ ...props, adminEmail: '<script>alert(1)</script>' });
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('renders valid collection picker and image-upload browser code', () => {
    expect(() => new Function(renderCollectionFormScript())).not.toThrow();
  });

  it('renders syntactically valid inline scripts across the admin dashboard', () => {
    const html = renderAdminDashboardPage(props);
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
      .filter((match) => {
        const attributes = match[1];
        return attributes !== undefined && !/\bsrc\s*=|\btype\s*=\s*["']application\/json["']/i.test(attributes);
      });
    scripts.forEach((match, index) => {
      const source = match[2];
      if (source === undefined) throw new Error(`Inline admin script ${index + 1} has no source.`);
      try {
        new Function(source);
      } catch (error) {
        throw new Error(`Inline admin script ${index + 1} is invalid (${source.length} chars): ${String(error)}; starts ${JSON.stringify(source.slice(0, 160))}`);
      }
    });
  });
});
