import { describe, expect, it } from 'vitest';
import { Inbox, Plus, Printer, Search, X } from 'lucide-static';
import type { CarrierIntegrationConfigDto, DivipolaLocationDto, ShippingZoneDto } from '../src/bff/gateways/shipping/ShippingGateway.js';
import { renderAdminIcon } from '../src/bff/views/admin/renderAdminIcon.js';
import { renderAdminOrdersCss } from '../src/bff/views/admin/renderAdminOrdersCss.js';
import { renderAdminModuleDesignSystemCss } from '../src/bff/views/admin/renderAdminModuleDesignSystemCss.js';
import { renderShippingInvoicesDashboardCss } from '../src/bff/views/admin/renderShippingInvoicesDashboardCss.js';
import { renderOrderTrackingAdminCss } from '../src/bff/views/admin/renderOrderTrackingAdminCss.js';
import { renderShippingManagementSection } from '../src/bff/views/admin/renderShippingManagementSection.js';
import { renderShippingPackagesSection } from '../src/bff/views/admin/renderShippingPackagesSection.js';
import { renderShippingLabelsAdminSection } from '../src/bff/views/admin/renderShippingLabelsAdminSection.js';
import { renderShippingLocationRows } from '../src/bff/views/admin/renderShippingLocationRows.js';
import { renderOrderTrackingAdminSection } from '../src/bff/views/admin/renderOrderTrackingAdminSection.js';
import { renderShippingFormsScript } from '../src/bff/views/admin/renderShippingFormsScript.js';
import { renderShippingDirectoryScript } from '../src/bff/views/admin/renderShippingDirectoryScript.js';
import { renderMiPaqueteConfigScript } from '../src/bff/views/admin/renderMiPaqueteConfigScript.js';
import { renderOrderTrackingAdminScript } from '../src/bff/views/admin/renderOrderTrackingAdminScript.js';

