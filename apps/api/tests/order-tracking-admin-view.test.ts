import { describe, expect, it } from 'vitest';
import { renderOrderTrackingAdminSection } from '../src/bff/views/admin/renderOrderTrackingAdminSection.js';
import { renderOrderTrackingAdminScript } from '../src/bff/views/admin/renderOrderTrackingAdminScript.js';
import { renderOrderTrackingAdminCss } from '../src/bff/views/admin/renderOrderTrackingAdminCss.js';

describe('order tracking admin interface', () => {
  it('renders tracking workflow controls with the shared Orders design system', () => {
    const section = renderOrderTrackingAdminSection();
    expect(section).toContain('data-shipping-panel="tracking"');
    expect(section).toContain('tracking-edit-timeline');
    expect(section).toContain('tracking-edit-url');
    expect(section).toContain('Estado del pedido');
    expect(section).toContain('Guía y estado del envío');
    expect(section).toContain('tracking-shipment-status');
    expect(section).toContain('Guardar datos de guía');
    expect(section).toContain('class="orders-table tracking-admin-table"');
    expect(section).toContain('<th scope="col">Pedido / Cliente</th>');
    expect(section).toContain('class="orders-empty tracking-admin-empty"');
    expect(section).toContain('class="orders-page-button"');
    expect(section).not.toContain('shipping-table');
    expect(section).not.toContain('shipping-badge');
  });

  it('preserves the admin tracking and MiPaquete workflows in the client script', () => {
    const script = renderOrderTrackingAdminScript();
    expect(script).toContain('/api/v1/admin/shipping/mipaquete/orders/');
    expect(script).toContain('Pendiente de confirmación');
    expect(script).toContain('/api/v1/admin/orders/tracking?');
    expect(script).toContain('orders-badge orders-badge--');
    expect(script).toContain('data-label="Pedido / Cliente"');
    expect(script).not.toContain('shipping-badge');
    expect(() => new Function(script)).not.toThrow();
  });

  it('reuses shared form controls and keeps the tracking editor responsive', () => {
    const css = renderOrderTrackingAdminCss();
    expect(css).toContain('width:min(980px,calc(100vw - 40px))');
    expect(css).toContain('background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important');
    expect(css).toContain('var(--vs-admin-border)');
    expect(css).toContain('tracking-shipment-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(css).toContain('width:18px; height:18px');
    expect(css).not.toContain('tracking-admin-dialog input:not');
    expect(css).not.toContain('tracking-admin-filters select {');
  });
});
