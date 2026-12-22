export function renderPaymentPaginationScript(): string {
  return `
    function renderPaymentPagination(key, meta) {
      const nav = document.getElementById('payments-pagination-' + key);
      if (!nav) return;
      const from = meta.total ? (meta.page - 1) * meta.pageSize + 1 : 0;
      const to = Math.min(meta.page * meta.pageSize, meta.total);
      nav.innerHTML = '<button class="orders-page-button" type="button" data-page="previous">Anterior</button><span aria-live="polite">' + from + '–' + to + ' de ' + meta.total + ' · Página ' + meta.page + '</span><button class="orders-page-button" type="button" data-page="next">Siguiente</button>';
      nav.querySelector('[data-page="previous"]').disabled = meta.page <= 1;
      nav.querySelector('[data-page="next"]').disabled = !meta.hasMore;
      nav.querySelector('[data-page="previous"]').addEventListener('click', () => loadAdminPayments({ [key]: meta.page - 1 }));
      nav.querySelector('[data-page="next"]').addEventListener('click', () => loadAdminPayments({ [key]: meta.page + 1 }));
    }
  `;
}