const zone: ShippingZoneDto = {
  id: 'zone-medellin',
  name: 'Medellín',
  type: 'city',
  priceInCents: 900000,
  minEstimatedDays: 1,
  maxEstimatedDays: 2,
  allowsCashOnDelivery: true,
  isActive: true,
  locations: ['05001'],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

const location: DivipolaLocationDto = {
  daneCode: '05001',
  department: 'Antioquia',
  municipality: 'Medellín',
  type: 'municipality',
  fullName: 'Medellín (Antioquia)',
};

const carrierConfig: CarrierIntegrationConfigDto = {
  enabled: false,
  originDaneCode: '05001',
  packageWidthCm: null,
  packageLengthCm: null,
  packageHeightCm: null,
  packageWeightKg: null,
  declaredValueMode: 'sale_value',
  cashOnDeliveryPaymentType: 101,
  requestPickup: false,
  selectionCriterion: 'price',
  packageProfiles: [{
    id: 'package-default',
    name: 'Caja estándar',
    innerWidthCm: 20,
    innerLengthCm: 25,
    innerHeightCm: 15,
    outerWidthCm: 22,
    outerLengthCm: 27,
    outerHeightCm: 17,
    tareWeightGrams: 120,
    maxWeightGrams: 5000,
    singleUnitProductIds: [],
    isActive: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  }],
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('admin shipping presentation', () => {
  const shipping = () => renderShippingManagementSection([zone], [location], carrierConfig);
  const packages = () => renderShippingPackagesSection(carrierConfig);
  const labels = () => renderShippingLabelsAdminSection();
  const tracking = () => renderOrderTrackingAdminSection();

  it('uses the shared Orders heading and card hierarchy across every shipping workspace', () => {
    const html = [shipping(), packages(), labels(), tracking()].join('');
    expect(html).toContain('class="shipping-screen orders-screen"');
    expect(html).toContain('id="shipping-title">Envíos y cobertura</h1>');
    expect(html).toContain('<h1>Municipios DANE</h1>');
    expect(html).toContain('id="shipping-carriers-title">Transportadoras</h1>');
    expect(html).toContain('<h1>Empaques</h1>');
    const packagePage = packages();
    expect(packagePage).toContain('class="orders-heading shipping-package-page-heading"');
    expect(packagePage).toContain('class="card orders-card shipping-package-page-card"');
    expect(packagePage).toContain('class="shipping-table orders-table"');
    expect(packagePage).toContain('<th scope="col">Empaque</th>');
    expect(packagePage).toContain('data-label="Empaque"');
    expect(packagePage).toContain('data-label="Acciones"');
    expect(packagePage).toContain('class="orders-badge orders-badge--success"');
    expect(packagePage).not.toContain('shipping-badge');
    const emptyPackagePage = renderShippingPackagesSection({ ...carrierConfig, packageProfiles: [] });
    expect(emptyPackagePage).toContain('class="orders-empty"');
    expect(packagePage).toContain('aria-labelledby="mp-package-title"');
    expect(html).toContain('id="order-tracking-admin-title">Seguimiento de pedidos</h1>');
    const trackingPage = tracking();
    expect(trackingPage).toContain('class="orders-table tracking-admin-table"');
    expect(trackingPage).toContain('<th scope="col">Pedido / Cliente</th>');
    expect(trackingPage).toContain('class="orders-empty tracking-admin-empty"');
    expect(trackingPage).toContain('class="orders-page-button"');
    expect(trackingPage).not.toContain('shipping-table');
    expect(trackingPage).not.toContain('shipping-badge');
    expect(html).toContain('id="shipping-labels-title">Imprimir guías</h1>');
    const printLabelsPage = labels();
    expect(printLabelsPage).toContain('class="shipping-labels-screen"');
    expect(printLabelsPage).toContain('class="orders-table shipping-labels-table"');
    expect(printLabelsPage).toContain('<th scope="col">Transportadora</th>');
    expect(printLabelsPage).toContain('<th scope="col">Destinatario</th>');
    expect(printLabelsPage).toContain('class="orders-page-button"');
    expect(printLabelsPage).toContain('id="shipment-label-count"');
    expect(printLabelsPage).toContain('id="local-label-count"');
    expect(printLabelsPage).not.toContain('class="shipping-table"');
    expect(printLabelsPage).not.toContain('admin-page-button');
    expect(html).toContain('class="orders-card');
    expect(html).toContain('class="orders-card-heading"');
    const carrierPanel = shipping().split('data-shipping-panel="carriers"')[1]?.split('data-shipping-panel="packages"')[0] || '';
    expect(carrierPanel).toContain('class="orders-heading"');
    expect(carrierPanel).toContain('id="shipping-carriers-title">Transportadoras</h1>');
    expect(carrierPanel).not.toContain('shipping-carrier-group-heading');
    expect(carrierPanel).toContain('class="card orders-card shipping-carrier-config-card"');
    expect(carrierPanel).toContain('class="orders-card-heading"');
    expect(carrierPanel).toContain('id="mipaquete-config-form"');
    expect(html).toContain('class="orders-section-kicker"');
    expect(html).toContain('class="orders-result-count"');
    const municipalities = shipping();
    expect(municipalities).toContain('class="shipping-table orders-table"');
    expect(municipalities).toContain('class="orders-page-button"');
    expect(municipalities).toContain('<th scope="col">Municipio</th>');
    expect(municipalities).toContain('data-label="Municipio"');
    expect(municipalities).toContain('class="orders-badge orders-badge--success"');
    const municipalityPanel = municipalities.split('data-shipping-panel="locations"')[1]?.split('data-shipping-panel="print-labels"')[0] || '';
    expect(municipalityPanel).not.toContain('class="admin-page-button" type="button" data-page-direction');
    expect(html).not.toContain('class="shipping-heading"');
  });

  it('uses shared primary, secondary and danger buttons in static and dynamic shipping rows', () => {
    const html = [shipping(), packages(), labels(), tracking()].join('');
    const dynamicScripts = [
      renderShippingDirectoryScript(),
      renderMiPaqueteConfigScript(),
      renderOrderTrackingAdminScript(),
    ].join('');
    expect(html).toContain('class="orders-button orders-button--primary"');
    expect(html).toContain('class="orders-button orders-button--secondary orders-button--compact"');
    expect(html).toContain('class="orders-button orders-button--danger orders-button--compact"');
    expect(html).not.toMatch(/class="(?:shipping-action|btn-primary|shipping-cancel-button)(?:\s|")/);
    expect(dynamicScripts).toContain('orders-button orders-button--secondary orders-button--compact');
    expect(dynamicScripts).not.toContain('orders-button orders-button--primary orders-button--compact');
    expect(dynamicScripts).not.toContain('class="shipping-action');
    expect(dynamicScripts).toContain('data-label="Municipio"');
    expect(dynamicScripts).toContain('data-label="Acciones"');
    const trackingScript = renderOrderTrackingAdminScript();
    expect(trackingScript).toContain('data-label="Transportadora"');
    expect(trackingScript).toContain('data-label="Destinatario"');
    expect(trackingScript).toContain('class="orders-empty shipping-labels-empty"');
    expect(trackingScript).toContain('class="orders-empty error shipping-labels-empty"');
    expect(trackingScript).not.toContain('class="shipping-empty"');
    const packageRows = packages().split('<tr data-package-row="package-default">')[1]?.split('</tr>')[0] || '';
    expect((packageRows.match(/orders-button--compact/g) || [])).toHaveLength(4);
    expect(packageRows).toContain('data-label="Dimensiones internas"');
    expect(packageRows).toContain('data-label="Dimensiones externas"');
    const packageScript = renderMiPaqueteConfigScript();
    expect(packageScript).toContain('data-label="Peso tara / máximo"');
    expect(packageScript).toContain('data-label="Acciones"');
    expect(packageScript).toContain("orders-badge ' + (item.isActive ? 'orders-badge--success' : 'orders-badge--neutral')");
    expect(packageScript).toContain('orders-badge--neutral');
    expect(packageScript).toContain('class="orders-empty error"');
    expect((packageScript.match(/data-package-action=/g) || [])).toHaveLength(4);
    const municipalityRows = renderShippingLocationRows([location], [zone]);
    expect((municipalityRows.match(/orders-button--compact/g) || [])).toHaveLength(3);
    expect(municipalityRows).toContain('class="shipping-row-actions"');
    expect(dynamicScripts).toContain('orders-badge orders-badge--success');
  });

  it('renders only Lucide Static icons through the shared icon helper', () => {
    const html = [shipping(), packages(), labels(), tracking()].join('');
    for (const icon of [Inbox, Plus, Printer, Search, X]) {
      expect(html).toContain(renderAdminIcon(icon));
    }
    expect(html).not.toMatch(/<svg(?! aria-hidden="true" focusable="false")/);
    expect(html).not.toContain('>🔍<');
    expect(html).not.toContain('>📦<');
  });

  it('keeps a single typography, color and sizing contract for shipping', () => {
    const ordersCss = renderAdminOrdersCss();
    const moduleCss = renderAdminModuleDesignSystemCss();
    const shippingCss = renderShippingInvoicesDashboardCss();
    const trackingCss = renderOrderTrackingAdminCss();
    expect(ordersCss).toContain('--vs-admin-font-sans:system-ui,-apple-system,BlinkMacSystemFont');
    expect(ordersCss).toContain('--vs-admin-font-mono:ui-monospace,SFMono-Regular');
    expect(ordersCss).toContain('.orders-heading h1 { margin:0; font-size:30px;');
    expect(ordersCss).toContain('.orders-button { display:inline-flex; min-height:40px;');
    expect(ordersCss).toContain('.orders-button svg { width:16px; height:16px; flex:none; }');
    expect(ordersCss).toContain('.orders-button--danger');
    expect(ordersCss).toContain('.orders-button--compact { min-height:34px;');
    expect(moduleCss).toContain('font-size:27px!important');
    expect(moduleCss).toContain('font-size:25px!important');
    expect(moduleCss).toContain(':is(.card:not(.orders-card),.inventory-card');
    expect(moduleCss).toContain('#admin-legacy-tabs:not(.orders-mode) table:not(.orders-table) th');
    expect(moduleCss).toContain('#admin-legacy-tabs:not(.orders-mode) table:not(.orders-table) td');
    expect(moduleCss).not.toContain('#admin-legacy-tabs:not(.orders-mode) table th {');
    expect(moduleCss).not.toContain('#admin-legacy-tabs:not(.orders-mode) table td {');
    expect(moduleCss).toContain('.shipping-row-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(moduleCss).toContain('#admin-legacy-tabs:not(.orders-mode) .shipping-screen [data-shipping-panel="locations"] .shipping-row-actions { display:grid; width:100%; min-width:0; grid-template-columns:repeat(3,minmax(0,1fr));');
    expect(moduleCss).toContain('.shipping-row-actions > .orders-button { box-sizing:border-box; width:100%; min-width:0; min-height:34px;');
    expect(moduleCss).toContain('.shipping-actions { min-width:170px; }');
    expect(shippingCss).not.toContain('.shipping-heading h1');
    expect(shippingCss).not.toContain('.shipping-action {');
    expect(shippingCss).toContain('.shipping-table:not(.orders-table)');
    expect(shippingCss).toContain('.shipping-package-page-card { width:100%; max-width:none; margin:0; padding:0; }');
    expect(shippingCss).toContain('.shipping-package-page-card .orders-table { min-width:1180px; }');
    expect(shippingCss).toContain('.shipping-package-page-card .shipping-row-actions { display:grid; width:100%; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(shippingCss).toContain('.shipping-package-page-card .shipping-row-actions>.orders-button { box-sizing:border-box; width:100%; min-width:0; justify-content:center; }');
    expect(shippingCss).toContain('.shipping-labels-screen .shipping-labels-table { min-width:760px; }');
    expect(shippingCss).toContain('.shipping-labels-screen .shipping-row-actions { display:grid; width:100%; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(shippingCss).toContain('.shipping-labels-screen .shipping-labels-card .orders-card-heading { align-items:center; flex-direction:row; flex-wrap:wrap;');
    expect(shippingCss).toContain('.shipping-package-dialog .shipping-package-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(shippingCss).toContain('.shipping-package-dialog .shipping-package-grid input,.shipping-package-dialog .shipping-package-grid select');
    expect(shippingCss).not.toContain('border-radius:7px; padding:8px 11px; background:var(--vs-admin-surface); color:var(--vs-admin-ink); font:inherit; font-size:12px;');
    expect(shippingCss).toContain('.shipping-package-page-card .orders-table td.orders-empty');
    expect(shippingCss).toContain('.shipping-package-page-card .orders-table { min-width:0; }');
    expect(shippingCss).toContain('.shipping-package-dialog .shipping-package-grid { grid-template-columns:minmax(0,1fr); gap:14px; }');
    expect(shippingCss).toContain('.shipping-carrier-config-form { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(shippingCss).toContain('.shipping-carrier-config-form :is(input,select) { box-sizing:border-box; width:100%; min-width:0; }');
    expect(shippingCss).toContain('.shipping-carrier-integrations { width:100%; max-width:none; }');
    expect(shippingCss).toContain('[data-shipping-panel="carriers"] .shipping-carrier-config-form { grid-template-columns:minmax(0,1fr); gap:14px; }');
    expect(shippingCss).toContain('.shipping-carrier-config-actions > .orders-button { min-width:180px; }');
    expect(shippingCss).toContain('[data-shipping-panel="carriers"] .shipping-carrier-config-actions > .orders-button { width:100%; }');
    expect(shippingCss).toContain('.shipping-locations-page-card .orders-table { min-width:760px; }');
    expect(shippingCss).toContain('@media(max-width:760px)');
    expect(shippingCss).toContain('color:var(--vs-admin-muted); font-size:12px; line-height:1.5;');
    expect(shippingCss).toContain('.shipping-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(shippingCss).toContain('.shipping-row-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(trackingCss).toContain('var(--vs-admin-ink)');
    expect(trackingCss).toContain('var(--vs-admin-border)');
    expect(trackingCss).toContain('.tracking-admin-table { min-width:900px; }');
    expect(trackingCss).toContain('.tracking-shipment-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));');
    expect(trackingCss).not.toContain('tracking-admin-dialog input:not');
    expect(trackingCss).not.toContain('tracking-admin-filters select {');
  });

  it('renders assigned municipalities with inactive local zones in the initial response', () => {
    const inactiveZone = { ...zone, isActive: false };
    const html = renderShippingLocationRows([location], [inactiveZone]);
    expect(html).toContain('Entrega local inactiva');
    expect(html).toContain('orders-badge orders-badge--warning');
    expect(html).toContain('data-label="Código DANE"');
  });

  it('preserves coverage, carrier, package, order tracking and label workflows', () => {
    const shippingForms = renderShippingFormsScript();
    const directory = renderShippingDirectoryScript();
    const packageScript = renderMiPaqueteConfigScript();
    const trackingScript = renderOrderTrackingAdminScript();
    expect(shipping()).toContain('id="newShippingZoneForm"');
    expect(shipping()).toContain('id="shippingZonesTableBody"');
    expect(shipping()).toContain('id="shippingLocationsTableBody"');
    expect(shipping()).toContain('id="mipaquete-config-form"');
    expect(packages()).toContain('id="mp-package-form"');
    expect(packages()).toContain('for="mp-package-innerWidthCm"');
    expect(packages()).toContain('id="mp-package-innerWidthCm"');
    expect(packages()).toContain('id="mp-package-active"');
    expect(labels()).toContain('id="shipment-label-body"');
    expect(labels()).toContain('id="local-label-body"');
    expect(tracking()).toContain('id="order-tracking-edit-form"');
    expect(shippingForms).toContain('/api/v1/admin/shipping/zones');
    expect(directory).toContain('/api/v1/admin/shipping/locations');
    expect(directory).toContain('/api/v1/admin/shipping/zones');
    expect(packageScript).toContain('/api/v1/admin/shipping/mipaquete/packages');
    expect(packageScript).toContain('/api/v1/admin/shipping/mipaquete/config');
    expect(packageScript).toContain('window.adminCriticalHeaders(true)');
    expect(trackingScript).toContain('/api/v1/admin/shipping/local/labels');
    expect(trackingScript).toContain('/api/v1/admin/shipping/mipaquete/labels');
    expect(trackingScript).toContain('/api/v1/admin/orders/tracking/');
    expect(trackingScript).toContain('/api/v1/admin/orders/' + "' + encodeURIComponent(orderId) + '/mipaquete");
    expect(() => new Function(shippingForms)).not.toThrow();
    expect(() => new Function(directory)).not.toThrow();
    expect(() => new Function(packageScript)).not.toThrow();
    expect(() => new Function(trackingScript)).not.toThrow();
  });
});
