(function () {
  function renderFleetCard(vehicle, bookHref, bookLabel) {
    const features = vehicle.features
      .map(feature => `<li>${feature}</li>`)
      .join('');

    return `
      <article class="fleet-card reveal">
        <div class="fleet-card__img">
          <img src="${vehicle.image}" alt="${vehicle.imageAlt}">
        </div>
        <div class="fleet-card__body">
          <h3>${vehicle.name}</h3>
          <div class="fleet-card__specs">
            <span>${vehicle.passengers} Passengers</span>
            <span>${vehicle.bags} Large Bags</span>
          </div>
          <ul class="fleet-card__features">
            ${features}
          </ul>
          <div class="fleet-card__rates">
            <div><small>Hourly rate</small><strong>${formatFleetRate(vehicle.hourly)}</strong></div>
            <div><small>Daily rate</small><strong>${formatFleetRate(vehicle.daily)}</strong></div>
          </div>
          <a href="${bookHref}" class="btn btn--outline btn--block">${bookLabel}</a>
        </div>
      </article>
    `;
  }

  function initFleetGrid() {
    document.querySelectorAll('[data-fleet-grid]').forEach(grid => {
      const bookHref = grid.dataset.bookHref || 'booking.html';
      const bookLabel = grid.dataset.bookLabel || 'Book Now';
      grid.innerHTML = FLEET_VEHICLES.map(vehicle =>
        renderFleetCard(vehicle, bookHref, bookLabel)
      ).join('');
    });
  }

  function initFleetSelects() {
    document.querySelectorAll('[data-fleet-vehicle-select]').forEach(select => {
      FLEET_VEHICLES.forEach(vehicle => {
        const option = document.createElement('option');
        option.value = vehicle.id;
        option.textContent = vehicle.name;
        select.appendChild(option);
      });
    });
  }

  function initFleet() {
    initFleetGrid();
    initFleetSelects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFleet);
  } else {
    initFleet();
  }
})();
