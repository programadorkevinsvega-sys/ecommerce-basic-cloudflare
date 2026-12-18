export function renderInventoryDashboardCss(): string {
  return `
    .admin-legacy-pane.inventory-mode { --border:var(--vs-admin-border); --muted:var(--vs-admin-muted); --card-bg:var(--vs-admin-surface); --text:var(--vs-admin-ink); --input-bg:var(--vs-admin-surface); border-radius:0; padding:0; background:var(--vs-admin-canvas); color:var(--vs-admin-ink); }
    .inventory-screen { color:var(--vs-admin-ink); }.inventory-screen h1,.inventory-screen h2 { color:var(--vs-admin-ink); }.inventory-heading { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:20px; }.inventory-heading h1 { margin:0; font-size:24px; line-height:1.2; }.inventory-heading p { margin:4px 0 0; color:var(--vs-admin-muted); }.inventory-heading-actions { display:flex; flex-wrap:wrap; gap:12px; }
    .inventory-primary-button,.inventory-secondary-button { display:inline-flex; min-height:44px; align-items:center; justify-content:center; gap:8px; border-radius:8px; padding:0 16px; font:inherit; font-weight:600; cursor:pointer; }.inventory-primary-button { border:0; background:var(--vs-admin-primary); color:var(--vs-admin-surface); }.inventory-secondary-button { border:1px solid var(--vs-admin-border-strong); background:var(--vs-admin-surface); color:var(--vs-admin-ink); }.inventory-primary-button:hover:not(:disabled) { background:var(--vs-admin-primary-hover); }.inventory-secondary-button:hover:not(:disabled) { background:var(--vs-admin-surface-soft); }
    .inventory-message { display:flex; align-items:center; gap:10px; margin-bottom:16px; border:1px solid var(--vs-admin-border-strong); border-radius:10px; padding:12px 16px; background:var(--vs-admin-success-bg); color:var(--vs-admin-success); font-weight:600; }.inventory-message.error { border-color:var(--vs-admin-danger-border); background:var(--vs-admin-danger-bg); color:var(--vs-admin-danger); }
    .inventory-kpis { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; margin-bottom:20px; }.inventory-metric,.inventory-card { min-width:0; border:1px solid var(--vs-admin-border); border-radius:12px; background:var(--vs-admin-surface); }.inventory-metric { display:flex; flex-direction:column; gap:5px; padding:16px 20px; }.inventory-metric span { color:var(--vs-admin-muted); font-size:13px; }.inventory-metric strong { color:var(--vs-admin-ink); font-size:28px; line-height:1.1; font-variant-numeric:tabular-nums; }.inventory-metric small { color:var(--vs-admin-muted); font-size:12px; }
    .inventory-columns { display:grid; grid-template-columns:minmax(0,2fr) minmax(290px,1fr); gap:20px; align-items:start; }.inventory-card { overflow:hidden; }.inventory-status-tabs { display:flex; flex-wrap:wrap; gap:4px; border-bottom:1px solid var(--vs-admin-border); padding:12px 16px; }.inventory-filter-tab { display:inline-flex; min-height:44px; align-items:center; gap:8px; border:0; border-radius:8px; padding:0 14px; background:transparent; color:var(--vs-admin-ink); font:inherit; font-weight:600; cursor:pointer; }.inventory-filter-tab.selected { background:var(--vs-admin-primary-soft); color:var(--vs-admin-primary); }.inventory-filter-tab span { display:inline-flex; min-width:22px; height:22px; align-items:center; justify-content:center; border-radius:11px; padding:0 6px; background:var(--vs-admin-border); font-size:12px; font-variant-numeric:tabular-nums; }.inventory-filter-tab.selected span { background:var(--vs-admin-surface); }
    .inventory-search-wrap { padding:16px; }.inventory-search { position:relative; display:flex; max-width:360px; align-items:center; margin:0; }.inventory-search svg { position:absolute; left:12px; width:18px; height:18px; color:var(--vs-admin-muted); pointer-events:none; }.inventory-search input { width:100%; height:44px; border:1px solid var(--vs-admin-border-strong); border-radius:8px; padding:0 12px 0 40px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font:inherit; }.inventory-table-region { overflow-x:auto; border-top:1px solid var(--vs-admin-border); }.inventory-table { width:100%; min-width:780px; border-collapse:collapse; text-align:left; font-size:13px; }.inventory-table th { padding:10px 12px; border-bottom:1px solid var(--vs-admin-border); background:var(--vs-admin-surface-soft); color:var(--vs-admin-muted); font-size:11px; letter-spacing:.04em; text-transform:uppercase; }.inventory-table td { padding:10px 12px; border-bottom:1px solid var(--vs-admin-border); background:var(--vs-admin-surface); color:var(--vs-admin-ink); vertical-align:middle; }.inventory-table tr:hover td { background:var(--vs-admin-surface-soft); }.inventory-table th:first-child,.inventory-table td:first-child { padding-left:20px; }.inventory-table th:last-child,.inventory-table td:last-child { padding-right:20px; }.inventory-product { display:flex; min-width:200px; flex-direction:column; }.inventory-product strong { color:var(--vs-admin-ink); }.inventory-product small,.inventory-stock-detail { color:var(--vs-admin-muted); font-size:11px; }.inventory-product code { font-family:'IBM Plex Mono',ui-monospace,monospace; }.inventory-stock-cell strong { color:var(--vs-admin-ink); font-size:16px; font-variant-numeric:tabular-nums; }.inventory-stock-cell small { display:block; margin-top:3px; color:var(--vs-admin-muted); font-size:11px; }.inventory-threshold { color:var(--vs-admin-muted); text-align:right; font-variant-numeric:tabular-nums; }.inventory-badge { display:inline-flex; min-height:24px; align-items:center; gap:6px; border-radius:12px; padding:0 10px; font-size:12px; font-weight:600; white-space:nowrap; }.inventory-badge::before { width:6px; height:6px; border-radius:50%; background:currentColor; content:''; }.inventory-table .inventory-secondary-button { padding:0 12px; font-size:12px; }.inventory-loading,.inventory-summary { padding:14px 20px!important; color:var(--vs-admin-muted)!important; }.inventory-align-right { text-align:right; }.inventory-summary { border-top:1px solid var(--vs-admin-border); font-size:13px; }.inventory-empty { padding:48px 24px; border-top:1px solid var(--vs-admin-border); text-align:center; }.inventory-empty h2 { margin:0 0 8px; font-size:18px; }.inventory-empty p { margin:0 auto 16px; max-width:44ch; color:var(--vs-admin-muted); }
    .inventory-movement-card { padding:20px 20px 8px; }.inventory-movement-card h2 { margin:0 0 6px; font-size:16px; }.inventory-movement-caption { margin:0 0 8px; color:var(--vs-admin-muted); font-size:12px; }.inventory-movements { margin:0; padding:0; list-style:none; }.inventory-movements li { display:flex; align-items:flex-start; gap:10px; border-top:1px solid var(--vs-admin-border); padding:12px 0; }.inventory-movement-kind { display:inline-flex; flex:none; min-width:76px; min-height:24px; align-items:center; justify-content:center; border-radius:12px; padding:0 9px; font-size:11px; font-weight:600; }.inventory-movement-copy { display:flex; min-width:0; flex:1; flex-direction:column; }.inventory-movement-copy strong { color:var(--vs-admin-ink); font-size:12px; }.inventory-movement-copy small { color:var(--vs-admin-muted); font-size:11px; }.inventory-movement-delta { color:var(--vs-admin-ink); font-family:'IBM Plex Mono',ui-monospace,monospace; font-size:12px; font-weight:600; white-space:nowrap; }.inventory-movement-empty { color:var(--vs-admin-muted); font-size:12px; }
    .inventory-modal[hidden] { display:none!important; }.inventory-modal { position:fixed; inset:0; z-index:1500; display:flex; align-items:center; justify-content:center; overflow:auto; padding:24px; }.inventory-modal-backdrop { position:fixed; inset:0; border:0; background:rgba(21,26,35,.55); }.inventory-modal-dialog { position:relative; z-index:1; overflow:auto; width:100%; max-width:560px; max-height:calc(100vh - 48px); border-radius:16px; background:var(--vs-admin-surface); box-shadow:0 24px 64px var(--vs-admin-modal-shadow); }.inventory-modal-heading { display:flex; align-items:flex-start; gap:12px; border-bottom:1px solid var(--vs-admin-border); padding:20px 12px 16px 24px; }.inventory-modal-heading>div { display:flex; min-width:0; flex:1; flex-direction:column; gap:2px; }.inventory-modal-heading h2 { margin:0; font-size:18px; }.inventory-modal-heading p { margin:0; color:var(--vs-admin-ink); font-weight:600; overflow-wrap:anywhere; }.inventory-modal-heading small { color:var(--vs-admin-muted); }.inventory-modal-close { display:grid; flex:none; width:44px; height:44px; place-items:center; border:0; border-radius:8px; background:transparent; color:var(--vs-admin-muted); cursor:pointer; }.inventory-modal-close svg { width:20px; height:20px; }.inventory-adjust-form { display:flex; flex-direction:column; gap:20px; padding:20px 24px 24px; }.inventory-movement-types { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; margin:0; border:0; padding:0; }.inventory-movement-types legend { margin-bottom:8px; font-size:13px; font-weight:600; }.inventory-type-option { display:flex!important; align-items:flex-start; gap:9px; margin:0!important; border:1px solid var(--vs-admin-border-strong); border-radius:8px; padding:12px; background:var(--vs-admin-surface); color:var(--vs-admin-ink)!important; cursor:pointer; }.inventory-type-option.selected { border-color:var(--vs-admin-focus); background:var(--vs-admin-primary-soft); }.inventory-type-option input { flex:none; width:18px!important; height:18px; margin:1px 0 0; accent-color:var(--vs-admin-primary); }.inventory-type-option span { display:flex; flex-direction:column; }.inventory-type-option strong { font-size:13px; }.inventory-type-option small { color:var(--vs-admin-muted); font-size:11px; font-weight:400; }.inventory-modal-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }.inventory-modal-field { display:flex; min-width:0; flex-direction:column; gap:6px; }.inventory-modal-field label { margin:0!important; color:var(--vs-admin-ink)!important; font-size:13px!important; font-weight:600!important; }.inventory-modal-field label span { color:var(--vs-admin-muted); font-weight:400; }.inventory-modal-field input,.inventory-modal-field select { width:100%; height:48px; border:1px solid var(--vs-admin-border-strong); border-radius:8px; padding:0 12px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font:inherit; }.inventory-modal-field input:focus,.inventory-modal-field select:focus { border-color:var(--vs-admin-primary); box-shadow:0 0 0 3px var(--vs-admin-primary-soft); }.inventory-modal-field small { color:var(--vs-admin-muted); font-size:11px; }.inventory-adjust-preview { display:flex; flex-direction:column; gap:8px; margin:0; border:1px solid var(--vs-admin-border); border-radius:8px; padding:14px 16px; background:var(--vs-admin-surface-soft); }.inventory-adjust-preview div { display:flex; justify-content:space-between; gap:16px; }.inventory-adjust-preview dt { color:var(--vs-admin-muted); }.inventory-adjust-preview dd { margin:0; font-variant-numeric:tabular-nums; }.inventory-adjust-preview .inventory-preview-total { align-items:baseline; border-top:1px solid var(--vs-admin-border); padding-top:8px; font-weight:700; }.inventory-adjust-preview .inventory-preview-total dd { font-size:22px; }.inventory-adjust-error { margin:0; color:var(--vs-admin-danger); font-size:13px; }.inventory-modal-actions { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:12px; }.inventory-modal-actions button { min-height:48px; }.inventory-modal-actions .inventory-primary-button { padding:0 22px; }
    .inventory-stock-meter { display:block; width:100%; height:5px; margin-top:6px; border-radius:3px; background:var(--vs-admin-border); }.inventory-stock-meter span { display:block; height:100%; border-radius:3px; }
    @media(max-width:1100px) { .inventory-kpis { grid-template-columns:repeat(2,minmax(0,1fr)); }.inventory-columns { grid-template-columns:minmax(0,1fr); } }
    @media(max-width:760px) { .admin-legacy-pane.inventory-mode { padding:0; }.inventory-heading-actions { width:100%; }.inventory-heading-actions button { flex:1; }.inventory-status-tabs { overflow-x:auto; flex-wrap:nowrap; }.inventory-filter-tab { flex:none; }.inventory-movement-types { grid-template-columns:1fr; }.inventory-modal { align-items:flex-end; padding:0; }.inventory-modal-dialog { max-height:92vh; border-radius:16px 16px 0 0; }.inventory-adjust-form { padding:18px 16px 22px; }.inventory-modal-heading { padding-left:16px; }.inventory-modal-fields { grid-template-columns:1fr; } }
    @media(max-width:430px) { .inventory-kpis { gap:8px; }.inventory-metric { padding:13px; }.inventory-metric strong { font-size:23px; }.inventory-modal-actions { flex-direction:column-reverse; }.inventory-modal-actions button { width:100%; } }

    /* Paridad de composición con Pedidos: encabezado, acciones, filtros y superficies. */
    .inventory-screen { max-width:1600px; margin:0 auto; }
    .inventory-heading { align-items:flex-end; gap:20px; margin:0 0 24px; }
    .inventory-heading-copy { max-width:720px; min-width:0; }
    .inventory-eyebrow,.inventory-section-kicker { margin:0 0 8px; color:var(--vs-admin-muted); font-size:10px; font-weight:750; letter-spacing:.12em; line-height:1.4; text-transform:uppercase; }
    .inventory-eyebrow span { padding:0 5px; color:var(--vs-admin-subtle); }
    .inventory-heading h1 { margin:0; color:var(--vs-admin-ink); font-size:30px; font-weight:700; line-height:1.12; letter-spacing:-.04em; }
    .inventory-heading-copy>p:last-child { max-width:64ch; margin:8px 0 0; color:var(--vs-admin-muted); font-size:13px; line-height:1.55; }
    .inventory-heading-actions { align-items:center; gap:9px; }
    .inventory-heading-actions .orders-button { min-height:40px; }
    .inventory-metric,.inventory-card { border-radius:10px; }
    .inventory-card { box-shadow:0 2px 8px rgba(27,41,33,.04); }
    .inventory-card-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; padding:20px 22px 14px; }
    .inventory-card-heading .inventory-section-kicker { margin:0 0 5px; }
    .inventory-card-heading h2 { margin:0; color:var(--vs-admin-ink); font-size:17px; font-weight:700; line-height:1.3; letter-spacing:-.02em; }
    .inventory-result-count { color:var(--vs-admin-muted); font-size:12px; font-variant-numeric:tabular-nums; }
    .inventory-status-tabs { gap:4px; padding:0 18px; }
    .inventory-filter-tab { position:relative; min-height:46px; border:0; border-bottom:2px solid transparent; border-radius:0; padding:0 12px; color:var(--vs-admin-muted); font-size:12px; font-weight:650; white-space:nowrap; }
    .inventory-filter-tab:hover { color:var(--vs-admin-primary); }
    #admin-legacy-tabs .inventory-screen .inventory-filter-tab.selected { border-bottom-color:var(--vs-admin-primary); background:transparent; color:var(--vs-admin-primary); }
    .inventory-filter-tab span { min-width:20px; height:20px; border-radius:10px; background:var(--vs-admin-surface-soft); color:var(--vs-admin-muted); font-size:11px; }
    #admin-legacy-tabs .inventory-screen .inventory-filter-tab.selected span { background:var(--vs-admin-primary-soft); color:var(--vs-admin-primary); }
    .inventory-search-wrap { display:flex; align-items:flex-end; gap:12px; padding:17px 20px; background:var(--vs-admin-surface-soft); }
    .inventory-search { flex:1 1 300px; max-width:440px; min-width:220px; }
    .inventory-search svg { width:16px; height:16px; }
    .inventory-search input { min-height:39px; height:auto; border-radius:6px; font-size:12px; }
    .inventory-table th { padding:11px 14px; font-size:10px; font-weight:750; letter-spacing:.07em; }
    .inventory-table td { padding:13px 14px; border-bottom-color:var(--vs-admin-border); font-size:12px; }
    .inventory-table tbody tr:last-child td { border-bottom:0; }
    .inventory-table tr:hover td { background:var(--vs-admin-surface-soft); }
    .inventory-table th:first-child,.inventory-table td:first-child { padding-left:20px; }
    .inventory-table th:last-child,.inventory-table td:last-child { padding-right:20px; }
    .inventory-product strong { font-size:12px; font-weight:650; }
    .inventory-stock-cell strong { font-size:15px; font-weight:750; }
    .inventory-badge { min-height:25px; border-radius:5px; padding:0 9px; font-size:11px; font-weight:700; }
    .inventory-badge--ok { background:var(--vs-admin-success-bg); color:var(--vs-admin-success); }
    .inventory-badge--low { background:var(--vs-admin-warning-bg); color:var(--vs-admin-warning); }
    .inventory-badge--out { background:var(--vs-admin-danger-bg); color:var(--vs-admin-danger); }
    .inventory-stock-meter { height:5px; background:var(--vs-admin-surface-soft); }
    .inventory-stock-meter-fill { display:block; height:100%; border-radius:3px; }
    .inventory-stock-meter--ok .inventory-stock-meter-fill { background:var(--vs-admin-success); }
    .inventory-stock-meter--low .inventory-stock-meter-fill { background:var(--vs-admin-warning); }
    .inventory-stock-meter--out .inventory-stock-meter-fill { background:var(--vs-admin-danger); }
    .inventory-table .inventory-secondary-button { min-height:34px; border-radius:7px; padding:0 10px; font-size:11px; font-weight:700; }
    .inventory-primary-button,.inventory-secondary-button { min-height:40px; border-radius:7px; padding:0 14px; font-size:12px; font-weight:700; }
    .inventory-primary-button { border:1px solid var(--vs-admin-primary); background:var(--vs-admin-primary); color:#fff; }
    .inventory-secondary-button { border:1px solid var(--vs-admin-border-strong); background:var(--vs-admin-surface); color:var(--vs-admin-ink); }
    .inventory-primary-button:hover:not(:disabled) { border-color:var(--vs-admin-primary-hover); background:var(--vs-admin-primary-hover); }
    .inventory-secondary-button:hover:not(:disabled) { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary-soft); color:var(--vs-admin-primary); }
    .inventory-primary-button:disabled,.inventory-secondary-button:disabled { opacity:.55; cursor:not-allowed; }
    .inventory-movement-card { padding:20px 20px 8px; }
    .inventory-movement-kind { min-height:25px; border-radius:5px; font-size:10px; font-weight:700; }
    .inventory-movement-kind--increase { background:var(--vs-admin-success-bg); color:var(--vs-admin-success); }
    .inventory-movement-kind--decrease { background:var(--vs-admin-surface-soft); color:var(--vs-admin-muted); }
    .inventory-movement-kind--neutral { background:var(--vs-admin-info-bg); color:var(--vs-admin-info); }
    .inventory-modal-backdrop { background:rgba(27,41,33,.42); }
    .inventory-modal-dialog { border:1px solid var(--vs-admin-border); border-radius:10px; box-shadow:0 20px 56px var(--vs-admin-modal-shadow); }
    .inventory-modal-heading { padding:18px 12px 14px 22px; }
    .inventory-modal-close { width:40px; height:40px; border:1px solid var(--vs-admin-border); border-radius:7px; background:var(--vs-admin-surface); }
    .inventory-modal-close svg { width:18px; height:18px; }
    .inventory-adjust-form { gap:16px; padding:18px 22px 22px; }
    .inventory-type-option { min-height:64px; border-radius:7px; }
    .inventory-type-option.selected { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary-soft); }
    .inventory-modal-field input,.inventory-modal-field select { height:40px; min-height:40px; border-radius:6px; font-size:12px; }
    .inventory-modal-field input:focus,.inventory-modal-field select:focus { border-color:var(--vs-admin-primary); outline:3px solid var(--vs-admin-focus); outline-offset:1px; box-shadow:none; }
    .inventory-adjust-preview { border-radius:7px; background:var(--vs-admin-surface-soft); }
    .inventory-modal-actions { gap:9px; }
    .inventory-modal-actions button { min-height:40px; }
    .inventory-adjust-error,.inventory-qty-help-error { color:var(--vs-admin-danger)!important; }
    .inventory-table-region:focus-visible { outline:3px solid var(--vs-admin-focus); outline-offset:2px; }
    .inventory-list .taxonomy-pagination[hidden] { display:none!important; }
    @media(max-width:760px) {
      .inventory-heading { align-items:stretch; flex-direction:column; gap:16px; }
      .inventory-heading-actions { width:100%; }
      .inventory-heading-actions .orders-button { flex:1 1 0; }
      .inventory-card-heading { align-items:flex-start; padding:17px 16px 12px; }
      .inventory-search-wrap { align-items:stretch; }
      .inventory-search { max-width:none; min-width:0; }
      .inventory-modal { align-items:flex-end; padding:0; }
      .inventory-modal-dialog { max-height:92vh; border-radius:10px 10px 0 0; }
      .inventory-adjust-form { padding:16px 16px 20px; }
    }
    @media(max-width:430px) {
      .inventory-heading h1 { font-size:27px; }
      .inventory-heading-actions { flex-direction:column; }
      .inventory-heading-actions .orders-button { width:100%; }
      .inventory-kpis { gap:8px; }
      .inventory-metric { padding:13px; }
      .inventory-metric strong { font-size:23px; }
      .inventory-card-heading { flex-direction:column; gap:5px; }
      .inventory-modal-actions { flex-direction:column-reverse; }
      .inventory-modal-actions button { width:100%; }
    }
  `;
}
