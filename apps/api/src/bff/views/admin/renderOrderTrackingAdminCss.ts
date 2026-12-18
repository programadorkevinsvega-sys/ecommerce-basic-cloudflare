export function renderOrderTrackingAdminCss(): string {
  return `
    #admin-legacy-tabs .order-tracking-admin { color:var(--vs-admin-ink); font-family:var(--vs-admin-font-sans); }
    #admin-legacy-tabs .tracking-admin-card { margin:0 0 18px; padding:0; }
    #admin-legacy-tabs .tracking-admin-filters { display:grid; grid-template-columns:minmax(260px,1fr) minmax(190px,260px) auto; align-items:end; gap:14px; margin-bottom:0; padding:20px 22px 14px; }
    #admin-legacy-tabs .tracking-admin-filters label:not(.orders-search),
    #admin-legacy-tabs .tracking-admin-dialog label { display:flex; flex-direction:column; gap:7px; margin:0; color:var(--vs-admin-muted); font-size:12px; font-weight:650; }
    #admin-legacy-tabs .tracking-admin-filters input,
    #admin-legacy-tabs .tracking-admin-filters select { box-sizing:border-box; width:100%; min-height:39px; margin:0; border:1px solid var(--vs-admin-border-strong)!important; border-radius:6px; padding:0 10px; background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important; color-scheme:light; font:inherit; font-size:12px; box-shadow:none; }
    #admin-legacy-tabs .tracking-admin-dialog input:not([type="hidden"]),
    #admin-legacy-tabs .tracking-admin-dialog select { box-sizing:border-box; width:100%; min-height:44px; margin:0; border:1px solid var(--vs-admin-border-strong)!important; border-radius:6px; padding:9px 12px; background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important; color-scheme:light; font:inherit; font-size:12px; box-shadow:none; }
    #admin-legacy-tabs .tracking-admin-filters input::placeholder,
    #admin-legacy-tabs .tracking-admin-dialog input::placeholder { color:var(--vs-admin-subtle); opacity:1; }
    #admin-legacy-tabs .tracking-admin-filters input:focus,
    #admin-legacy-tabs .tracking-admin-filters select:focus,
    #admin-legacy-tabs .tracking-admin-dialog input:focus,
    #admin-legacy-tabs .tracking-admin-dialog select:focus { border-color:var(--vs-admin-primary)!important; outline:0; box-shadow:0 0 0 3px var(--vs-admin-focus); }
    #admin-legacy-tabs .tracking-admin-filters button { min-height:40px; padding:0 14px; }
    #admin-legacy-tabs .tracking-admin-filters .orders-search { position:relative; display:flex; min-width:0; min-height:39px; flex-direction:row; align-items:center; }
    #admin-legacy-tabs .tracking-admin-filters .orders-search svg { position:absolute; top:50%; left:12px; width:16px; height:16px; transform:translateY(-50%); pointer-events:none; }
    #admin-legacy-tabs .tracking-admin-filters .orders-search input { padding:0 12px 0 37px; }
    #admin-legacy-tabs .tracking-admin-table { min-width:900px; }
    #admin-legacy-tabs dialog.tracking-admin-dialog { box-sizing:border-box; width:min(980px,calc(100vw - 40px)); max-width:none; max-height:min(92dvh,900px); margin:auto; overflow:auto; border:1px solid var(--vs-admin-border)!important; border-radius:10px!important; padding:0; background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important; color-scheme:light; box-shadow:0 20px 56px var(--vs-admin-modal-shadow)!important; }
    #admin-legacy-tabs dialog.tracking-admin-dialog::backdrop { background:rgba(27,41,33,.42); backdrop-filter:blur(2px); }
    #admin-legacy-tabs .tracking-admin-dialog form { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px 20px; padding:0 24px 22px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); }
    #admin-legacy-tabs .tracking-admin-dialog form>header { position:sticky; top:0; z-index:2; grid-column:1/-1; display:flex; align-items:flex-start; justify-content:space-between; gap:20px; margin:0 -24px; border-bottom:1px solid var(--vs-admin-border); padding:22px 24px 16px; background:var(--vs-admin-surface); }
    #admin-legacy-tabs .tracking-admin-dialog h2 { margin:0; color:var(--vs-admin-ink); font-size:18px; line-height:1.25; }
    #admin-legacy-tabs .tracking-admin-dialog header p { margin:5px 0 0; color:var(--vs-admin-muted); font-size:12px; overflow-wrap:anywhere; }
    #admin-legacy-tabs .tracking-admin-dialog .shipping-modal-close { flex:none; width:38px; height:38px; border:1px solid var(--vs-admin-border); background:var(--vs-admin-surface-soft); color:var(--vs-admin-muted); }
    #admin-legacy-tabs .tracking-admin-timeline { grid-column:1/-1; min-width:0; border:1px solid var(--vs-admin-border); border-radius:10px; padding:16px; background:var(--vs-admin-surface-soft); }
    #admin-legacy-tabs .tracking-admin-block { grid-column:1/-1; min-width:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px 20px; border:1px solid var(--vs-admin-border); border-radius:10px; padding:18px; background:var(--vs-admin-surface); }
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
    #admin-legacy-tabs .tracking-admin-timeline h4 { margin:0 0 13px; color:#283142; font-size:14px; }
    #admin-legacy-tabs .tracking-shipment-status { background:var(--vs-admin-surface-soft); border-color:var(--vs-admin-border); }
    #admin-legacy-tabs .tracking-shipment-state { border-radius:8px; padding:11px 13px; background:var(--vs-admin-success-bg); color:var(--vs-admin-success)!important; }
    #admin-legacy-tabs .tracking-shipment-actions { display:flex; flex-wrap:wrap; gap:10px; }
    #admin-legacy-tabs .tracking-admin-timeline ol { display:grid; grid-template-columns:repeat(auto-fit,minmax(145px,1fr)); gap:10px; margin:0; padding:0; list-style:none; }
    #admin-legacy-tabs .tracking-admin-timeline li { min-width:0; border:1px solid var(--vs-admin-border); border-left:3px solid var(--vs-admin-primary); border-radius:7px; padding:10px 11px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font-size:12px; }
    #admin-legacy-tabs .tracking-admin-timeline li strong,
    #admin-legacy-tabs .tracking-admin-timeline li time { display:block; }
    #admin-legacy-tabs .tracking-admin-timeline li strong { margin-bottom:5px; color:var(--vs-admin-primary); }
    #admin-legacy-tabs .tracking-admin-timeline li time { color:var(--vs-admin-muted); font-size:11px; line-height:1.4; }
    #admin-legacy-tabs #tracking-order-message,
    #admin-legacy-tabs #tracking-shipment-message { margin:0; color:var(--vs-admin-danger); font-size:12px; }
    #admin-legacy-tabs .tracking-admin-dialog form>button.orders-button { justify-self:start; min-height:40px; }
    #admin-legacy-tabs .tracking-admin-dialog footer { grid-column:1/-1; display:flex; justify-content:flex-end; gap:10px; margin:0; border-top:1px solid var(--vs-admin-border); padding-top:16px; }
    #admin-legacy-tabs .tracking-admin-dialog footer button { min-height:40px; padding:0 14px; }
    @media(max-width:720px) {
      #admin-legacy-tabs .tracking-admin-card { padding:0; }
      #admin-legacy-tabs .tracking-admin-filters { grid-template-columns:1fr; gap:12px; }
      #admin-legacy-tabs .tracking-admin-filters button { justify-self:start; }
      #admin-legacy-tabs dialog.tracking-admin-dialog { width:calc(100vw - 20px); max-height:94dvh; border-radius:14px; }
      #admin-legacy-tabs .tracking-admin-dialog form { grid-template-columns:1fr; gap:14px; padding:0 17px 17px; }
      #admin-legacy-tabs .tracking-admin-dialog form>header { margin:0 -17px; padding:17px; }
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
      #admin-legacy-tabs .tracking-admin-block { grid-template-columns:1fr; }
      #admin-legacy-tabs .tracking-admin-timeline ol { grid-template-columns:1fr 1fr; }
    }
    @media(max-width:420px) {
      #admin-legacy-tabs .tracking-admin-timeline ol { grid-template-columns:1fr; }
      #admin-legacy-tabs .tracking-admin-dialog footer { justify-content:stretch; }
      #admin-legacy-tabs .tracking-admin-dialog footer button { flex:1; }
    }
  `;
}
