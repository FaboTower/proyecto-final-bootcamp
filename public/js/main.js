function formatCurrency(value) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format(value || 0);
}

function renderAlert(target, message, type = 'danger') {
  if (!target) {
    return;
  }

  target.innerHTML = `
    <div class="alert alert-${type}" role="alert">
      ${message}
    </div>
  `;
}

function clearAlert(target) {
  if (target) {
    target.innerHTML = '';
  }
}

function renderProductCard(product, withCartButton = true) {
  return `
    <div class="col-sm-6 col-xl-4">
      <article class="product-card">
        <img
          src="${product.imagen_principal || 'https://placehold.co/800x800?text=Producto'}"
          alt="${product.nombre}"
        />
        <div class="product-card-body d-flex flex-column h-100">
          <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
            <span class="badge text-bg-light">${product.marca || 'Catalogo'}</span>
            ${product.destacado ? '<span class="badge text-bg-dark">Destacado</span>' : ''}
          </div>
          <h3 class="h5">${product.nombre}</h3>
          <p class="text-body-secondary small flex-grow-1">${product.descripcion_corta || 'Producto listo para demo.'}</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <span class="product-card-price">${formatCurrency(product.precio)}</span>
            <div class="d-flex gap-2">
              <a class="btn btn-sm btn-outline-dark" href="/productos/${product.slug}">Ver detalle</a>
              ${
                withCartButton
                  ? `<button class="btn btn-sm btn-accent" type="button" data-add-to-cart="${product.id}">Agregar</button>`
                  : ''
              }
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
}

async function refreshCartCount() {
  const badge = document.querySelector('[data-cart-count]');

  if (!badge || !window.authStore.isAuthenticated()) {
    if (badge) {
      badge.textContent = '0';
    }
    return;
  }

  try {
    const response = await window.api.get('/cart');
    badge.textContent = response.data.total_items || 0;
  } catch (error) {
    badge.textContent = '0';
  }
}

function syncNavbarAuth() {
  const user = window.authStore.getUser();
  const authOnlyNodes = document.querySelectorAll('.auth-user-only');
  const anonOnlyNodes = document.querySelectorAll('.auth-anon-only');
  const emailNode = document.querySelector('[data-auth-email]');

  authOnlyNodes.forEach((node) => node.classList.toggle('d-none', !user));
  anonOnlyNodes.forEach((node) => node.classList.toggle('d-none', Boolean(user)));

  if (emailNode && user) {
    emailNode.textContent = user.email;
  }
}

document.addEventListener('click', async (event) => {
  const addButton = event.target.closest('[data-add-to-cart]');
  const logoutButton = event.target.closest('[data-action="logout"]');

  if (logoutButton) {
    window.authStore.logout();
    window.location.href = '/login';
    return;
  }

  if (!addButton) {
    return;
  }

  if (!window.authStore.isAuthenticated()) {
    window.location.href = '/login';
    return;
  }

  const productId = Number(addButton.dataset.addToCart);

  try {
    addButton.disabled = true;
    addButton.textContent = 'Agregando...';
    await window.api.post('/cart/items', {
      producto_id: productId,
      cantidad: 1
    });
    await refreshCartCount();
    addButton.textContent = 'Listo';
  } catch (error) {
    addButton.textContent = 'Error';
  } finally {
    window.setTimeout(() => {
      addButton.disabled = false;
      addButton.textContent = 'Agregar';
    }, 1200);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  syncNavbarAuth();
  refreshCartCount();
});

window.ui = {
  formatCurrency,
  renderAlert,
  clearAlert,
  renderProductCard,
  refreshCartCount
};
