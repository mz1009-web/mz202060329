const fs = require('fs');
const path = require('path');

// 需要修复的文件
const files = [
  'music.html',
  'hiking.html', 
  'album.html',
  'documents.html',
  'guestbook.html'
];

// 新的 8 列导航栏（不含简历和作品集）
const newNavHTML = `  <!-- 底部固定导航栏 - 8 列（不含简历作品集） -->
  <nav class="fixed bottom-0 left-0 right-0 bottom-nav z-40">
    <div class="max-w-7xl mx-auto px-2">
      <div class="grid grid-cols-8 gap-1" id="navContainer">
        <a href="/" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-home"></i><span class="hidden md:inline ml-1">首页</span>
        </a>
        <a href="/schedule" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-calendar"></i><span class="hidden md:inline ml-1">日程</span>
        </a>
        <a href="/moments" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-comment"></i><span class="hidden md:inline ml-1">动态</span>
        </a>
        <a href="/music" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-music"></i><span class="hidden md:inline ml-1">音乐</span>
        </a>
        <a href="/hiking" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-hiking"></i><span class="hidden md:inline ml-1">徒步</span>
        </a>
        <a href="/album" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-image"></i><span class="hidden md:inline ml-1">相册</span>
        </a>
        <a href="/documents" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-file"></i><span class="hidden md:inline ml-1">文档</span>
        </a>
        <a href="/guestbook" class="nav-item py-3 text-center text-gray-600 dark:text-gray-300">
          <i class="fas fa-book"></i><span class="hidden md:inline ml-1">留言板</span>
        </a>
      </div>
    </div>
  </nav>`;

files.forEach(file => {
  const filePath = path.join(__dirname, '..', 'public', file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`文件不存在：${file}`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // 替换导航栏
  const navRegex = /<nav class="fixed bottom-0.*?<\/nav>/s;
  if (navRegex.test(content)) {
    content = content.replace(navRegex, newNavHTML);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ 已修复：${file}`);
  } else {
    console.log(`✗ 未找到导航栏：${file}`);
  }
});

console.log('\n批量修复完成！');
