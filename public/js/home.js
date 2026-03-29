/**
 * 首页专用 JavaScript
 * 处理首页数据加载和预览卡片展示
 */

// 页面加载时获取首页数据
document.addEventListener('DOMContentLoaded', () => {
  loadHomeData();
  loadSavedStatus();
});

// 加载首页所有预览数据
async function loadHomeData() {
  try {
    const response = await fetch('/api/home/data');
    const data = await response.json();
    
    // 加载各个预览卡片
    renderSchedulePreview(data.schedules);
    renderMomentsPreview(data.moments);
    renderMusicPreview(data.music);
    renderHikingPreview(data.hiking);
    renderAlbumPreview(data.album);
    renderDocumentsPreview(data.documents);
    renderCountdownPreview(data.countdowns);
  } catch (error) {
    console.error('加载首页数据失败:', error);
  }
}

// 渲染日程预览
function renderSchedulePreview(schedules) {
  const container = document.getElementById('schedulePreview');
  if (!container) return;
  
  if (!schedules || schedules.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center">暂无日程</p>';
    return;
  }
  
  const html = schedules.slice(0, 3).map(schedule => {
    const date = new Date(schedule.date);
    const dateStr = date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    const timeStr = schedule.time ? new Date(`2000-01-01T${schedule.time}`).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) : '';
    
    return `
      <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div>
          <p class="font-medium text-gray-800 dark:text-white">${schedule.title}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">${dateStr} ${timeStr}</p>
        </div>
        <span class="px-2 py-1 text-xs bg-primary text-white rounded-full">待办</span>
      </div>
    `;
  }).join('');
  
  container.innerHTML = html;
}

// 渲染动态预览
function renderMomentsPreview(moments) {
  const container = document.getElementById('momentsPreview');
  if (!container) return;
  
  if (!moments || moments.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center">暂无动态</p>';
    return;
  }
  
  const html = moments.slice(0, 2).map(moment => {
    const timeAgo = formatDate(moment.created_at);
    return `
      <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <p class="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">${moment.content || ''}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">${timeAgo}</p>
      </div>
    `;
  }).join('');
  
  container.innerHTML = html;
}

// 渲染音乐预览
function renderMusicPreview(music) {
  const container = document.getElementById('musicPreview');
  if (!container) return;
  
  if (!music || music.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center">暂无音乐</p>';
    return;
  }
  
  const track = music[0];
  const html = `
    <div class="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <div class="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center text-white">
        <i class="fas fa-music"></i>
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-medium text-gray-800 dark:text-white truncate">${track.title || '未知曲目'}</p>
        <p class="text-xs text-gray-500 dark:text-gray-400 truncate">${track.artist || '未知艺术家'}</p>
      </div>
      <button class="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
        <i class="fas fa-play text-xs"></i>
      </button>
    </div>
  `;
  
  container.innerHTML = html;
}

// 渲染徒步预览
function renderHikingPreview(hiking) {
  const container = document.getElementById('hikingPreview');
  if (!container) return;
  
  if (!hiking || hiking.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center">暂无徒步记录</p>';
    return;
  }
  
  const record = hiking[0];
  const date = new Date(record.date).toLocaleDateString('zh-CN');
  const html = `
    <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <h3 class="font-medium text-gray-800 dark:text-white">${record.title || '徒步记录'}</h3>
      <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">${record.location || '未知地点'} · ${date}</p>
      ${record.images && record.images.length > 0 ? `
        <img src="${record.images[0]}" alt="${record.title}" class="mt-2 w-full h-24 object-cover rounded-lg">
      ` : ''}
    </div>
  `;
  
  container.innerHTML = html;
}

// 渲染相册预览
function renderAlbumPreview(album) {
  const container = document.getElementById('albumPreview');
  if (!container) return;
  
  if (!album || album.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 col-span-4 text-center">暂无图片</p>';
    return;
  }
  
  const html = album.slice(0, 4).map(image => `
    <img src="${image.url}" alt="相册图片" class="w-full h-20 object-cover rounded-lg hover:opacity-75 transition-opacity cursor-pointer">
  `).join('');
  
  container.innerHTML = html;
}

// 渲染文档预览
function renderDocumentsPreview(documents) {
  const container = document.getElementById('documentsPreview');
  if (!container) return;
  
  if (!documents || documents.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center">暂无文档</p>';
    return;
  }
  
  const html = documents.slice(0, 3).map(doc => {
    const date = new Date(doc.updated_at).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    return `
      <div class="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <i class="fas fa-file-alt text-primary"></i>
        <span class="text-sm text-gray-700 dark:text-gray-300 truncate flex-1">${doc.title}</span>
        <span class="text-xs text-gray-500 dark:text-gray-400">${date}</span>
      </div>
    `;
  }).join('');
  
  container.innerHTML = html;
}

// 渲染倒计时预览
function renderCountdownPreview(countdowns) {
  // 可以在日程区域显示倒计时
  const scheduleContainer = document.getElementById('schedulePreview');
  if (!scheduleContainer || !countdowns || countdowns.length === 0) return;
  
  // 添加倒计时到日程区域
  const countdownHtml = countdowns.slice(0, 2).map(cd => {
    const target = new Date(cd.target_date);
    const now = new Date();
    const diff = target - now;
    const days = Math.floor(diff / 86400000);
    
    return `
      <div class="flex items-center justify-between p-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg">
        <div>
          <p class="font-medium">${cd.title}</p>
          <p class="text-xs opacity-90">目标：${target.toLocaleDateString('zh-CN')}</p>
        </div>
        <div class="text-right">
          <p class="text-2xl font-bold">${days}</p>
          <p class="text-xs opacity-90">天</p>
        </div>
      </div>
    `;
  }).join('');
  
  scheduleContainer.innerHTML += countdownHtml;
}

// 格式化相对时间
function formatDate(dateString) {
  if (!dateString) return '';
  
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
