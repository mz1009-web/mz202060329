/**
 * 动态页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  loadMoments();
});

async function loadMoments() {
  try {
    const response = await fetch('/api/moments');
    const data = await response.json();
    renderMoments(data.data || []);
  } catch (error) {
    console.error('加载动态失败:', error);
  }
}

function renderMoments(moments) {
  const container = document.getElementById('momentsList');
  if (!container) return;

  if (moments.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center py-8">暂无动态</p>';
    return;
  }

  const html = moments.map(moment => {
    const timeAgo = formatDate(moment.created_at);
    const imagesHtml = moment.images && moment.images.length > 0 
      ? `<div class="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">${moment.images.map(img => `<img src="${img}" class="w-full h-32 object-cover rounded-lg cursor-pointer">`).join('')}</div>`
      : '';

    return `
      <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <img src="https://ui-avatars.com/api/?name=铭泽&background=10b981&color=fff" class="w-10 h-10 rounded-full">
            <div>
              <p class="font-medium text-gray-800 dark:text-white">铭泽</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">${timeAgo}</p>
            </div>
          </div>
          ${AppState.isAuthenticated ? `
            <button onclick="deleteMoment('${moment.id}')" class="text-red-500 hover:text-red-600">
              <i class="fas fa-trash"></i>
            </button>
          ` : ''}
        </div>
        <p class="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">${moment.content || ''}</p>
        ${imagesHtml}
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

async function deleteMoment(id) {
  if (!confirm('确定删除这条动态吗？')) return;
  
  try {
    const response = await fetch(`/api/moments/${id}`, { method: 'DELETE' });
    if (response.ok) {
      alert('已删除');
      loadMoments();
    } else {
      alert('删除失败');
    }
  } catch (error) {
    console.error('删除失败:', error);
    alert('删除失败');
  }
}

// 发布动态表单处理
document.getElementById('momentForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!AppState.isAuthenticated) {
    alert('请先登录');
    openModal('login');
    return;
  }

  const content = document.getElementById('momentContent').value;
  const imagesInput = document.getElementById('momentImages');
  const formData = new FormData();
  formData.append('content', content);
  
  for (let i = 0; i < imagesInput.files.length; i++) {
    formData.append('images', imagesInput.files[i]);
  }

  try {
    const response = await fetch('/api/moments', {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      alert('发布成功！');
      closeModal('moment');
      loadMoments();
      document.getElementById('momentForm').reset();
    } else {
      alert('发布失败');
    }
  } catch (error) {
    console.error('发布失败:', error);
    alert('发布失败');
  }
});
