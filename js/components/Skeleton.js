/**
 * Loading splash screen controller & route skeleton placeholder.
 */

export function hideAppLoader() {
  const loader = document.getElementById('app-loader');
  if (!loader) return;
  loader.classList.add('is-hidden');
  window.setTimeout(() => {
    loader.setAttribute('aria-hidden', 'true');
  }, 340);
}

export function renderRouteSkeleton() {
  return `
    <div class="container" style="padding-block: 3rem;" aria-busy="true" aria-label="Loading section">
      <div class="skeleton-block" style="height: 280px; margin-bottom: 1.5rem;"></div>
      <div class="skeleton-block" style="height: 160px;"></div>
    </div>
  `;
}
