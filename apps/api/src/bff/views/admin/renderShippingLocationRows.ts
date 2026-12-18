import { DivipolaLocationDto, ShippingZoneDto } from '../../gateways/shipping/ShippingGateway.js';

export function renderShippingLocationRows(locations: DivipolaLocationDto[], zones: ShippingZoneDto[]): string {
  const configuredLocations = locations.filter((location) => zones.some((zone) => zone.type !== 'national' && zone.locations.includes(location.daneCode)));
  if (!configuredLocations.length) return '<tr><td colspan="5" class="shipping-empty">Cargando municipios con entrega local…</td></tr>';
  return configuredLocations.map(location => {
    const localZones = zones.filter(zone => zone.type !== 'national' && zone.locations.includes(location.daneCode));
    const activeLocalZones = localZones.filter(zone => zone.isActive);
    const coverage = activeLocalZones.length
      ? `<span class="orders-badge orders-badge--success">Entrega local activa</span><small>${escapeHtml(activeLocalZones.map(zone => zone.name).join(', '))}</small>`
      : localZones.length
      ? `<span class="orders-badge orders-badge--warning">Entrega local inactiva</span><small>${escapeHtml(localZones.map(zone => zone.name).join(', '))}</small>`
      : '<span class="orders-badge orders-badge--neutral">Sin entrega local</span>';
    const editableZone = activeLocalZones[0] || localZones[0];
    const encodedZones = escapeHtml(encodeURIComponent(JSON.stringify(localZones)));
    const view = `<button class="orders-button orders-button--secondary orders-button--compact" type="button" data-shipping-action="view-location" data-code="${escapeHtml(location.daneCode)}" data-name="${escapeHtml(location.municipality)}" data-department="${escapeHtml(location.department)}" data-type="${escapeHtml(location.type)}" data-zones="${encodedZones}">Ver</button>`;
    const actions = editableZone
      ? `<button class="orders-button orders-button--secondary orders-button--compact" type="button" data-shipping-action="edit-zone" data-item="${encodeHtmlData(editableZone)}">Editar</button><button class="orders-button orders-button--danger orders-button--compact" type="button" data-shipping-action="remove-location" data-item="${encodeHtmlData(editableZone)}" data-code="${escapeHtml(location.daneCode)}">Eliminar</button>`
      : '';
    const search = `${location.municipality} ${location.department} ${location.daneCode}`.toLowerCase();
    return `<tr data-shipping-search="${escapeHtml(search)}"><td data-label="Municipio"><strong>${escapeHtml(location.municipality)}</strong></td><td data-label="Departamento">${escapeHtml(location.department)}</td><td data-label="Código DANE"><code>${escapeHtml(location.daneCode)}</code></td><td data-label="Cobertura actual">${coverage}</td><td data-label="Acciones"><div class="shipping-row-actions">${view}${actions}</div></td></tr>`;
  }).join('');
}

function encodeHtmlData(value: ShippingZoneDto): string {
  return escapeHtml(encodeURIComponent(JSON.stringify(value)));
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
