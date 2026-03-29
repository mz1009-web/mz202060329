/**
 * 作品集页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  checkAccess();
});

function checkAccess() {
  if (AppState.isAuthenticated) {
    document.getElementById('loginRequired').classList.add('hidden');
    document.getElementById('portfolioContent').classList.remove('hidden');
  } else {
    document.getElementById('loginRequired').classList.remove('hidden');
    document.getElementById('portfolioContent').classList.add('hidden');
  }
}
