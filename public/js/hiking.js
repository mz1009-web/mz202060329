/**
 * 徒步页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  loadHiking();
  document.getElementById('hikingDate').value = new Date().toISOString().split('T')[0];
});

async function loadHiking() {
  try {
    const response = await fetch('/api/hiking');
    const data = await response.json();
    renderHiking(data.data || []);
  } catch (error) {
    console.error('加载徒步记录失败:', error);
  }
}

function renderHiking(records) {
  const container = document.getElementById('hikingList');
  if (!container) return;

  if (records.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center col-span-full py-8">暂无徒步记录</p>';
    return;
  }

  const html = records.map(record => {
    const date = new Date(record.date).toLocaleDateString('zh-CN');
    const imageHtml = record.images && record.images.length > 0
      ? `<img src="${record.images[0]}" class="w-full h-48 object-cover rounded-t-lg">`
      : '<div class="w-full h-48 bg-gradient-to-br from-primary to-secondary rounded-t-lg flex items-center justify-center"><i class="fas fa-hiking text-6xl text-white"></i></div>';

    return `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
        ${imageHtml}
        <div class="p-4">
          <h3 class="font-bold text-lg text-gray-800 dark:text-white mb-2">${record.title}</h3>
          <div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
            <i class="fas fa-map-marker-alt mr-2"></i>
            <span>${record.location || '未知地点'}</span>
            <span class="mx-2">·</span>
            <span>${date}</span>
          </div>
          <p class="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">${record.description || ''}</p>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

document.getElementById('hikingForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!AppState.isAuthenticated) {
    alert('请先登录');
    openModal('login');
    return;
  }

  const title = document.getElementById('hikingTitle').value;
  const location = document.getElementById('hikingLocation').value;
  const date = document.getElementById('hikingDate').value;
  const description = document.getElementById('hikingDescription').value;
  const imagesInput = document.getElementById('hikingImages');
  
  const formData = new FormData();
  formData.append('title', title);
  formData.append('location', location);
  formData.append('date', date);
  formData.append('description', description);
  
  for (let i = 0; i < imagesInput.files.length; i++) {
    formData.append('images', imagesInput.files[i]);
  }

  try {
    const response = await fetch('/api/hiking', {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      alert('记录添加成功！');
      closeModal('hiking');
      loadHiking();
      document.getElementById('hikingForm').reset();
    } else {
      alert('添加失败');
    }
  } catch (error) {
    console.error('添加失败:', error);
    alert('添加失败');
  }
});
