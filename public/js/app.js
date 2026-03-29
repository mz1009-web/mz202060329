/**
 * 主应用 JavaScript 文件
 * 处理认证、主题切换、通用功能
 */

// 全局状态
const AppState = {
  isAuthenticated: false,
  user: null,
  darkMode: false
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  checkAuthStatus();
  initEventListeners();
  initAdminNavItems(); // 初始化管理员导航项
});

// 初始化管理员导航项（页面加载时）
function initAdminNavItems() {
  // 延迟执行，确保 DOM 已加载
  setTimeout(() => {
    updateAdminNavItems();
  }, 100);
}

// 初始化主题
function initTheme() {
  const isDark = localStorage.getItem('darkMode') === 'true';
  AppState.darkMode = isDark;
  if (isDark) {
    document.documentElement.classList.add('dark');
  }
}

// 切换主题
function toggleTheme() {
  AppState.darkMode = !AppState.darkMode;
  if (AppState.darkMode) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('darkMode', 'true');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('darkMode', 'false');
  }
}

// 检查认证状态
async function checkAuthStatus() {
  try {
    const response = await fetch('/api/auth/status');
    const data = await response.json();
    
    AppState.isAuthenticated = data.authenticated;
    AppState.user = data.user || null;
    
    updateUIForAuth();
  } catch (error) {
    console.error('检查登录状态失败:', error);
  }
}

// 更新 UI 以反映认证状态
function updateUIForAuth() {
  const avatarBtn = document.getElementById('avatarBtn');
  if (avatarBtn) {
    if (AppState.isAuthenticated) {
      // 已登录 - 显示用户头像
      avatarBtn.innerHTML = `<img src="https://ui-avatars.com/api/?name=${AppState.user.username}&background=10b981&color=fff" alt="头像" class="w-full h-full object-cover">`;
      avatarBtn.title = `${AppState.user.username} - 点击退出`;
      avatarBtn.onclick = logout;
    } else {
      // 未登录 - 显示访客头像，点击登录
      avatarBtn.innerHTML = `<img src="https://ui-avatars.com/api/?name=访客&background=random" alt="头像" class="w-full h-full object-cover">`;
      avatarBtn.title = '访客 - 点击登录';
      avatarBtn.onclick = () => openModal('login');
    }
  }
  
  // 更新管理员专属导航项显示状态
  updateAdminNavItems();
}

// 更新管理员专属导航项
function updateAdminNavItems() {
  const resumeNav = document.getElementById('resumeNav');
  const portfolioNav = document.getElementById('portfolioNav');
  const navContainer = document.getElementById('navContainer');
  
  if (navContainer) {
    if (AppState.isAuthenticated && AppState.user && AppState.user.role === 'admin') {
      // 管理员登录 - 显示简历和作品集
      if (resumeNav) resumeNav.classList.remove('hidden');
      if (portfolioNav) portfolioNav.classList.remove('hidden');
      // 调整网格为 10 列
      navContainer.classList.remove('grid-cols-8');
      navContainer.classList.add('grid-cols-10');
    } else {
      // 访客 - 隐藏简历和作品集
      if (resumeNav) resumeNav.classList.add('hidden');
      if (portfolioNav) portfolioNav.classList.add('hidden');
      // 调整网格为 8 列
      navContainer.classList.remove('grid-cols-10');
      navContainer.classList.add('grid-cols-8');
    }
  }
}

// 初始化事件监听器
function initEventListeners() {
  // 加号按钮
  const addBtn = document.getElementById('addBtn');
  const addDropdown = document.getElementById('addDropdown');
  if (addBtn && addDropdown) {
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      addDropdown.classList.toggle('hidden');
      if (document.getElementById('settingsDropdown')) {
        document.getElementById('settingsDropdown').classList.add('hidden');
      }
    });
  }

  // 设置按钮
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsDropdown = document.getElementById('settingsDropdown');
  if (settingsBtn && settingsDropdown) {
    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      settingsDropdown.classList.toggle('hidden');
      if (addDropdown) addDropdown.classList.add('hidden');
    });
  }

  // 主题切换
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      toggleTheme();
      const icon = themeToggle.querySelector('i');
      if (AppState.darkMode) {
        icon.className = 'fas fa-sun mr-2';
        themeToggle.innerHTML = '<i class="fas fa-sun mr-2"></i> 切换浅色模式';
      } else {
        icon.className = 'fas fa-moon mr-2';
        themeToggle.innerHTML = '<i class="fas fa-moon mr-2"></i> 切换深色模式';
      }
    });
  }

  // 点击其他地方关闭下拉菜单
  document.addEventListener('click', () => {
    if (addDropdown) addDropdown.classList.add('hidden');
    if (settingsDropdown) settingsDropdown.classList.add('hidden');
  });

  // 登录表单
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // 注册表单
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }

  // 密码显示/隐藏切换
  const togglePasswordBtn = document.getElementById('togglePassword');
  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
  }
}

