/**
 * 主服务器文件 - Express + Supabase + Cloudinary
 * 铭泽的个人空间后端服务
 */

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const { createClient } = require('@supabase/supabase-js');
const config = require('./config');
const db = require('./services/database');
const storage = require('./services/storage');
const { ensureAdminUser } = require('./scripts/init-db');

const app = express();
const PORT = process.env.PORT || 3000;

// 初始化 Supabase 客户端
const supabase = createClient(
  config.services.database.supabase.url,
  config.services.database.supabase.key
);

// 中间件配置
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// 会话配置
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 小时
  }
}));

// Cloudinary 存储配置
const cloudinaryStorage = new CloudinaryStorage({
  cloudinary: storage.cloudinary,
  params: {
    folder: 'mingze-space/uploads',
    allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    transformation: [{ quality: 'auto', fetch_format: 'auto' }]
  }
});

const upload = multer({ storage: cloudinaryStorage });

// 认证中间件
const requireAuth = (req, res, next) => {
  if (req.session && req.session.isAuthenticated) {
    next();
  } else {
    res.status(401).json({ error: '需要登录' });
  }
};

// ==================== 认证路由 ====================

// 注册
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, confirmPassword } = req.body;
    
    // 验证密码
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, error: '两次输入的密码不一致' });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ success: false, error: '密码长度至少 6 位' });
    }
    
    // 检查用户名是否已存在
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('username', username)
      .single();
    
    if (existingUser) {
      return res.status(400).json({ success: false, error: '用户名已存在' });
    }
    
    // 创建用户
    const { data, error } = await supabase
      .from('users')
      .insert([{
        username,
        password, // 生产环境请使用 bcrypt 加密
        role: 'user' // 默认为普通用户
      }])
      .select()
      .single();
    
    if (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
    
    res.json({ 
      success: true, 
      message: '注册成功',
      user: { id: data.id, username: data.username, role: data.role }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, error: '服务器错误' });
  }
});

// 登录
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 验证用户
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();
    
    if (error || !user) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }
    
    // 验证密码
    if (user.password !== password) {
      return res.status(401).json({ success: false, error: '用户名或密码错误' });
    }
    
    // 创建会话
    req.session.isAuthenticated = true;
    req.session.user = {
      id: user.id,
      username: user.username,
      role: user.role
    };
    
    res.json({ success: true, user: req.session.user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, error: '服务器错误' });
  }
});

// 登出
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ error: '登出失败' });
    } else {
      res.json({ success: true });
    }
  });
});

// 检查登录状态
app.get('/api/auth/status', (req, res) => {
  if (req.session && req.session.isAuthenticated) {
    res.json({ authenticated: true, user: req.session.user });
  } else {
    res.json({ authenticated: false });
  }
});

