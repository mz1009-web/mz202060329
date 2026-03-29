/**
 * 统一配置文件
 * 集中管理所有服务配置，方便扩展和更换服务
 */

// 服务配置 - 可在此切换不同的云服务平台
const services = {
  // 数据库配置 (当前使用 Supabase)
  database: {
    provider: 'supabase', // 可扩展：'supabase', 'firebase', 'mongodb' 等
    supabase: {
      url: process.env.SUPABASE_URL,
      key: process.env.SUPABASE_KEY
    }
    // 未来可扩展其他数据库
    // firebase: { ... },
    // mongodb: { ... }
  },

  // 图片存储配置 (当前使用 Cloudinary)
  storage: {
    provider: 'cloudinary', // 可扩展：'cloudinary', 'aws-s3', 'aliyun-oss' 等
    cloudinary: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      apiSecret: process.env.CLOUDINARY_API_SECRET
    }
    // 未来可扩展其他存储
    // awsS3: { ... },
    // aliyunOSS: { ... }
  },

  // 云服务器配置 (用于部署)
  server: {
    provider: 'local', // 可扩展：'vercel', 'netlify', 'railway', 'render' 等
    port: process.env.PORT || 3000
  }
};

// 网站配置
const siteConfig = {
  name: '铭泽的空间',
  tagline: '思想纯净 做自己',
  description: '铭泽的个人空间 - 记录生活、分享感悟',
  admin: {
    username: process.env.ADMIN_USERNAME || 'mz1009',
    // 密码将在服务器端验证
  }
};

// 页面导航配置
const navigationConfig = {
  public: [
    { id: 'home', name: '首页', path: '/', icon: 'home' },
    { id: 'schedule', name: '日程', path: '/schedule', icon: 'calendar' },
    { id: 'moments', name: '动态', path: '/moments', icon: 'message' },
    { id: 'music', name: '音乐', path: '/music', icon: 'music' },
    { id: 'hiking', name: '徒步', path: '/hiking', icon: 'hiking' },
    { id: 'album', name: '相册', path: '/album', icon: 'image' },
    { id: 'documents', name: '文档', path: '/documents', icon: 'document' },
    { id: 'guestbook', name: '留言板', path: '/guestbook', icon: 'guestbook' }
  ],
  adminOnly: [
    { id: 'resume', name: '简历', path: '/resume', icon: 'resume' },
    { id: 'portfolio', name: '作品集', path: '/portfolio', icon: 'portfolio' }
  ]
};

// 预览卡片配置
const previewConfig = {
  schedule: { limit: 3 },
  moments: { limit: 2 },
  music: { limit: 1 },
  album: { limit: 4 },
  hiking: { limit: 1 },
  documents: { limit: 3 }
};

module.exports = {
  services,
  siteConfig,
  navigationConfig,
  previewConfig
};
