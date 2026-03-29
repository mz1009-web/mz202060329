/**
 * 文档页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  loadDocuments();
});

async function loadDocuments() {
  try {
    const response = await fetch('/api/documents');
    const data = await response.json();
    renderDocuments(data.data || []);
  } catch (error) {
    console.error('加载文档失败:', error);
  }
}

function renderDocuments(documents) {
  const container = document.getElementById('documentsList');
  if (!container) return;

  if (documents.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center py-8">暂无文档</p>';
    return;
  }

  const html = documents.map(doc => {
    const date = new Date(doc.updated_at).toLocaleDateString('zh-CN', { year: 'numeric', month: 'short', day: 'numeric' });
    return `
      <div onclick="viewDocument('${doc.id}')" class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
        <div class="flex items-start justify-between">
          <div class="flex items-start gap-4 flex-1">
            <div class="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white flex-shrink-0">
              <i class="fas fa-file-alt text-xl"></i>
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-lg text-gray-800 dark:text-white mb-2">${doc.title}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">更新于 ${date}</p>
            </div>
          </div>
          <div class="text-gray-400">
            <i class="fas fa-chevron-right"></i>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

async function viewDocument(id) {
  try {
    const response = await fetch(`/api/documents/${id}`);
    const data = await response.json();
    
    if (data.data) {
      const doc = data.data;
      alert(`文档：${doc.title}\n\n${doc.content || '无内容'}`);
      // 可以改为打开新页面或模态框显示完整内容
    }
  } catch (error) {
    console.error('加载文档失败:', error);
    alert('加载失败');
  }
}

document.getElementById('documentForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!AppState.isAuthenticated) {
    alert('请先登录');
    openModal('login');
    return;
  }

  const title = document.getElementById('documentTitle').value;
  const content = document.getElementById('documentContent').value;

  try {
    const response = await fetch('/api/documents', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, content })
    });

    if (response.ok) {
      alert('文档创建成功！');
      closeModal('document');
      loadDocuments();
      document.getElementById('documentForm').reset();
    } else {
      alert('创建失败');
    }
  } catch (error) {
    console.error('创建失败:', error);
    alert('创建失败');
  }
});
