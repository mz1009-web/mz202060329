/**
 * 留言板页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  loadGuestbook();
});

async function loadGuestbook() {
  try {
    const response = await fetch('/api/guestbook');
    const data = await response.json();
    renderGuestbook(data.data || []);
  } catch (error) {
    console.error('加载留言失败:', error);
  }
}

function renderGuestbook(messages) {
  const container = document.getElementById('guestbookList');
  if (!container) return;

  if (messages.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center py-8">暂无留言，快来抢沙发吧！</p>';
    return;
  }

  const html = messages.map(message => {
    const date = new Date(message.created_at).toLocaleDateString('zh-CN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    
    return `
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
              ${message.name ? message.name[0].toUpperCase() : 'A'}
            </div>
            <div>
              <p class="font-medium text-gray-800 dark:text-white">${message.name || '匿名'}</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">${date}</p>
            </div>
          </div>
          ${AppState.isAuthenticated ? `
            <button onclick="deleteMessage('${message.id}')" class="text-red-500 hover:text-red-600">
              <i class="fas fa-trash"></i>
            </button>
          ` : ''}
        </div>
        <p class="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">${message.content || ''}</p>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

async function deleteMessage(id) {
  if (!confirm('确定删除这条留言吗？')) return;
  
  try {
    const response = await fetch(`/api/guestbook/${id}`, { method: 'DELETE' });
    if (response.ok) {
      alert('已删除');
      loadGuestbook();
    } else {
      alert('删除失败');
    }
  } catch (error) {
    console.error('删除失败:', error);
    alert('删除失败');
  }
}

document.getElementById('guestbookForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('guestName').value;
  const content = document.getElementById('guestMessage').value;

  try {
    const response = await fetch('/api/guestbook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, content })
    });

    if (response.ok) {
      alert('留言成功！');
      document.getElementById('guestbookForm').reset();
      loadGuestbook();
    } else {
      alert('留言失败');
    }
  } catch (error) {
    console.error('留言失败:', error);
    alert('留言失败');
  }
});
