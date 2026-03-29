/**
 * 相册页面 JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  loadAlbum();
});

async function loadAlbum() {
  try {
    const response = await fetch('/api/album');
    const data = await response.json();
    renderAlbum(data.data || []);
  } catch (error) {
    console.error('加载相册失败:', error);
  }
}

function renderAlbum(images) {
  const container = document.getElementById('albumList');
  if (!container) return;

  if (images.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center col-span-full py-8">暂无图片</p>';
    return;
  }

  const html = images.map(image => `
    <div class="relative group aspect-square overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
      <img src="${image.url}" alt="相册图片" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110">
      ${AppState.isAuthenticated ? `
        <button onclick="deleteImage('${image.id}')" class="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <i class="fas fa-trash text-sm"></i>
        </button>
      ` : ''}
    </div>
  `).join('');

  container.innerHTML = html;
}

async function deleteImage(id) {
  if (!confirm('确定删除这张图片吗？')) return;
  
  try {
    const response = await fetch(`/api/album/${id}`, { method: 'DELETE' });
    if (response.ok) {
      alert('已删除');
      loadAlbum();
    } else {
      alert('删除失败');
    }
  } catch (error) {
    console.error('删除失败:', error);
    alert('删除失败');
  }
}

document.getElementById('albumForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!AppState.isAuthenticated) {
    alert('请先登录');
    openModal('login');
    return;
  }

  const imagesInput = document.getElementById('albumImages');
  const category = document.getElementById('albumCategory').value;
  const formData = new FormData();
  
  for (let i = 0; i < imagesInput.files.length; i++) {
    formData.append('images', imagesInput.files[i]);
  }
  formData.append('category', category);

  try {
    const response = await fetch('/api/album', {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      alert('上传成功！');
      closeModal('album');
      loadAlbum();
      document.getElementById('albumForm').reset();
    } else {
      alert('上传失败');
    }
  } catch (error) {
    console.error('上传失败:', error);
    alert('上传失败');
  }
});
