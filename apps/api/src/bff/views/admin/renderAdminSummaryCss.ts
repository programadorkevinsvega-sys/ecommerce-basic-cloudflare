export function renderAdminSummaryCss(): string {
  return `
    /* Resumen comparte el encabezado contextual, la paleta y los controles del piloto Pedidos. */
    .admin-main.summary-page-active {
      background:var(--vs-admin-canvas);
      color:var(--vs-admin-ink);
    }
    .admin-main.summary-page-active .admin-topbar {
      display:none!important;
    }
    .admin-main.summary-page-active .admin-summary {
      display:block;
      width:100%;
      max-width:1600px;
      margin:0 auto;
      color:var(--vs-admin-ink);
    }
    .summary-heading {
      display:flex;
      flex-wrap:wrap;
      justify-content:space-between;
      align-items:flex-end;
      gap:20px;
      margin:0 0 24px;
    }
    .summary-heading-copy {
      min-width:250px;
      max-width:720px;
      flex:1 1 380px;
    }
    .summary-eyebrow {
      margin:0 0 8px;
      color:var(--vs-admin-muted);
      font-size:10px;
      font-weight:750;
      letter-spacing:.12em;
      line-height:1.4;
      text-transform:uppercase;
    }
    .summary-eyebrow span {
      padding:0 5px;
      color:var(--vs-admin-subtle);
    }
    .summary-title-group h1 {
      display:block;
      margin:0;
      color:var(--vs-admin-ink);
      font-size:30px;
      font-weight:700;
      line-height:1.12;
      letter-spacing:-.04em;
    }
    .summary-title-group>p,
    .summary-description {
      max-width:70ch;
      margin:8px 0 0;
      color:var(--vs-admin-muted);
      font-size:13px;
      line-height:1.55;
    }
    .summary-toolbar {
      display:flex;
      flex:0 1 auto;
      flex-wrap:wrap;
      align-items:flex-end;
      justify-content:flex-end;
      gap:9px;
    }
    .summary-control-label {
      display:flex;
      min-width:0;
      flex-direction:column;
      gap:6px;
      margin:0;
      color:var(--vs-admin-muted);
      font-size:11px;
      font-weight:650;
    }
    .summary-search {
      width:260px;
      flex:1 1 220px;
    }
    .summary-range-label {
      width:164px;
      flex:0 0 164px;
    }
    .summary-search input,
    .summary-range-label select {
      box-sizing:border-box;
      width:100%;
      min-height:40px;
      border:1px solid var(--vs-admin-border-strong);
      border-radius:6px;
      padding:0 11px;
      background:var(--vs-admin-surface);
      color:var(--vs-admin-ink);
      color-scheme:light;
      font:inherit;
      font-size:12px;
    }
    .summary-search input::placeholder {
      color:var(--vs-admin-subtle);
    }
    .summary-range-label select option {
      background:var(--vs-admin-surface);
      color:var(--vs-admin-ink);
    }
    .summary-icon-button {
      position:relative;
      display:inline-flex;
      width:40px;
      min-width:40px;
      height:40px;
      align-items:center;
      justify-content:center;
      border:1px solid var(--vs-admin-border-strong);
      border-radius:7px;
      padding:0;
      background:var(--vs-admin-surface);
      color:var(--vs-admin-ink);
      cursor:pointer;
    }
    .summary-icon-button svg {
      width:18px;
      height:18px;
    }
    .summary-icon-button:hover {
      border-color:var(--vs-admin-primary);
      background:var(--vs-admin-primary-soft);
      color:var(--vs-admin-primary);
    }
    .notification-badge {
      position:absolute;
      top:-5px;
      right:-5px;
      display:grid;
      min-width:18px;
      min-height:18px;
      place-items:center;
      border:2px solid var(--vs-admin-surface);
      border-radius:10px;
      padding:0 4px;
      background:var(--vs-admin-danger);
      color:#fff;
      font-size:10px;
      font-weight:750;
      line-height:1;
    }
    .summary-export-button {
      display:inline-flex;
      min-height:40px;
      align-items:center;
      justify-content:center;
      gap:8px;
      border:1px solid var(--vs-admin-primary);
      border-radius:7px;
      padding:0 14px;
      background:var(--vs-admin-primary);
      color:#fff;
      font:inherit;
      font-size:12px;
      font-weight:700;
      white-space:nowrap;
      cursor:pointer;
      transition:background .15s ease,border-color .15s ease;
    }
    .summary-export-button svg {
      width:16px;
      height:16px;
      flex:none;
    }
    .summary-export-button:hover {
      border-color:var(--vs-admin-primary-hover);
      background:var(--vs-admin-primary-hover);
    }
    .summary-metrics {
      display:grid;
      grid-template-columns:repeat(4,minmax(0,1fr));
      gap:12px;
      margin:0 0 16px;
    }
    .summary-metric,
    .summary-panel {
      min-width:0;
      border:1px solid var(--vs-admin-border);
      border-radius:10px;
      background:var(--vs-admin-surface);
      box-shadow:0 2px 8px rgba(27,41,33,.04);
    }
    .summary-metric {
      padding:16px 18px;
    }
    .summary-metric p {
      margin:0;
      color:var(--vs-admin-muted);
      font-size:11px;
      font-weight:650;
      line-height:1.4;
    }
    .summary-metric strong {
      display:block;
      margin:8px 0 5px;
      color:var(--vs-admin-ink);
      font-size:24px;
      font-weight:750;
      line-height:1.2;
      letter-spacing:-.035em;
      font-variant-numeric:tabular-nums;
    }
    .summary-metric small {
      display:block;
      color:var(--vs-admin-muted);
      font-size:10px;
      line-height:1.4;
    }
    .summary-analytics-grid,
    .summary-bottom-grid {
      display:grid;
      grid-template-columns:minmax(0,1.8fr) minmax(250px,1fr);
      gap:12px;
      margin:0 0 12px;
      align-items:stretch;
    }
    .summary-panel {
      padding:18px 20px;
    }
    .summary-panel-heading {
      display:flex;
      justify-content:space-between;
      align-items:flex-end;
      gap:12px;
      margin:0 0 12px;
    }
    .summary-panel h2 {
      margin:0 0 5px;
      color:var(--vs-admin-ink);
      font-size:16px;
      font-weight:700;
      line-height:1.3;
      letter-spacing:-.02em;
    }
    .summary-panel-heading p,
    .summary-attention>p,
    .summary-status-caption {
      margin:0;
      color:var(--vs-admin-muted);
      font-size:11px;
      line-height:1.45;
    }
    .summary-chart-average {
      color:var(--vs-admin-muted);
      font-size:11px;
      font-weight:650;
      font-variant-numeric:tabular-nums;
      white-space:nowrap;
    }
    .summary-chart {
      height:210px;
    }
    .summary-chart svg {
      width:100%;
      height:100%;
      overflow:visible;
    }
    .summary-chart line {
      stroke:var(--vs-admin-border);
      stroke-width:1;
    }
    .summary-chart text {
      fill:var(--vs-admin-muted);
      font:10px system-ui,sans-serif;
    }
    .summary-chart-area {
      fill:rgba(24,86,59,.09);
    }
    .summary-chart-line {
      fill:none;
      stroke:var(--vs-admin-primary);
      stroke-width:2.5;
      vector-effect:non-scaling-stroke;
    }
    .summary-status-list {
      display:grid;
      gap:13px;
      margin:18px 0 0;
    }
    .summary-status-row>div {
      display:flex;
      justify-content:space-between;
      gap:10px;
      margin:0 0 6px;
      color:var(--vs-admin-ink);
      font-size:11px;
      line-height:1.35;
    }
    .summary-status-row strong {
      color:var(--vs-admin-muted);
      font-size:10px;
      font-weight:700;
      font-variant-numeric:tabular-nums;
    }
    .summary-status-track {
      display:block;
      height:6px;
      overflow:hidden;
      border-radius:5px;
      background:var(--vs-admin-surface-soft);
    }
    .summary-status-track i {
      display:block;
      height:100%;
      border-radius:5px;
      background:var(--vs-admin-primary);
    }
    .summary-status-track .state-delivered,
    .summary-status-track .state-confirmed {
      background:var(--vs-admin-success);
    }
    .summary-status-track .state-shipped,
    .summary-status-track .state-prepared {
      background:var(--vs-admin-info);
    }
    .summary-status-track .state-placed {
      background:var(--vs-admin-warning);
    }
    .summary-status-track .state-cancelled {
      background:var(--vs-admin-danger);
    }
    .summary-link-button {
      border:0;
      padding:5px 0;
      background:transparent;
      color:var(--vs-admin-primary);
      font:inherit;
      font-size:11px;
      font-weight:700;
      cursor:pointer;
      white-space:nowrap;
    }
    .summary-link-button:hover {
      color:var(--vs-admin-primary-hover);
      text-decoration:underline;
      text-underline-offset:3px;
    }
    .summary-table-scroll {
      overflow-x:auto;
    }
    .summary-panel table {
      width:100%;
      min-width:610px;
      border-collapse:collapse;
      text-align:left;
      font-size:12px;
    }
    .summary-panel th {
      padding:10px 9px;
      border-bottom:1px solid var(--vs-admin-border);
      color:var(--vs-admin-muted);
      font-size:10px;
      font-weight:750;
      letter-spacing:.06em;
      text-transform:uppercase;
      white-space:nowrap;
    }
    .summary-panel td {
      padding:11px 9px;
      border-bottom:1px solid var(--vs-admin-border);
      color:var(--vs-admin-ink);
      font-size:12px;
      line-height:1.4;
      white-space:nowrap;
    }
    .summary-panel tbody tr:last-child td {
      border-bottom:0;
    }
    .summary-panel code {
      color:var(--vs-admin-primary);
      font-family:'IBM Plex Mono',ui-monospace,monospace;
      font-size:11px;
      font-variant-numeric:tabular-nums;
    }
    .summary-panel td strong {
      color:var(--vs-admin-ink);
      font-weight:650;
    }
    .summary-order-total {
      color:var(--vs-admin-ink)!important;
      font-weight:750;
      font-variant-numeric:tabular-nums;
    }
    .summary-status {
      display:inline-flex;
      min-height:25px;
      align-items:center;
      border-radius:5px;
      padding:0 9px;
      background:var(--vs-admin-surface-soft);
      color:var(--vs-admin-muted);
      font-size:11px;
      font-weight:700;
      white-space:nowrap;
    }
    .summary-status.success {
      background:var(--vs-admin-success-bg);
      color:var(--vs-admin-success);
    }
    .summary-status.info {
      background:var(--vs-admin-info-bg);
      color:var(--vs-admin-info);
    }
    .summary-status.danger {
      background:var(--vs-admin-danger-bg);
      color:var(--vs-admin-danger);
    }
    .summary-empty {
      padding:28px 10px!important;
      color:var(--vs-admin-muted)!important;
      text-align:center;
      white-space:normal!important;
    }
    .summary-attention>p {
      margin:0 0 10px;
    }
    .summary-attention-item {
      display:grid;
      width:100%;
      grid-template-columns:30px minmax(0,1fr) 16px;
      align-items:center;
      gap:10px;
      border:0;
      border-top:1px solid var(--vs-admin-border);
      padding:12px 2px;
      background:transparent;
      color:var(--vs-admin-ink);
      text-align:left;
      cursor:pointer;
    }
    .summary-attention-item:hover {
      background:var(--vs-admin-surface-soft);
    }
    .summary-attention-count {
      display:grid;
      width:26px;
      height:26px;
      place-items:center;
      border-radius:6px;
      background:var(--vs-admin-surface-soft);
      color:var(--vs-admin-muted);
      font-size:11px;
      font-weight:750;
      font-variant-numeric:tabular-nums;
    }
    .attention-orders,
    .attention-payments {
      background:var(--vs-admin-danger-bg);
      color:var(--vs-admin-danger);
    }
    .attention-inventory {
      background:var(--vs-admin-warning-bg);
      color:var(--vs-admin-warning);
    }
    .attention-storefront {
      background:var(--vs-admin-info-bg);
      color:var(--vs-admin-info);
    }
    .summary-attention-chevron {
      display:grid;
      place-items:center;
      color:var(--vs-admin-muted);
    }
    .summary-attention-chevron svg {
      width:16px;
      height:16px;
    }
    .summary-attention-item strong,
    .summary-attention-item small {
      display:block;
    }
    .summary-attention-item strong {
      color:var(--vs-admin-ink);
      font-size:11px;
      font-weight:700;
      line-height:1.35;
    }
    .summary-attention-item small {
      margin-top:3px;
      color:var(--vs-admin-muted);
      font-size:10px;
      line-height:1.4;
    }
    @media(max-width:1100px) {
      .summary-metrics {
        grid-template-columns:repeat(2,minmax(0,1fr));
      }
      .summary-analytics-grid,
      .summary-bottom-grid {
        grid-template-columns:minmax(0,1.6fr) minmax(220px,1fr);
      }
    }
    @media(max-width:760px) {
      .summary-heading {
        align-items:stretch;
        flex-direction:column;
        gap:16px;
        margin-bottom:20px;
      }
      .summary-heading-copy {
        min-width:0;
        flex-basis:auto;
      }
      .summary-toolbar {
        width:100%;
        justify-content:flex-start;
      }
      .summary-search {
        flex:1 1 220px;
      }
      .summary-range-label {
        flex:0 1 164px;
      }
      .summary-panel {
        padding:15px;
      }
      .summary-chart {
        height:185px;
      }
    }
    @media(max-width:560px) {
      .summary-analytics-grid,
      .summary-bottom-grid {
        grid-template-columns:minmax(0,1fr);
      }
      .summary-toolbar {
        justify-content:stretch;
      }
      .summary-search {
        width:100%;
        flex:1 1 100%;
      }
      .summary-range-label {
        flex:1 1 140px;
      }
      .summary-export-button {
        flex:1 1 145px;
      }
      .summary-panel table {
        min-width:610px;
      }
    }
    @media(max-width:430px) {
      .summary-title-group h1 {
        font-size:27px;
      }
      .summary-metrics {
        gap:8px;
      }
      .summary-metric {
        padding:13px;
      }
      .summary-metric strong {
        font-size:20px;
      }
      .summary-chart {
        height:165px;
      }
      .summary-panel-heading {
        align-items:flex-start;
      }
    }
    @media(prefers-reduced-motion:reduce) {
      .summary-export-button {
        transition:none;
      }
    }
  `;
}
