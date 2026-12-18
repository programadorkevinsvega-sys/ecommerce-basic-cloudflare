import type { AdminDashboardProps } from './AdminDashboardProps.js';
import { RefreshCw } from 'lucide-static';
import { renderAdminIcon } from './renderAdminIcon.js';
import { renderAdminDashboardCss } from './renderAdminDashboardCss.js';
import { renderInventoryDashboardCss } from './renderInventoryDashboardCss.js';
import { renderPaymentsDashboardCss } from './renderPaymentsDashboardCss.js';
import { renderShippingInvoicesDashboardCss } from './renderShippingInvoicesDashboardCss.js';
import { renderProductsDashboardCss } from './renderProductsDashboardCss.js';
import { renderTaxonomyDashboardCss } from './renderTaxonomyDashboardCss.js';
import { renderCmsDashboardCss } from './renderCmsDashboardCss.js';
import { renderAdminDashboardScript } from './renderAdminDashboardScript.js';
import { renderAdminSidebar } from './renderAdminSidebar.js';
import { renderAdminSummarySection } from './renderAdminSummarySection.js';
import { renderAdminSummaryScript } from './renderAdminSummaryScript.js';
import { renderAdminLegacyTabs } from './renderAdminLegacyTabs.js';
import { renderCopInputScript } from './renderCopInputScript.js';
import { renderStorefrontActionsScript } from './renderStorefrontActionsScript.js';
import { renderProductFormsScript } from './renderProductFormsScript.js';
import { renderProductListScript } from './renderProductListScript.js';
import { renderProductPricingScript } from './renderProductPricingScript.js';
import { renderStorefrontFormsScript } from './renderStorefrontFormsScript.js';
import { renderCmsFormsScript } from './renderCmsFormsScript.js';
import { renderPromotionsFormsScript } from './renderPromotionsFormsScript.js';
import { renderPromotionsHandlersScript } from './renderPromotionsHandlersScript.js';
import { renderShippingFormsScript } from './renderShippingFormsScript.js';
import { renderFreeShippingRulesScript } from './renderFreeShippingRulesScript.js';
import { renderMiPaqueteConfigScript } from './renderMiPaqueteConfigScript.js';
import { renderCmsEditorToolbarScript } from './renderCmsEditorToolbarScript.js';
import { renderShippingHandlersScript } from './renderShippingHandlersScript.js';
import { renderTaxonomyFormsScript } from './renderTaxonomyFormsScript.js';
import { renderTaxonomyActionsScript } from './renderTaxonomyActionsScript.js';
import { renderCollectionFormScript } from './renderCollectionFormScript.js';
import { renderBrandImageScript } from './renderBrandImageScript.js';
import { renderPhase8AdminScript } from './renderPhase8AdminScript.js';
import { renderProductPriceMigrationScript } from './renderProductPriceMigrationScript.js';
import { renderMarketingNavigationScript } from './renderMarketingNavigationScript.js';
import { renderAdminActionTokensCss } from './renderAdminActionTokensCss.js';
import { renderMarketingDashboardCss } from './renderMarketingDashboardCss.js';
import { renderSystemDashboardCss } from './renderSystemDashboardCss.js';
import { renderAdminPaginationCss } from './renderAdminPaginationCss.js';
import { renderAdminPaginationScript } from './renderAdminPaginationScript.js';
import { renderBlogDashboardCss } from './renderBlogDashboardCss.js';
import { renderBlogAdminScript } from './renderBlogAdminScript.js';
import { renderAdminReviewsCss } from './renderAdminReviewsCss.js';
import { renderAdminReviewsScript } from './renderAdminReviewsScript.js';
import { renderMenuAdminCss } from './renderMenuAdminCss.js';
import { renderMenuAdminScript } from './renderMenuAdminScript.js';
import { renderOrderTrackingAdminScript } from './renderOrderTrackingAdminScript.js';
import { renderOrderTrackingAdminCss } from './renderOrderTrackingAdminCss.js';
import { renderAdminNavigationStateScript } from './renderAdminNavigationStateScript.js';
import { renderProductEditorialFieldsScript } from './renderProductEditorialFieldsScript.js';
import { renderFactusSettingsScript } from './renderFactusSettingsScript.js';
import { renderProductLandingEditorCss } from './renderProductLandingEditorCss.js';
import { renderAdminOrdersCss } from './renderAdminOrdersCss.js';
import { renderAdminSummaryCss } from './renderAdminSummaryCss.js';
import { renderAdminModuleDesignSystemCss } from './renderAdminModuleDesignSystemCss.js';
import { renderProductLandingEditorScript } from './renderProductLandingEditorScript.js';

