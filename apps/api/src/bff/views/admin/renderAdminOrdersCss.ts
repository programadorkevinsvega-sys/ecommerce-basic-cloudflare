export function renderAdminOrdersCss(): string {
  return `
    :root {
      --vs-admin-canvas:#f3f6f4; --vs-admin-surface:#fff; --vs-admin-surface-soft:#f7f9f8;
      --vs-admin-border:#e0e7e2; --vs-admin-border-strong:#c8d4cc; --vs-admin-ink:#1b2921;
      --vs-admin-muted:#68766e; --vs-admin-subtle:#89958d; --vs-admin-primary:#18563b;
      --vs-admin-primary-hover:#10452f; --vs-admin-primary-soft:#eaf2ed; --vs-admin-focus:#b8d7c4;
      --vs-admin-success:#176b45; --vs-admin-success-bg:#e8f4ed; --vs-admin-info:#315f91;
      --vs-admin-info-bg:#edf3fa; --vs-admin-warning:#956014; --vs-admin-warning-bg:#fff4e3;
      --vs-admin-danger:#b23b35; --vs-admin-danger-bg:#fff0ee; --vs-admin-danger-border:#efcfcc; --vs-admin-warning-border:#eadbbd; --vs-admin-modal-shadow:rgba(27,41,33,.28);\n      --vs-admin-font-sans:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n      --vs-admin-font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;
    }
    .admin-main.orders-page-active { background:var(--vs-admin-canvas); }
    /* Pedidos ya tiene un encabezado contextual propio. Ocultar el topbar
       global evita repetir “Vega Store / Panel de administración” y duplicar
       la acción de actualizar que ya existe junto al título de la página. */
    .admin-main.orders-page-active .admin-topbar { display:none!important; }
    .admin-main.contextual-admin-page .admin-topbar { display:none!important; }
    .admin-legacy-pane.orders-mode { min-height:0; border-radius:0; padding:0; background:transparent; color:var(--vs-admin-ink); }
    .orders-screen { max-width:1600px; margin:0 auto; color:var(--vs-admin-ink); font-family:inherit; }
    .orders-screen h1,.orders-screen h2,.orders-screen h3 { color:var(--vs-admin-ink); }
    .orders-heading { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; margin:0 0 24px; }
    .orders-heading-copy { max-width:720px; }.orders-eyebrow,.orders-section-kicker { margin:0 0 8px; color:var(--vs-admin-muted); font-size:10px; font-weight:750; letter-spacing:.12em; }
    .orders-eyebrow span { padding:0 5px; color:var(--vs-admin-subtle); }
    .orders-heading h1 { margin:0; font-size:30px; line-height:1.12; letter-spacing:-.04em; font-weight:700; }
    .orders-heading-copy>p:last-child { max-width:64ch; margin:8px 0 0; color:var(--vs-admin-muted); font-size:13px; line-height:1.55; }
    .orders-heading-actions { display:flex; flex-wrap:wrap; gap:9px; }
    .orders-button { display:inline-flex; min-height:40px; align-items:center; justify-content:center; gap:9px; border:1px solid transparent; border-radius:7px; padding:0 14px; font:inherit; font-size:12px; font-weight:700; cursor:pointer; transition:background .15s ease,border-color .15s ease,color .15s ease; }
    .orders-button svg { width:16px; height:16px; flex:none; }
    .orders-button:disabled { opacity:.55; cursor:not-allowed; }
    .orders-button--primary { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary); color:#fff; }
    .orders-button--primary:hover { border-color:var(--vs-admin-primary-hover); background:var(--vs-admin-primary-hover); }
    .orders-button--secondary { border-color:var(--vs-admin-border-strong); background:var(--vs-admin-surface); color:var(--vs-admin-ink); }
    .orders-button--secondary:hover { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary-soft); color:var(--vs-admin-primary); }
    .orders-button--danger { border-color:var(--vs-admin-danger-border); background:var(--vs-admin-danger-bg); color:var(--vs-admin-danger); }
    .orders-button--danger:hover:not(:disabled) { border-color:var(--vs-admin-danger); background:var(--vs-admin-danger-bg); color:var(--vs-admin-danger); }
    .orders-button--compact { min-height:34px; gap:7px; padding:0 10px; font-size:11px; }
    .orders-card { overflow:hidden; border:1px solid var(--vs-admin-border); border-radius:10px; background:var(--vs-admin-surface); box-shadow:0 2px 8px #1b292108; }
    .orders-card-heading { display:flex; justify-content:space-between; align-items:flex-end; gap:16px; padding:20px 22px 14px; }
    .orders-card-heading .orders-section-kicker { margin-bottom:5px; }
    .orders-card-heading h2 { margin:0; font-size:17px; line-height:1.3; font-weight:700; letter-spacing:-.02em; }
    .orders-result-count { color:var(--vs-admin-muted); font-size:12px; font-variant-numeric:tabular-nums; }
    .orders-status-tabs { display:flex; gap:4px; overflow-x:auto; border-bottom:1px solid var(--vs-admin-border); padding:0 18px; scrollbar-width:thin; }
    .orders-status-tab { position:relative; display:inline-flex; min-height:46px; flex:none; align-items:center; justify-content:center; border:0; border-bottom:2px solid transparent; padding:0 12px; background:transparent; color:var(--vs-admin-muted); font:inherit; font-size:12px; font-weight:650; white-space:nowrap; cursor:pointer; }
    .orders-status-tab:hover { color:var(--vs-admin-primary); }.orders-status-tab.selected { border-bottom-color:var(--vs-admin-primary); color:var(--vs-admin-primary); }
    .orders-filters { display:flex; flex-wrap:wrap; align-items:flex-end; gap:12px; padding:17px 20px; background:var(--vs-admin-surface-soft); }
    .orders-search { position:relative; display:flex; flex:1 1 300px; max-width:440px; min-width:220px; align-items:center; margin:0; color:var(--vs-admin-muted); }
    .orders-search svg { position:absolute; left:12px; width:16px; height:16px; pointer-events:none; }
    .orders-search input,.orders-select-label select { width:100%; min-height:39px; border:1px solid var(--vs-admin-border-strong); border-radius:6px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font:inherit; font-size:12px; }
    .orders-search input { padding:0 12px 0 37px; }.orders-search input::placeholder { color:var(--vs-admin-subtle); }
    .orders-select-label { display:flex!important; min-width:160px; flex:0 1 190px; flex-direction:column; align-items:stretch; gap:5px; margin:0!important; color:var(--vs-admin-muted)!important; font-size:11px!important; font-weight:650; }
    .orders-select-label select { padding:0 10px; }.orders-reset-button { min-height:38px; border:0; padding:0 8px; background:transparent; color:var(--vs-admin-primary); font:inherit; font-size:11px; font-weight:700; cursor:pointer; }
    .orders-reset-button[hidden],.orders-empty[hidden],.orders-table-region[hidden],.admin-pagination[hidden] { display:none!important; }
    .orders-table-region { overflow-x:auto; border-top:1px solid var(--vs-admin-border); }
    .orders-table { width:100%; min-width:1020px; border-collapse:collapse; text-align:left; font-size:12px; }
    .orders-table th { padding:11px 14px; border-bottom:1px solid var(--vs-admin-border); background:#f8faf9; color:var(--vs-admin-muted); font-size:10px; font-weight:750; letter-spacing:.07em; text-transform:uppercase; white-space:nowrap; }
    .orders-table td { padding:13px 14px; border-bottom:1px solid #edf1ee; background:#fff; color:var(--vs-admin-ink); vertical-align:middle; }
    .orders-table tbody tr:last-child td { border-bottom:0; }.orders-table tbody tr:hover td { background:#fbfcfb; }
    .orders-table th:first-child,.orders-table td:first-child { padding-left:20px; }.orders-table th:last-child,.orders-table td:last-child { padding-right:20px; }
    .orders-id-cell,.orders-client-cell { display:flex; min-width:0; flex-direction:column; gap:4px; }.orders-id-cell a { width:max-content; max-width:100%; color:var(--vs-admin-primary); font-family:var(--vs-admin-font-mono); font-size:12px; font-weight:700; text-decoration:none; }
    .orders-id-cell a:hover { text-decoration:underline; }.orders-table small { color:var(--vs-admin-muted); font-size:11px; line-height:1.35; }
    .orders-client-cell strong { overflow-wrap:anywhere; color:var(--vs-admin-ink); font-size:12px; font-weight:650; }.orders-money { color:var(--vs-admin-ink); font-size:12px; font-weight:750; font-variant-numeric:tabular-nums; white-space:nowrap; }
    .orders-align-right { text-align:right; font-variant-numeric:tabular-nums; }.orders-method-label { color:var(--vs-admin-muted); font-size:11px; font-weight:600; white-space:nowrap; }
    .orders-badge { display:inline-flex; min-height:25px; align-items:center; gap:7px; border-radius:5px; padding:0 9px; font-size:11px; font-weight:700; white-space:nowrap; }
    .orders-badge::before { width:6px; height:6px; border-radius:50%; background:currentColor; content:''; }
    .orders-badge--neutral { background:#eef2ef; color:#53635a; }.orders-badge--info { background:var(--vs-admin-info-bg); color:var(--vs-admin-info); }
    .orders-badge--success { background:var(--vs-admin-success-bg); color:var(--vs-admin-success); }.orders-badge--warning { background:var(--vs-admin-warning-bg); color:var(--vs-admin-warning); }.orders-badge--danger { background:var(--vs-admin-danger-bg); color:var(--vs-admin-danger); }
    /* Keep row actions aligned: the legacy admin select rule sets width:100%, so
       this scoped grid explicitly allocates space to both controls. */
    .orders-table th:last-child,.orders-table td:last-child { min-width:248px; }
    /* The admin-wide #admin-legacy-tabs .orders-action-cell rule has an ID-level
       selector. Match and exceed its specificity so the row controls stay inline. */
    #admin-legacy-tabs .orders-screen .orders-action-cell { display:grid; box-sizing:border-box; width:100%; min-width:231px; grid-template-columns:88px minmax(136px,1fr); align-items:center; gap:7px; }
    #admin-legacy-tabs .orders-screen .orders-action-cell .orders-row-action { display:inline-flex; box-sizing:border-box; width:100%; min-width:0; min-height:34px; align-items:center; justify-content:center; white-space:nowrap; border:1px solid var(--vs-admin-border-strong); border-radius:6px; padding:0 6px; background:#fff; color:var(--vs-admin-primary); font:inherit; font-size:10px; font-weight:700; cursor:pointer; }
    #admin-legacy-tabs .orders-screen .orders-action-cell .orders-row-action:hover { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary-soft); }
    #admin-legacy-tabs .orders-screen .orders-action-cell .orders-status-select { display:block; box-sizing:border-box; width:100%; min-width:0; min-height:34px; border:1px solid var(--vs-admin-border-strong); border-radius:6px; padding:0 7px; background:#fff; color:var(--vs-admin-ink); color-scheme:light; font:inherit; font-size:11px; }
    .orders-select-label select { color-scheme:light; }
    .orders-select-label select option,.orders-status-select option { background:#fff; color:var(--vs-admin-ink); }
    .orders-loading { padding:30px!important; color:var(--vs-admin-muted)!important; text-align:center; }.orders-empty { display:flex; flex-direction:column; align-items:center; border-top:1px solid var(--vs-admin-border); padding:48px 22px; text-align:center; }
    .orders-empty-icon { display:grid; width:44px; height:44px; place-items:center; margin-bottom:14px; border:1px solid var(--vs-admin-border); border-radius:10px; background:var(--vs-admin-surface-soft); color:var(--vs-admin-muted); }
    .orders-empty-icon svg { width:21px; height:21px; }.orders-empty h3 { margin:0 0 7px; font-size:16px; font-weight:700; }.orders-empty p { max-width:48ch; margin:0 0 16px; color:var(--vs-admin-muted); font-size:12px; line-height:1.5; }
    .orders-summary { display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 18px; border-top:1px solid var(--vs-admin-border); padding:13px 20px; color:var(--vs-admin-muted); font-size:11px; }
    .orders-summary strong { color:var(--vs-admin-ink); font-weight:750; font-variant-numeric:tabular-nums; }.orders-screen .admin-pagination { border-top:1px solid var(--vs-admin-border); padding:12px; color:var(--vs-admin-muted); }
    .orders-page-button { min-height:34px; border:1px solid var(--vs-admin-border-strong); border-radius:6px; padding:0 12px; background:#fff; color:var(--vs-admin-ink); font:inherit; font-size:11px; font-weight:650; cursor:pointer; }
    .orders-page-button:hover:not(:disabled) { border-color:var(--vs-admin-primary); background:var(--vs-admin-primary-soft); color:var(--vs-admin-primary); }.orders-page-button:disabled { opacity:.4; cursor:not-allowed; }
    .orders-screen .modal-content { border-color:var(--vs-admin-border)!important; border-radius:10px!important; background:#fff!important; color:var(--vs-admin-ink)!important; }
    .orders-screen .modal-content h3,.orders-screen .modal-content h4 { color:var(--vs-admin-ink)!important; }.orders-screen .modal-content select { border-color:var(--vs-admin-border-strong)!important; background:#fff!important; color:var(--vs-admin-ink)!important; }
    .orders-screen .modal-content .orders-badge { display:inline-flex; }.orders-screen :focus-visible { outline:3px solid var(--vs-admin-focus); outline-offset:2px; }
    @media(max-width:1100px) { .orders-heading h1 { font-size:27px; }.orders-select-label { flex-basis:165px; min-width:145px; } }
    @media(max-width:760px) {
      .orders-heading { align-items:flex-start; flex-direction:column; margin-bottom:18px; }.orders-heading-actions { width:100%; }.orders-heading-actions .orders-button { flex:1; }
      .orders-card-heading { align-items:flex-start; flex-direction:column; gap:6px; padding:17px 16px 12px; }.orders-status-tabs { padding:0 10px; }.orders-status-tab { min-height:43px; padding:0 10px; font-size:11px; }
      .orders-filters { align-items:stretch; gap:10px; padding:13px; }.orders-search { min-width:100%; max-width:none; flex-basis:100%; }.orders-select-label { min-width:0; flex:1 1 calc(50% - 8px); }
      .orders-table-region { overflow:visible; }.orders-table { min-width:0; }.orders-table thead { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; clip-path:inset(50%); }
      .orders-table tbody { display:block; }.orders-table tbody tr { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 16px; border-bottom:1px solid var(--vs-admin-border); padding:10px 15px; }
      .orders-table td { display:flex; min-width:0; flex-direction:column; align-items:flex-start; justify-content:center; gap:4px; border:0; padding:8px 0!important; background:transparent!important; text-align:left; }
      .orders-table td::before { color:var(--vs-admin-subtle); content:attr(data-label); font-size:9px; font-weight:750; letter-spacing:.07em; text-transform:uppercase; }
      .orders-table td[data-label="Pedido"],.orders-table td[data-label="Cliente"],.orders-table td[data-label="Acciones"] { grid-column:1/-1; }.orders-table td[data-label="Total"] { align-items:flex-start; }
      #admin-legacy-tabs .orders-screen .orders-action-cell { width:100%; min-width:0; grid-template-columns:88px minmax(136px,1fr); gap:7px; }
      #admin-legacy-tabs .orders-screen .orders-action-cell .orders-status-select { min-width:0; width:100%; }.orders-summary { padding:12px 14px; }
    }
    @media(max-width:430px) { .orders-heading h1 { font-size:25px; }.orders-heading-actions { flex-direction:column; }.orders-heading-actions .orders-button { width:100%; }.orders-select-label { flex-basis:100%; }.orders-empty { padding:36px 18px; } }
    @media(prefers-reduced-motion:reduce) { .orders-button { transition:none; } }
  `;
}
