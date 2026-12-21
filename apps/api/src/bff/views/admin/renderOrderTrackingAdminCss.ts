export function renderOrderTrackingAdminCss(): string {
  return `
    #admin-legacy-tabs .order-tracking-admin { width:100%; color:var(--vs-admin-ink); font-family:var(--vs-admin-font-sans); }
    #admin-legacy-tabs .tracking-admin-card { width:100%; max-width:none; margin:0; padding:0; }
    #admin-legacy-tabs .tracking-admin-filters { margin:0; border-bottom:1px solid var(--vs-admin-border); }
    #admin-legacy-tabs .tracking-admin-filters .orders-search { flex:1 1 300px; max-width:440px; }
    #admin-legacy-tabs .tracking-admin-filters .orders-select-label { min-width:160px; flex:0 1 190px; }
    #admin-legacy-tabs .tracking-admin-filters .orders-button { min-height:40px; }
    #admin-legacy-tabs .order-tracking-admin .tracking-admin-table { min-width:900px; }
    #admin-legacy-tabs .tracking-admin-row-actions { display:flex; align-items:center; justify-content:flex-start; gap:7px; }
    #admin-legacy-tabs .tracking-admin-empty { margin:0; border-top:1px solid var(--vs-admin-border); }
    #admin-legacy-tabs .tracking-admin-empty .orders-empty-icon svg { width:21px; height:21px; }
    #admin-legacy-tabs .tracking-admin-empty .orders-button { margin-top:8px; }
    #admin-legacy-tabs dialog.tracking-admin-dialog { box-sizing:border-box; width:min(980px,calc(100vw - 40px)); max-width:none; max-height:min(92dvh,900px); margin:auto; overflow:auto; border:1px solid var(--vs-admin-border)!important; border-radius:10px!important; padding:0; background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important; color-scheme:light; box-shadow:0 20px 56px var(--vs-admin-modal-shadow)!important; }
    #admin-legacy-tabs dialog.tracking-admin-dialog::backdrop { background:rgba(27,41,33,.42); backdrop-filter:blur(2px); }
    #admin-legacy-tabs .tracking-admin-dialog form { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px 20px; padding:0 24px 22px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); }
    #admin-legacy-tabs .tracking-admin-dialog form>header { position:sticky; top:0; z-index:2; grid-column:1/-1; display:flex; align-items:flex-start; justify-content:space-between; gap:20px; margin:0 -24px; border-bottom:1px solid var(--vs-admin-border); padding:22px 24px 16px; background:var(--vs-admin-surface); }
    #admin-legacy-tabs .tracking-admin-dialog h2 { margin:0; color:var(--vs-admin-ink); font-size:18px; line-height:1.25; }
    #admin-legacy-tabs .tracking-admin-dialog header p { margin:5px 0 0; color:var(--vs-admin-muted); font-size:12px; overflow-wrap:anywhere; }
    #admin-legacy-tabs .tracking-admin-dialog .tracking-dialog-close { width:36px; min-width:36px; min-height:36px; padding:0; }
    #admin-legacy-tabs .tracking-admin-dialog .tracking-dialog-close svg { width:18px; height:18px; }
    #admin-legacy-tabs .tracking-admin-timeline { grid-column:1/-1; min-width:0; border:1px solid var(--vs-admin-border); border-radius:10px; padding:16px; background:var(--vs-admin-surface-soft); }
    #admin-legacy-tabs .tracking-admin-block { grid-column:1/-1; min-width:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px 20px; border:1px solid var(--vs-admin-border); border-radius:10px; padding:18px; background:var(--vs-admin-surface); }
    #admin-legacy-tabs .tracking-admin-block label { display:flex; min-width:0; flex-direction:column; gap:7px; margin:0; color:var(--vs-admin-muted); font-size:12px; font-weight:650; }
    #admin-legacy-tabs .tracking-admin-block label small { color:var(--vs-admin-muted); font-size:11px; font-weight:400; line-height:1.4; }
    #admin-legacy-tabs .tracking-admin-block h3,
    #admin-legacy-tabs .tracking-admin-block>p,
    #admin-legacy-tabs .tracking-admin-block .tracking-admin-timeline,
    #admin-legacy-tabs .tracking-admin-block #tracking-order-message,
    #admin-legacy-tabs .tracking-admin-block #tracking-shipment-message,
    #admin-legacy-tabs .tracking-admin-block .tracking-provider-hint,
    #admin-legacy-tabs .tracking-admin-block .tracking-shipment-state,
    #admin-legacy-tabs .tracking-admin-block .tracking-shipment-actions { grid-column:1/-1; }
    #admin-legacy-tabs .tracking-admin-block h3 { margin:0; color:var(--vs-admin-ink); font-size:15px; }
    #admin-legacy-tabs .tracking-admin-block>p { margin:0; color:var(--vs-admin-muted); font-size:12px; line-height:1.5; }
    #admin-legacy-tabs .tracking-admin-timeline h4 { margin:0 0 13px; color:var(--vs-admin-ink); font-size:14px; }
    #admin-legacy-tabs .tracking-shipment-status { border-color:var(--vs-admin-border); background:var(--vs-admin-surface-soft); }
    #admin-legacy-tabs .tracking-shipment-state { margin:0; border:1px solid var(--vs-admin-border); border-radius:8px; padding:11px 13px; background:var(--vs-admin-surface-soft); color:var(--vs-admin-ink)!important; font-size:12px; }
    #admin-legacy-tabs .tracking-shipment-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
    #admin-legacy-tabs .tracking-shipment-actions>.orders-button { box-sizing:border-box; width:100%; min-width:0; min-height:40px; }
    #admin-legacy-tabs .tracking-admin-timeline ol { display:grid; grid-template-columns:repeat(auto-fit,minmax(145px,1fr)); gap:10px; margin:0; padding:0; list-style:none; }
    #admin-legacy-tabs .tracking-admin-timeline li { min-width:0; border:1px solid var(--vs-admin-border); border-left:3px solid var(--vs-admin-primary); border-radius:7px; padding:10px 11px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font-size:12px; }
    #admin-legacy-tabs .tracking-admin-timeline li strong,
    #admin-legacy-tabs .tracking-admin-timeline li time { display:block; }
    #admin-legacy-tabs .tracking-admin-timeline li strong { margin-bottom:5px; color:var(--vs-admin-primary); }
    #admin-legacy-tabs #tracking-order-message,
    #admin-legacy-tabs #tracking-shipment-message { margin:0; color:var(--vs-admin-muted); font-size:12px; overflow-wrap:anywhere; }
    #admin-legacy-tabs .tracking-admin-block>.orders-button { justify-self:start; min-height:40px; }
    #admin-legacy-tabs .tracking-admin-dialog footer { grid-column:1/-1; display:flex; justify-content:flex-end; gap:10px; margin:0; border-top:1px solid var(--vs-admin-border); padding-top:16px; }
    #admin-legacy-tabs .tracking-admin-dialog footer button { min-height:40px; padding:0 14px; }
    @media(max-width:720px) {
      #admin-legacy-tabs dialog.tracking-admin-dialog { width:calc(100vw - 20px); max-height:94dvh; border-radius:10px!important; }
      #admin-legacy-tabs .tracking-admin-dialog form { grid-template-columns:1fr; gap:14px; padding:0 17px 17px; }
      #admin-legacy-tabs .tracking-admin-dialog form>header { margin:0 -17px; padding:17px; }
      #admin-legacy-tabs .tracking-admin-block { grid-template-columns:1fr; }
      #admin-legacy-tabs .tracking-admin-block,
      #admin-legacy-tabs .tracking-admin-block .tracking-admin-timeline,
      #admin-legacy-tabs .tracking-admin-block>p,
      #admin-legacy-tabs .tracking-admin-block h3,
      #admin-legacy-tabs .tracking-admin-block #tracking-order-message,
      #admin-legacy-tabs .tracking-admin-block #tracking-shipment-message,
      #admin-legacy-tabs .tracking-admin-block .tracking-provider-hint,
      #admin-legacy-tabs .tracking-admin-block .tracking-shipment-state,
      #admin-legacy-tabs .tracking-admin-block .tracking-shipment-actions,
      #admin-legacy-tabs .tracking-admin-timeline,
      #admin-legacy-tabs .tracking-admin-dialog footer { grid-column:1; }
      #admin-legacy-tabs .tracking-admin-dialog footer { justify-content:flex-end; }
      #admin-legacy-tabs .order-tracking-admin .tracking-admin-table-region { overflow:visible; }
      #admin-legacy-tabs .order-tracking-admin .tracking-admin-table { min-width:0; }
      #admin-legacy-tabs .order-tracking-admin .tracking-admin-table td[data-label="Pedido / Cliente"],
      #admin-legacy-tabs .order-tracking-admin .tracking-admin-table td[data-label="Transportadora / Guía"],
      #admin-legacy-tabs .order-tracking-admin .tracking-admin-table td[data-label="Acciones"] { grid-column:1/-1; }
    }
    @media(max-width:420px) {
      #admin-legacy-tabs .tracking-admin-dialog footer button { width:100%; }
      #admin-legacy-tabs .tracking-shipment-actions { grid-template-columns:1fr; }
    }
  `;
}