// 更新用户资料
app.put('/api/user/profile', requireAuth, async (req, res) => {
  try {
    const { avatarUrl, bio, motto, status } = req.body;
    
    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        user_id: req.session.user.id,
        avatar_url: avatarUrl,
        bio: bio,
        motto: motto,
        status: status,
        updated_at: new Date().toISOString()
      })
      .select()
      .single();
    
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取用户资料
app.get('/api/user/profile/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', req.params.userId)
      .single();
    
    if (error) {
      return res.json({ success: false, data: null });
    }
    
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 日程路由 ====================

// 获取所有日程
app.get('/api/schedules', async (req, res) => {
  try {
    const result = await db.scheduleOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近日程
app.get('/api/schedules/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 3;
    const result = await db.scheduleOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 添加日程 (需要登录)
app.post('/api/schedules', requireAuth, async (req, res) => {
  try {
    const result = await db.scheduleOperations.add(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 更新日程 (需要登录)
app.put('/api/schedules/:id', requireAuth, async (req, res) => {
  try {
    const result = await db.scheduleOperations.update(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 删除日程 (需要登录)
app.delete('/api/schedules/:id', requireAuth, async (req, res) => {
  try {
    const result = await db.scheduleOperations.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 动态路由 ====================

// 获取所有动态
app.get('/api/moments', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const result = await db.momentOperations.getAll(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近动态
app.get('/api/moments/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 2;
    const result = await db.momentOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 添加动态 (需要登录)
app.post('/api/moments', requireAuth, upload.array('images', 9), async (req, res) => {
  try {
    const momentData = {
      ...req.body,
      images: req.files ? req.files.map(f => f.path) : [],
      created_at: new Date().toISOString()
    };
    const result = await db.momentOperations.add(momentData);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 删除动态 (需要登录)
app.delete('/api/moments/:id', requireAuth, async (req, res) => {
  try {
    const result = await db.momentOperations.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 音乐路由 ====================

// 获取所有音乐
app.get('/api/music', async (req, res) => {
  try {
    const result = await db.musicOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近音乐
app.get('/api/music/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 1;
    const result = await db.musicOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 徒步路由 ====================

// 获取所有徒步记录
app.get('/api/hiking', async (req, res) => {
  try {
    const result = await db.hikingOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近徒步记录
app.get('/api/hiking/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 1;
    const result = await db.hikingOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 添加徒步记录 (需要登录)
app.post('/api/hiking', requireAuth, upload.array('images', 9), async (req, res) => {
  try {
    const hikingData = {
      ...req.body,
      images: req.files ? req.files.map(f => f.path) : [],
      created_at: new Date().toISOString()
    };
    const result = await db.hikingOperations.add(hikingData);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 相册路由 ====================

// 获取所有相册图片
app.get('/api/album', async (req, res) => {
  try {
    const result = await db.albumOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近图片
app.get('/api/album/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 4;
    const result = await db.albumOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 上传图片 (需要登录)
app.post('/api/album', requireAuth, upload.array('images', 20), async (req, res) => {
  try {
    const uploads = req.files.map(file => ({
      url: file.path,
      category: req.body.category || 'album',
      created_at: new Date().toISOString()
    }));
    
    const results = await Promise.all(
      uploads.map(upload => db.albumOperations.add(upload))
    );
    
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 文档路由 ====================

// 获取所有文档
app.get('/api/documents', async (req, res) => {
  try {
    const result = await db.documentOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取最近文档
app.get('/api/documents/recent', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 3;
    const result = await db.documentOperations.getRecent(limit);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取单个文档
app.get('/api/documents/:id', async (req, res) => {
  try {
    const result = await db.documentOperations.getById(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 留言板路由 ====================

// 获取所有留言
app.get('/api/guestbook', async (req, res) => {
  try {
    const result = await db.guestbookOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 添加留言
app.post('/api/guestbook', async (req, res) => {
  try {
    const messageData = {
      ...req.body,
      created_at: new Date().toISOString()
    };
    const result = await db.guestbookOperations.add(messageData);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 删除留言 (需要登录)
app.delete('/api/guestbook/:id', requireAuth, async (req, res) => {
  try {
    const result = await db.guestbookOperations.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 倒计时路由 ====================

// 获取所有倒计时
app.get('/api/countdowns', async (req, res) => {
  try {
    const result = await db.countdownOperations.getAll();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 头像上传路由 ====================

// 上传管理员头像（保存到云端，全局可见）
app.post('/api/avatar/admin', requireAuth, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '没有上传文件' });
    }
    
    // 保存到数据库（管理员头像）
    const result = await db.userOperations.updateAvatar(req.session.user.id, req.file.path);
    
    res.json({ 
      success: true, 
      url: req.file.path,
      message: '头像上传成功'
    });
  } catch (error) {
    console.error('头像上传失败:', error);
    res.status(500).json({ error: '上传失败，请稍后重试' });
  }
});

// 获取管理员头像（全局头像）
app.get('/api/avatar/admin', async (req, res) => {
  try {
    const result = await db.userOperations.getAdminAvatar();
    res.json({ success: true, url: result.url });
  } catch (error) {
    res.json({ success: false, url: null });
  }
});

// 上传访客头像（保存到云端，个人可见）
app.post('/api/avatar/visitor', upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '没有上传文件' });
    }
    
    // 生成 visitor_id（基于 IP 或随机 ID）
    let visitorId = req.headers['x-visitor-id'];
    if (!visitorId) {
      visitorId = 'visitor_' + Math.random().toString(36).substr(2, 9);
    }
    
    // 保存访客头像到数据库
    const result = await db.userOperations.saveVisitorAvatar(visitorId, req.file.path);
    
    res.json({ 
      success: true, 
      url: req.file.path,
      visitorId,
      message: '头像上传成功'
    });
  } catch (error) {
    console.error('头像上传失败:', error);
    res.status(500).json({ error: '上传失败，请稍后重试' });
  }
});

// 获取访客头像
app.get('/api/avatar/visitor/:visitorId', async (req, res) => {
  try {
    const result = await db.userOperations.getVisitorAvatar(req.params.visitorId);
    res.json({ success: true, url: result.url || null });
  } catch (error) {
    res.json({ success: false, url: null });
  }
});

// 兼容旧版本的访客头像 API
app.get('/api/visitor/avatar', async (req, res) => {
  try {
    const visitorId = req.headers['x-visitor-id'];
    if (!visitorId) {
      return res.json({ avatarUrl: null });
    }
    const result = await db.userOperations.getVisitorAvatar(visitorId);
    res.json({ avatarUrl: result.url || null });
  } catch (error) {
    res.json({ avatarUrl: null });
  }
});

// ==================== 文件上传路由 ====================

// 通用文件上传接口
app.post('/api/upload', requireAuth, upload.array('files', 20), async (req, res) => {
  try {
    const files = req.files.map(file => ({
      url: file.path,
      filename: file.originalname,
      mimetype: file.mimetype,
      size: file.size
    }));
    res.json({ success: true, files });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 首页数据聚合路由 ====================

app.get('/api/home/data', async (req, res) => {
  try {
    const [schedules, moments, music, hiking, album, documents, countdowns] = await Promise.all([
      db.scheduleOperations.getRecent(config.previewConfig.schedule.limit),
      db.momentOperations.getRecent(config.previewConfig.moments.limit),
      db.musicOperations.getRecent(config.previewConfig.music.limit),
      db.hikingOperations.getRecent(config.previewConfig.hiking.limit),
      db.albumOperations.getRecent(config.previewConfig.album.limit),
      db.documentOperations.getRecent(config.previewConfig.documents.limit),
      db.countdownOperations.getAll()
    ]);

    res.json({
      schedules: schedules.data || [],
      moments: moments.data || [],
      music: music.data || [],
      hiking: hiking.data || [],
      album: album.data || [],
      documents: documents.data || [],
      countdowns: countdowns.data || []
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== 服务首页静态页面 ====================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/:page', (req, res) => {
  const page = req.params.page;
  const pagePath = path.join(__dirname, 'public', `${page}.html`);
  
  // 检查文件是否存在
  const fs = require('fs');
  if (fs.existsSync(pagePath)) {
    res.sendFile(pagePath);
  } else {
    res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
  }
});

// 启动服务器
app.listen(PORT, async () => {
  // 初始化数据库（确保管理员账号存在）
  await ensureAdminUser();
  
  console.log(`
═══════════════════════════════════════════════╗
║     铭泽的空间 - 服务器已启动                  ║
═══════════════════════════════════════════════╣
║  本地访问：http://localhost:${PORT}                ║
║  配置：                                       ║
║  - 数据库：Supabase                           ║
║  - 图片存储：Cloudinary                       ║
║  - 管理员账号：${config.siteConfig.admin.username}              ║
╚═══════════════════════════════════════════════╝
  `);
});

module.exports = app;
