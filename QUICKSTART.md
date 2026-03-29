# 快速启动指南

##  第一步：安装依赖

如果还没有安装依赖，请运行：

```bash
npm install
```

## 🔧 第二步：配置环境变量

### 1. 复制环境变量配置文件

```bash
cp .env.example .env
```

### 2. 获取 Supabase 配置

1. 访问 [Supabase](https://supabase.com) 并注册账号
2. 创建新项目（选择免费套餐）
3. 进入项目设置 → API
4. 复制以下两个值：
   - Project URL
   - anon/public key

### 3. 获取 Cloudinary 配置

1. 访问 [Cloudinary](https://cloudinary.com) 并注册账号
2. 进入 Dashboard
3. 复制以下三个值：
   - Cloud Name
   - API Key
   - API Secret

### 4. 编辑 .env 文件

打开 `.env` 文件，填入你的配置：

```env
# Supabase 配置
SUPABASE_URL=https://你的项目.supabase.co
SUPABASE_KEY=你的 anon-key

# Cloudinary 配置
CLOUDINARY_CLOUD_NAME=你的 cloud-name
CLOUDINARY_API_KEY=你的 api-key
CLOUDINARY_API_SECRET=你的 api-secret

# 服务器配置（可选）
PORT=3000
SESSION_SECRET=随机生成一个长字符串

# 管理员账号（可选）
ADMIN_USERNAME=mz1009
ADMIN_PASSWORD=123456
```

## 🗄️ 第三步：初始化数据库

### 方法 1：使用 Supabase SQL 编辑器

1. 登录 Supabase Dashboard
2. 进入 SQL Editor
3. 复制 `database/init.sql` 文件的全部内容
4. 粘贴到 SQL Editor 并运行

### 方法 2：手动创建表

如果不想使用 SQL 脚本，可以手动创建以下表：
- users
- profiles
- schedules
- moments
- music
- hiking
- album
- documents
- guestbook
- countdowns

详细表结构请查看 `database/init.sql`

## 🚀 第四步：启动服务器

### 开发模式（推荐，支持自动重启）

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

## 🌐 第五步：访问网站

打开浏览器访问：http://localhost:3000

## 🔐 默认管理员账号

- 用户名：`mz1009`
- 密码：`123456`

**⚠️ 重要提示：首次登录后请立即修改密码！**

## 📱 测试功能

### 游客可以测试的功能：
1. ✅ 浏览首页
2. ✅ 查看日程
3. ✅ 查看动态
4. ✅ 浏览音乐
5. ✅ 查看徒步记录
6. ✅ 浏览相册
7. ✅ 查看文档
8. ✅ 留言板留言

### 需要登录测试的功能：
1. ✅ 添加/编辑/删除日程
2. ✅ 发布动态
3. ✅ 上传徒步记录
4. ✅ 上传图片到相册
5. ✅ 创建/编辑文档
6. ✅ 删除留言
7. ✅ 访问简历页面
8. ✅ 访问作品集页面

## ❓ 常见问题

### 1. 端口被占用

错误信息：`Error: listen EADDRINUSE: address already in use :::3000`

解决方法：修改 `.env` 文件中的 PORT 值
```env
PORT=3001
```

### 2. Supabase 连接失败

检查项：
- SUPABASE_URL 是否正确（包含 https://）
- SUPABASE_KEY 是否正确
- 网络是否通畅
- Supabase 项目是否处于活跃状态

### 3. Cloudinary 上传失败

检查项：
- CLOUDINARY_CLOUD_NAME 是否正确
- CLOUDINARY_API_KEY 和 API_SECRET 是否匹配
- 图片格式是否支持（jpg, png, gif, webp）

### 4. 无法登录

检查项：
- 数据库中是否已创建 users 表
- 是否有管理员账号数据
- 用户名和密码是否正确（区分大小写）

## 🎯 下一步

1. **修改默认密码** - 保护你的网站安全
2. **上传个人数据** - 添加日程、动态、图片等
3. **自定义样式** - 修改主题颜色、字体等
4. **部署上线** - 部署到免费云服务器

## 📚 更多文档

- 完整文档：[README.md](README.md)
- 数据库脚本：[database/init.sql](database/init.sql)
- 配置文件：[config.js](config.js)

---

祝你使用愉快！如有问题请查看 README.md 或提交 Issue。