export function renderAdminDashboardPage(props: AdminDashboardProps): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Panel de Administración | Vega Store</title>
  <style>${renderAdminDashboardCss()}${renderInventoryDashboardCss()}${renderPaymentsDashboardCss()}${renderShippingInvoicesDashboardCss()}${renderProductsDashboardCss()}${renderTaxonomyDashboardCss()}${renderCmsDashboardCss()}${renderBlogDashboardCss()}${renderAdminReviewsCss()}${renderMenuAdminCss()}${renderMarketingDashboardCss()}${renderSystemDashboardCss()}${renderAdminPaginationCss()}${renderAdminActionTokensCss()}${renderOrderTrackingAdminCss()}${renderProductLandingEditorCss()}${renderAdminOrdersCss()}${renderAdminSummaryCss()}${renderAdminModuleDesignSystemCss()}</style>
</head>
<body>
  <a class="skip-link" href="#admin-main">Saltar al contenido</a>
  <div class="admin-shell">
    ${renderAdminSidebar(props.adminEmail)}
    <main id="admin-main" class="admin-main summary-page-active" tabindex="-1">
      <header class="admin-topbar"><div><p>VEGA STORE · ADMINISTRACIÓN</p><h1>Panel de administración</h1></div><div class="admin-topbar-actions"><button id="admin-refresh" type="button" data-admin-action="refresh" aria-label="Actualizar esta página">${renderAdminIcon(RefreshCw)}<span>Actualizar</span></button></div></header>
      ${renderAdminSummarySection(props)}
      <div id="admin-legacy-tabs" class="admin-legacy-pane" hidden>
        ${renderAdminLegacyTabs(props)}
      </div>
    </main>
  </div>
  <script>
    // Las operaciones same-origin envían automáticamente la cookie HttpOnly.
    const nativeAdminFetch = window.fetch.bind(window);
    window.fetch = (input, init = {}) => {
      const requestUrl = input instanceof Request ? input.url : String(input);
      const method = String(init.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
      if (method === 'GET' && new URL(requestUrl, location.href).pathname.startsWith('/api/v1/admin/')) init = { ...init, cache: 'no-store' };
      return nativeAdminFetch(input, init);
    };
    window.adminHeaders = function(isJson) {
      const h = {};
      if (isJson) h['Content-Type'] = 'application/json';
      return h;
    };
    window.adminCriticalHeaders = async function(isJson) {
      const password = prompt('Confirma tu contraseña para esta acción crítica.');
      if (password === null || !password) return null;
      const totpCode = prompt('Ingresa el código actual de tu aplicación de autenticación.');
      if (totpCode === null || !/^\\d{6}$/.test(totpCode.trim())) return null;
      const h = window.adminHeaders(isJson);
      h['X-Admin-Reauth-Password'] = encodeURIComponent(password);
      h['X-Admin-Reauth-Totp'] = totpCode.trim();
      return h;
    };
    function escapeHtml(s) {
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
    }
    window.escapeHtml = escapeHtml;
  </script>
  <script>${renderAdminPaginationScript()}</script>
  <script>${renderCopInputScript()}</script>
  <script>${renderAdminNavigationStateScript()}</script>
  <script>${renderProductPricingScript()}</script>
  <script>${renderProductEditorialFieldsScript()}</script>
  <script>${renderAdminDashboardScript()}</script>
  <script>${renderAdminSummaryScript()}</script>
  <script>${renderStorefrontActionsScript()}</script>
  <script>${renderProductFormsScript()}</script>
  ${renderProductListScript()}
  <script>${renderProductLandingEditorScript()}</script>
  <script>${renderProductPriceMigrationScript()}</script>
  <script>${renderTaxonomyFormsScript()}</script>
  <script>${renderTaxonomyActionsScript()}</script>
  <script>${renderCollectionFormScript()}</script>
  <script>${renderBrandImageScript()}</script>
  <script>${renderMarketingNavigationScript()}</script>
  <script>${renderStorefrontFormsScript()}</script>
  <script>${renderFactusSettingsScript()}</script>
  <script>${renderCmsEditorToolbarScript()}</script>
  <script>${renderCmsFormsScript()}</script>
  <script>${renderBlogAdminScript()}</script>
  <script>${renderMenuAdminScript()}</script>
  <script>${renderAdminReviewsScript()}</script>
  <script>${renderPromotionsFormsScript()}</script>
  <script>${renderPromotionsHandlersScript()}</script>
  <script>${renderShippingFormsScript()}</script>
  <script>${renderFreeShippingRulesScript()}</script>
  <script>${renderMiPaqueteConfigScript()}</script>
  <script>${renderOrderTrackingAdminScript()}</script>
  <script>${renderShippingHandlersScript()}</script>
  <script>${renderPhase8AdminScript()}</script>
  <script>
    document.getElementById('admin-refresh')?.addEventListener('click', () => window.location.reload());
    document.querySelector('.admin-nav')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-admin-nav-action]');
      if (!button) return;
      window.switchTab(button.dataset.tab, button);
      const page = button.dataset.adminNavPage;
      switch (button.dataset.adminNavAction) {
        case 'orders': window.loadAdminOrders?.(); break;
        case 'inventory': window.loadAdminInventory?.(); break;
        case 'shipping': window.showAdminShippingPage?.(page); break;
        case 'payments': window.showAdminPaymentPage?.(page); window.loadAdminPayments?.(); break;
        case 'invoices': window.showAdminInvoicePage?.(page); window.loadAdminInvoices?.(1); break;
        // The former calls showCatalogPage('collections', this) and showCatalogPage('categories', this) now use data attributes.
        case 'catalog': window.showCatalogPage?.(page, button); break;
        case 'reviews': window.loadAdminReviews?.(1); break;
        case 'marketing': window.showMarketingPage?.(page); break;
        case 'menus': window.loadAdminMenus?.(); break;
        case 'blog': window.blogInit?.(); break;
        case 'audit': window.loadAdminAudit?.(); break;
      }
    });
    document.getElementById('summary-search')?.addEventListener('input', () => window.filterAdminSummary?.());
    document.getElementById('summary-range')?.addEventListener('change', () => window.filterAdminSummary?.());
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-admin-summary-action], [data-review-action], [data-review-close]');
      if (!button) return;
      if (button.dataset.adminSummaryAction === 'orders') {
        window.switchTab('orders');
        window.loadAdminOrders?.();
      } else if (button.dataset.adminSummaryAction === 'export') {
        window.exportAdminSummary?.();
      } else if (button.dataset.reviewAction === 'create') {
        window.openReviewCreateDialog?.();
      } else if (button.dataset.reviewAction === 'previous') {
        window.changeAdminReviewsPage?.(-1);
      } else if (button.dataset.reviewAction === 'next') {
        window.changeAdminReviewsPage?.(1);
      } else if (button.dataset.reviewClose) {
        document.getElementById(button.dataset.reviewClose)?.close();
      }
    });
  </script>
</body>
</html>`;
}
