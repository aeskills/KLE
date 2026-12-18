/**
 * Branded 404 / Unknown Hash Route View.
 */
import { escapeHtml } from '../components/icons.js';

export async function renderNotFoundView(rootEl, config) {
  rootEl.innerHTML = `
    <div class="route-view">
      <section class="not-found">
        <div class="container">
          <div class="card not-found__card">
            <img
              src="${escapeHtml(config.brand.emblemPath)}"
              alt="${escapeHtml(config.brand.emblemAlt)}"
              width="56"
              height="56"
            />
            <p class="not-found__code">404</p>
            <h1 class="not-found__title">Page Not Found</h1>
            <p class="not-found__text">
              The route you entered is not available in the ${escapeHtml(config.brand.appName)} portal. Choose a portal view below to continue.
            </p>
            <div class="not-found__actions">
              <a href="#/student" class="btn btn--navy">Go to Student Portal</a>
              <a href="#/educator" class="btn btn--outline">Go to Educator Portal</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  return () => {};
}
