/**
 * 音乐页面 JavaScript
 */

let allMusic = [];
let currentIndex = -1;
let isPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
  loadMusic();
});

async function loadMusic() {
  try {
    const response = await fetch('/api/music');
    const data = await response.json();
    allMusic = data.data || [];
    renderMusicList();
  } catch (error) {
    console.error('加载音乐失败:', error);
  }
}

function renderMusicList() {
  const container = document.getElementById('musicList');
  if (!container) return;

  if (allMusic.length === 0) {
    container.innerHTML = '<p class="text-gray-500 dark:text-gray-400 text-center py-8">暂无音乐</p>';
    return;
  }

  const html = allMusic.map((track, index) => `
    <div onclick="playTrack(${index})" class="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer transition-colors">
      <div class="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded flex items-center justify-center text-white">
        <i class="fas fa-music"></i>
      </div>
      <div class="flex-1">
        <p class="font-medium text-gray-800 dark:text-white">${track.title || '未知曲目'}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400">${track.artist || '未知艺术家'}</p>
      </div>
      <div class="text-gray-400">
        <i class="fas fa-play-circle"></i>
      </div>
    </div>
  `).join('');

  container.innerHTML = html;
}

function playTrack(index) {
  if (index < 0 || index >= allMusic.length) return;
  
  currentIndex = index;
  isPlaying = true;
  
  const track = allMusic[index];
  document.getElementById('currentTrack').textContent = track.title || '未知曲目';
  document.getElementById('currentArtist').textContent = track.artist || '未知艺术家';
  
  updatePlayButton();
}

function togglePlay() {
  if (currentIndex === -1 && allMusic.length > 0) {
    playTrack(0);
    return;
  }
  
  isPlaying = !isPlaying;
  updatePlayButton();
}

function prevTrack() {
  if (currentIndex > 0) {
    playTrack(currentIndex - 1);
  } else if (allMusic.length > 0) {
    playTrack(allMusic.length - 1);
  }
}

function nextTrack() {
  if (currentIndex < allMusic.length - 1) {
    playTrack(currentIndex + 1);
  } else if (allMusic.length > 0) {
    playTrack(0);
  }
}

function updatePlayButton() {
  const btn = document.getElementById('playPauseBtn');
  if (isPlaying) {
    btn.innerHTML = '<i class="fas fa-pause text-primary text-xl"></i>';
  } else {
    btn.innerHTML = '<i class="fas fa-play text-primary text-xl"></i>';
  }
}