// 切换密码显示/隐藏
function togglePasswordVisibility() {
  const passwordInput = document.getElementById('password');
  const toggleIcon = document.querySelector('#togglePassword i');
  
  if (!passwordInput || !toggleIcon) return;
  
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleIcon.className = 'fas fa-eye-slash';
  } else {
    passwordInput.type = 'password';
    toggleIcon.className = 'fas fa-eye';
  }
}

// 处理登录
async function handleLogin(e) {
  e.preventDefault();
  
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      AppState.isAuthenticated = true;
      AppState.user = data.user;
      
      // 保存到 localStorage
      localStorage.setItem('user', JSON.stringify(data.user));
      
      updateUIForAuth();
      closeModal('login');
      alert('登录成功！');
      
      // 重新加载页面数据
      if (typeof loadSavedTexts === 'function') {
        loadSavedTexts();
      }
    } else {
      alert(data.error || '登录失败');
    }
  } catch (error) {
    console.error('登录失败:', error);
    alert('登录失败，请稍后重试');
  }
}

// 处理注册
async function handleRegister(e) {
  e.preventDefault();
  
  const username = document.getElementById('registerUsername').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  // 验证
  if (password !== confirmPassword) {
    alert('两次输入的密码不一致');
    return;
  }
  
  if (password.length < 6) {
    alert('密码长度至少 6 位');
    return;
  }
  
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password, confirmPassword })
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert('注册成功！请登录');
      showLogin();
    } else {
      alert(data.error || '注册失败');
    }
  } catch (error) {
    console.error('注册失败:', error);
    alert('注册失败，请稍后重试');
  }
}

// 登出
async function logout() {
  if (!confirm('确定要退出登录吗？')) return;
  
  try {
    await fetch('/api/auth/logout', { method: 'POST' });
    AppState.isAuthenticated = false;
    AppState.user = null;
    updateUIForAuth();
    alert('已退出登录');
  } catch (error) {
    console.error('登出失败:', error);
  }
}

// 打开模态框
function openModal(type) {
  const modal = document.getElementById(`${type}Modal`);
  if (modal) {
    modal.classList.remove('hidden');
  }
  
  // 关闭下拉菜单
  document.getElementById('addDropdown').classList.add('hidden');
  document.getElementById('settingsDropdown').classList.add('hidden');
}

// 关闭模态框
function closeModal(type) {
  const modal = document.getElementById(`${type}Modal`);
  if (modal) {
    modal.classList.add('hidden');
  }
}

// 更新状态
function updateStatus() {
  const newStatus = prompt('你最近在做什么？');
  if (newStatus) {
    const statusEl = document.getElementById('currentStatus');
    if (statusEl) {
      statusEl.innerHTML = `
        <p class="text-gray-600 dark:text-gray-300">${newStatus}</p>
        <button class="text-sm text-primary hover:underline" onclick="updateStatus()">更新状态</button>
      `;
      // 可以保存到 localStorage 或数据库
      localStorage.setItem('currentStatus', newStatus);
    }
  }
}

// 加载保存的状态
function loadSavedStatus() {
  const savedStatus = localStorage.getItem('currentStatus');
  if (savedStatus) {
    const statusEl = document.getElementById('currentStatus');
    if (statusEl) {
      statusEl.innerHTML = `
        <p class="text-gray-600 dark:text-gray-300">${savedStatus}</p>
        <button class="text-sm text-primary hover:underline" onclick="updateStatus()">更新状态</button>
      `;
    }
  }
}

// API 请求辅助函数
async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '请求失败');
  }
  
  return response.json();
}

// 格式化日期
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  
  return date.toLocaleDateString('zh-CN');
}

// 格式化时间（精确到分钟）
function formatTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

// 计算倒计时
function calculateCountdown(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);
  const diff = target - now;
  
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  
  return { days, hours, minutes, seconds, expired: false };
}
