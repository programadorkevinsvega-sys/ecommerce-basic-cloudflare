import { describe, expect, it } from 'vitest';
import { renderOrderTrackingAdminSection } from '../src/bff/views/admin/renderOrderTrackingAdminSection.js';
import { renderOrderTrackingAdminScript } from '../src/bff/views/admin/renderOrderTrackingAdminScript.js';
import { renderOrderTrackingAdminCss } from '../src/bff/views/admin/renderOrderTrackingAdminCss.js';

describe('order tracking admin interface', () => {
  it('renders tracking workflow controls and valid client script', () => {
    const section = renderOrderTrackingAdminSection();
    expect(section).toContain('data-shipping-panel="tracking"');
    expect(section).toContain('tracking-edit-timeline');
    expect(section).toContain('tracking-edit-url');
    expect(section).toContain('Estado del pedido');
    expect(section).toContain('Guía y estado del envío');
    expect(section).toContain('tracking-shipment-status');
    expect(section).toContain('Guardar datos de guía');
    expect(renderOrderTrackingAdminScript()).toContain('/api/v1/admin/shipping/mipaquete/orders/');
    expect(renderOrderTrackingAdminScript()).toContain('Pendiente de confirmación');
    expect(renderOrderTrackingAdminCss()).toContain('width:min(980px,calc(100vw - 40px))');
    expect(renderOrderTrackingAdminCss()).toContain('background:var(--vs-admin-surface)!important; color:var(--vs-admin-ink)!important');
    expect(renderOrderTrackingAdminCss()).toContain('var(--vs-admin-border)');
    expect(section).toContain('class="orders-heading"');
    expect(section).toContain('class="orders-filters tracking-admin-filters"');
    expect(section).toContain('class="orders-button orders-button--primary"');
    expect(() => new Function(renderOrderTrackingAdminScript())).not.toThrow();
  });
});
