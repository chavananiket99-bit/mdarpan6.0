// Shared boot for the app pages (dashboard/crm/customer-care).
// Mirrors the layout wiring that lived in src/app/App.tsx.
//
// NOTE: this static export intentionally does NOT gate pages behind the
// login flag. Each HTML file is meant to be openable directly (double-click
// or file://) and show its own content on its own — there's no real backend
// auth here, just a demo login screen, so redirecting away from a page you
// explicitly opened would be more annoying than useful.
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.body.dataset.activePage || 'Dashboard';
    window.MDarpanShell.mount(activePage);
    if (window.MDarpanPage && window.MDarpanPage.mount) window.MDarpanPage.mount();
    window.MDarpanChatbot.mount();
  });
})();
