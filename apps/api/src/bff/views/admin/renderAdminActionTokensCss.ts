export function renderAdminActionTokensCss(): string {
  return `
    :root { --admin-primary:var(--vs-admin-primary); --admin-primary-hover:var(--vs-admin-primary-hover); --admin-primary-focus:var(--vs-admin-focus); }
    #admin-legacy-tabs .btn-primary,
    #admin-legacy-tabs .taxonomy-primary,
    #admin-legacy-tabs .products-primary-button,
    #admin-legacy-tabs #pSubmitBtn,
    #admin-legacy-tabs .inventory-primary-button,
    #admin-legacy-tabs .orders-primary-button,
    #admin-legacy-tabs #orders-refresh,
    #admin-legacy-tabs .shipping-action.primary,
    #admin-legacy-tabs .invoice-action.primary {
      border-color:var(--admin-primary)!important;
      background:var(--admin-primary)!important;
      color:#fff!important;
    }
    #admin-legacy-tabs .btn-primary:hover:not(:disabled),
    #admin-legacy-tabs .taxonomy-primary:hover:not(:disabled),
    #admin-legacy-tabs .products-primary-button:hover:not(:disabled),
    #admin-legacy-tabs #pSubmitBtn:hover:not(:disabled),
    #admin-legacy-tabs .inventory-primary-button:hover:not(:disabled),
    #admin-legacy-tabs .orders-primary-button:hover:not(:disabled),
    #admin-legacy-tabs #orders-refresh:hover:not(:disabled),
    #admin-legacy-tabs .shipping-action.primary:hover:not(:disabled),
    #admin-legacy-tabs .invoice-action.primary:hover:not(:disabled) {
      border-color:var(--admin-primary-hover)!important;
      background:var(--admin-primary-hover)!important;
      color:#fff!important;
    }
    #admin-legacy-tabs .btn-primary:focus-visible,
    #admin-legacy-tabs .taxonomy-primary:focus-visible,
    #admin-legacy-tabs .products-primary-button:focus-visible,
    #admin-legacy-tabs .inventory-primary-button:focus-visible,
    #admin-legacy-tabs .orders-primary-button:focus-visible {
      outline:3px solid var(--admin-primary-focus)!important;
      outline-offset:2px;
    }
    #admin-legacy-tabs table .btn-action,
    #admin-legacy-tabs .shipping-actions .shipping-action,
    #admin-legacy-tabs .shipping-locations-page-card .shipping-action,
    #admin-legacy-tabs .invoice-actions .invoice-action,
    #admin-legacy-tabs .taxonomy-row-actions button,
    #admin-legacy-tabs .orders-action-cell .orders-secondary-button,
    #admin-legacy-tabs .inventory-table .inventory-secondary-button {
      box-sizing:border-box!important;
      display:inline-flex!important;
      min-height:34px!important;
      align-items:center!important;
      justify-content:center!important;
      margin:0 2px!important;
      border:1px solid var(--vs-admin-border-strong)!important;
      border-radius:7px!important;
      padding:0 10px!important;
      background:#fff!important;
      color:var(--vs-admin-ink)!important;
      font-family:inherit!important;
      font-size:12px!important;
      font-weight:600!important;
      line-height:1!important;
      text-decoration:none!important;
      vertical-align:middle;
      white-space:nowrap;
      cursor:pointer;
    }
    #admin-legacy-tabs table .btn-action:hover:not(:disabled),
    #admin-legacy-tabs .shipping-actions .shipping-action:hover:not(:disabled),
    #admin-legacy-tabs .shipping-locations-page-card .shipping-action:hover:not(:disabled),
    #admin-legacy-tabs .invoice-actions .invoice-action:hover:not(:disabled),
    #admin-legacy-tabs .taxonomy-row-actions button:hover:not(:disabled),
    #admin-legacy-tabs .orders-action-cell .orders-secondary-button:hover:not(:disabled),
    #admin-legacy-tabs .inventory-table .inventory-secondary-button:hover:not(:disabled) {
      border-color:var(--vs-admin-border-strong)!important;
      background:var(--vs-admin-surface-soft)!important;
      color:var(--vs-admin-ink)!important;
    }
    #admin-legacy-tabs table .btn-action-publish,
    #admin-legacy-tabs .shipping-actions .shipping-action.primary,
    #admin-legacy-tabs .shipping-locations-page-card .shipping-action.primary,
    #admin-legacy-tabs .invoice-actions .invoice-action.primary {
      border-color:var(--vs-admin-border-strong)!important;
      background:var(--vs-admin-primary-soft)!important;
      color:var(--vs-admin-primary)!important;
    }
    #admin-legacy-tabs table .btn-action-hide {
      border-color:var(--vs-admin-warning-border)!important;
      background:var(--vs-admin-warning-bg)!important;
      color:var(--vs-admin-warning)!important;
    }
    #admin-legacy-tabs table .btn-action-delete,
    #admin-legacy-tabs .shipping-actions .shipping-action.danger,
    #admin-legacy-tabs .invoice-actions .invoice-action.danger,
    #admin-legacy-tabs .taxonomy-row-actions .taxonomy-danger {
      border-color:var(--vs-admin-danger-border)!important;
      background:var(--vs-admin-danger-bg)!important;
      color:var(--vs-admin-danger)!important;
    }
    #admin-legacy-tabs table .btn-action-publish:hover:not(:disabled),
    #admin-legacy-tabs .shipping-actions .shipping-action.primary:hover:not(:disabled),
    #admin-legacy-tabs .shipping-locations-page-card .shipping-action.primary:hover:not(:disabled),
    #admin-legacy-tabs .invoice-actions .invoice-action.primary:hover:not(:disabled) {
      border-color:var(--vs-admin-border-strong)!important;
      background:var(--vs-admin-primary-soft)!important;
      color:var(--vs-admin-primary-hover)!important;
    }
    #admin-legacy-tabs table .btn-action-hide:hover:not(:disabled) {
      border-color:var(--vs-admin-warning-border)!important;
      background:var(--vs-admin-warning-bg)!important;
      color:var(--vs-admin-warning)!important;
    }
    #admin-legacy-tabs table .btn-action-delete:hover:not(:disabled),
    #admin-legacy-tabs .shipping-actions .shipping-action.danger:hover:not(:disabled),
    #admin-legacy-tabs .invoice-actions .invoice-action.danger:hover:not(:disabled),
    #admin-legacy-tabs .taxonomy-row-actions .taxonomy-danger:hover:not(:disabled) {
      border-color:var(--vs-admin-danger-border)!important;
      background:var(--vs-admin-danger-bg)!important;
      color:var(--vs-admin-danger)!important;
    }
    #admin-legacy-tabs table .btn-action:focus-visible,
    #admin-legacy-tabs .shipping-actions .shipping-action:focus-visible,
    #admin-legacy-tabs .shipping-locations-page-card .shipping-action:focus-visible,
    #admin-legacy-tabs .invoice-actions .invoice-action:focus-visible,
    #admin-legacy-tabs .taxonomy-row-actions button:focus-visible,
    #admin-legacy-tabs .orders-action-cell .orders-secondary-button:focus-visible,
    #admin-legacy-tabs .inventory-table .inventory-secondary-button:focus-visible {
      outline:3px solid var(--admin-primary-focus)!important;
      outline-offset:2px;
    }
    #admin-legacy-tabs .products-actions,
    #admin-legacy-tabs .shipping-actions,
    #admin-legacy-tabs .invoice-actions,
    #admin-legacy-tabs .taxonomy-row-actions,
    #admin-legacy-tabs .orders-action-cell { display:flex; align-items:center; flex-wrap:wrap; gap:6px; }
  `;
}
