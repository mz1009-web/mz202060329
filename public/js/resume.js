/**
 * 简历页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  checkAccess();
});

function checkAccess() {
  if (AppState.isAuthenticated) {
    document.getElementById('loginRequired').classList.add('hidden');
    document.getElementById('resumeContent').classList.remove('hidden');
  } else {
    document.getElementById('loginRequired').classList.remove('hidden');
    document.getElementById('resumeContent').classList.add('hidden');
  }
}

// 监听认证状态变化
const observer = new MutationObserver(() => {
  checkAccess();
});

observer.observe(document.body, {
  attributes: true,
  attributeFilter: ['class']
});
