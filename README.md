# 铭泽的空间 - 个人网站

一个现代化、功能齐全的个人网站，使用 HTML5 + CSS3 + JavaScript + Tailwind CSS 构建前端，Node.js + Express 作为后端，Supabase 作为数据库，Cloudinary 作为图片存储服务。

## ✨ 功能特性

### 首页
- 个人头像、用户名和个性标语展示
- 个人简介和最近喜欢的话
- 预览卡片：日程、动态、音乐、徒步、相册、文档
- 响应式底部导航栏

### 日程管理
- 大型月视图日历
- 添加、编辑、删除日程
- 今日待办事项
- 重要事件倒计时

### 动态分享
- 发布文字和图片动态
- 时间线展示
- 支持多图上传

### 音乐播放
- 网页音乐播放器
- 歌曲列表管理
- 播放控制（播放/暂停/上/下一曲）

### 徒步记录
- 卡片式展示徒步记录
- 包含标题、地点、日期、描述和图片
- 图片通过 Cloudinary 存储

### 相册管理
- 网格样式展示图片
- 支持分类查看
- 图片上传和删除

### 文档笔记
- 文档列表展示
- 创建和编辑文档
- 支持富文本内容

### 留言板
- 匿名留言功能
- 留言展示和管理
- 管理员可删除不当留言

### 私密页面
- 简历页面（仅管理员可见）
- 作品集页面（仅管理员可见）
- 需要登录访问

## 🛠️ 技术栈

### 前端
- HTML5 + CSS3 + JavaScript
- Tailwind CSS（响应式设计）
- Font Awesome（图标库）

### 后端
- Node.js
- Express.js

### 数据库
- Supabase（PostgreSQL）

### 图片存储
- Cloudinary

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，并填写你的配置信息：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# Supabase 配置
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-anon-key

# Cloudinary 配置
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# 服务器配置
PORT=3000
SESSION_SECRET=your-secret-session-key

# 管理员账号
ADMIN_USERNAME=mz1009
ADMIN_PASSWORD=123456
```

### 3. 初始化数据库

在 Supabase 中执行 `database/init.sql` 脚本创建数据表。

### 4. 启动服务器

```bash
npm start
```

开发模式（自动重启）：

```bash
npm run dev
```

访问 http://localhost:3000

## 📁 项目结构

```
mingze-space/
├── config.js              # 统一配置文件
├── server.js              # 主服务器文件
├── package.json           # 项目依赖
├── .env                   # 环境变量
├── .env.example           # 环境变量示例
├── database/
│   └── init.sql          # 数据库初始化脚本
├── services/
│   ├── database.js       # Supabase 数据库服务
│   └── storage.js        # Cloudinary 存储服务
└── public/
    ├── index.html        # 首页
    ├── schedule.html     # 日程页
    ├── moments.html      # 动态页
    ├── music.html        # 音乐页
    ├── hiking.html       # 徒步页
    ├── album.html        # 相册页
    ├── documents.html    # 文档页
    ├── guestbook.html    # 留言板
    ├── resume.html       # 简历页（私密）
    ├── portfolio.html    # 作品集（私密）
    └── js/
        ├── app.js        # 主应用逻辑
        ├── home.js       # 首页逻辑
        ├── schedule.js   # 日程页逻辑
        ├── moments.js    # 动态页逻辑
        ├── music.js      # 音乐页逻辑
        ├── hiking.js     # 徒步页逻辑
        ├── album.js      # 相册页逻辑
        ├── documents.js  # 文档页逻辑
        ├── guestbook.js  # 留言板逻辑
        ├── resume.js     # 简历页逻辑
        └── portfolio.js  # 作品集逻辑
```

## 🔐 访问权限

### 公开访问
- 首页
- 日程
- 动态
- 音乐
- 徒步
- 相册
- 文档
- 留言板

### 仅管理员访问
- 简历
- 作品集
- 所有内容管理功能（添加、编辑、删除）

### 默认管理员账号
- 用户名：`mz1009`
- 密码：`123456`

**⚠️ 重要：首次部署后请立即修改默认密码！**

## 🌐 部署指南

### 部署到免费云服务器

#### 1. Railway
1. 在 GitHub 创建仓库并推送代码
2. 在 Railway 导入 GitHub 仓库
3. 配置环境变量
4. 自动部署

#### 2. Render
1. 创建新的 Web Service
2. 连接 GitHub 仓库
3. 配置环境变量
4. 部署

#### 3. Vercel（需适配）
1. 安装 Vercel CLI
2. 配置 `vercel.json`
3. 部署

### 数据库配置
1. 访问 [Supabase](https://supabase.com) 创建项目
2. 获取项目 URL 和 Anon Key
3. 执行 `database/init.sql` 初始化表结构

### 图片存储配置
1. 访问 [Cloudinary](https://cloudinary.com) 注册账号
2. 获取 Cloud Name、API Key、API Secret
3. 填入 `.env` 配置文件

## 🎨 自定义配置

### 修改网站信息
编辑 `config.js` 文件：

```javascript
const siteConfig = {
  name: '铭泽的空间',
  tagline: '思想纯净 做自己',
  description: '铭泽的个人空间'
};
```

### 修改主题颜色
编辑 HTML 中的 Tailwind 配置：

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#10b981',  // 主色调
        secondary: '#3b82f6' // 辅助色
      }
    }
  }
}
```

### 添加新功能
1. 在 `services/database.js` 添加数据库操作
2. 在 `server.js` 添加 API 路由
3. 创建对应的 HTML 页面和 JavaScript 文件

## 📝 API 接口

### 认证
- `POST /api/auth/login` - 登录
- `POST /api/auth/logout` - 登出
- `GET /api/auth/status` - 检查登录状态

### 日程
- `GET /api/schedules` - 获取所有日程
- `GET /api/schedules/recent` - 获取最近日程
- `POST /api/schedules` - 添加日程（需登录）
- `PUT /api/schedules/:id` - 更新日程（需登录）
- `DELETE /api/schedules/:id` - 删除日程（需登录）

### 动态
- `GET /api/moments` - 获取所有动态
- `POST /api/moments` - 发布动态（需登录）
- `DELETE /api/moments/:id` - 删除动态（需登录）

### 其他接口
参考 `server.js` 文件中的完整 API 文档

## 🛡️ 安全建议

1. **修改默认密码**：首次部署后立即修改管理员密码
2. **使用 HTTPS**：生产环境务必使用 HTTPS
3. **强化 Session**：使用强随机 Session Secret
4. **定期备份**：定期备份 Supabase 数据
5. **访问控制**：检查所有敏感操作的权限验证

## 📄 许可证

MIT License

## 👤 作者

铭泽

## 🙏 致谢

感谢以下开源项目：
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [Supabase](https://supabase.com)
- [Cloudinary](https://cloudinary.com)
- [Font Awesome](https://fontawesome.com)

---

**祝你使用愉快！** 🎉
