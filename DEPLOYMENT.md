# 部署指南 - 铭泽的空间

本指南将帮助你把网站部署到免费的云服务器上。

## 📋 部署前准备

### 1. 准备工作
- [ ] GitHub 账号
- [ ] Supabase 账号（数据库）
- [ ] Cloudinary 账号（图片存储）
- [ ] 选择部署平台（Railway/Render/Vercel）

### 2. 本地测试
确保网站在本地可以正常运行：
```bash
npm install
npm start
```
访问 http://localhost:3000 确认一切正常

### 3. 代码推送至 GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/mingze-space.git
git push -u origin main
```

## 🚀 部署方案一：Railway（推荐）

### 优势
- ✅ 完全免费（$5 免费额度/月）
- ✅ 自动部署
- ✅ 支持环境变量
- ✅ 无需信用卡

### 部署步骤

#### 1. 连接 GitHub
1. 访问 [Railway](https://railway.app)
2. 使用 GitHub 账号登录
3. 点击 "New Project"
4. 选择 "Deploy from GitHub repo"
5. 选择你的仓库 `mingze-space`

#### 2. 配置环境变量
在 Railway 面板中添加以下环境变量：
- `SUPABASE_URL`
- `SUPABASE_KEY`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `SESSION_SECRET`（自动生成一个随机字符串）
- `PORT` = 3000
- `ADMIN_USERNAME` = mz1009
- `ADMIN_PASSWORD` = 123456

#### 3. 部署
- Railway 会自动检测 Node.js 项目
- 自动执行 `npm install` 和 `npm start`
- 部署完成后会生成一个公网 URL

#### 4. 自定义域名（可选）
- 在 Settings → Domains 中添加自定义域名
- 按照提示配置 DNS

## 🚀 部署方案二：Render

### 优势
- ✅ 免费套餐
- ✅ 自动 HTTPS
- ✅ 全球 CDN

### 部署步骤

#### 1. 创建服务
1. 访问 [Render](https://render.com)
2. 注册/登录账号
3. 点击 "New +" → "Web Service"
4. 连接 GitHub 仓库

#### 2. 配置服务
- **Name**: mingze-space
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`

#### 3. 添加环境变量
在 Render 面板中添加所有必需的环境变量

#### 4. 部署
- 点击 "Create Web Service"
- 等待部署完成
- 获取生成的 URL

## 🚀 部署方案三：Vercel

### 注意
Vercel 主要针对前端项目，部署 Node.js 后端需要特殊配置。

### 部署步骤
1. 安装 Vercel CLI: `npm i -g vercel`
2. 运行 `vercel` 命令
3. 按照提示配置
4. 添加环境变量

## 🗄️ 数据库配置（Supabase）

### 1. 创建项目
1. 访问 [Supabase](https://supabase.com)
2. 注册/登录
3. 创建新项目
4. 选择免费套餐

### 2. 获取凭证
1. 进入 Settings → API
2. 复制：
   - Project URL
   - anon/public key

### 3. 初始化数据库
1. 进入 SQL Editor
2. 复制 `database/init.sql` 内容
3. 运行 SQL 脚本

### 4. 验证
- 检查 Tables 标签页
- 确认所有表已创建

## 📸 图片存储配置（Cloudinary）

### 1. 注册账号
1. 访问 [Cloudinary](https://cloudinary.com)
2. 注册免费账号

### 2. 获取凭证
1. 进入 Dashboard
2. 复制：
   - Cloud Name
   - API Key
   - API Secret

### 3. 验证
- 上传测试图片
- 确认可以正常访问

## 🔧 部署后配置

### 1. 更新环境变量
确保在生产环境使用强密码和密钥：
```bash
SESSION_SECRET=使用随机生成的长字符串
ADMIN_PASSWORD=修改默认密码
```

### 2. 测试功能
- [ ] 访问首页
- [ ] 测试登录
- [ ] 上传图片
- [ ] 发布动态
- [ ] 添加日程
- [ ] 留言板留言

### 3. 性能优化
- 启用 CDN
- 配置缓存策略
- 压缩静态资源

## 🛡️ 安全建议

### 生产环境必须做的配置

1. **修改默认密码**
   ```bash
   ADMIN_PASSWORD=你的强密码
   ```

2. **使用 HTTPS**
   - 所有云平台都提供自动 HTTPS
   - 确保强制使用 HTTPS

3. **强化 Session**
   ```bash
   SESSION_SECRET=openssl rand -hex 32
   ```

4. **定期备份**
   - Supabase 自动备份
   - 手动导出重要数据

5. **监控日志**
   - 定期检查服务器日志
   - 监控异常访问

## 📊 监控与维护

### 日志查看
- Railway: Dashboard → Logs
- Render: Dashboard → Logs
- Vercel: Dashboard → Function Logs

### 性能监控
- 使用 Uptime Robot 监控网站可用性
- 使用 Google Analytics 统计访问量

### 更新部署
```bash
git add .
git commit -m "更新内容"
git push
```
云平台会自动重新部署

##  故障排查

### 问题：网站无法访问
**解决方案**：
1. 检查云平台状态
2. 查看部署日志
3. 确认环境变量配置
4. 检查数据库连接

### 问题：图片无法上传
**解决方案**：
1. 检查 Cloudinary 凭证
2. 确认图片格式支持
3. 查看文件大小限制

### 问题：数据库连接失败
**解决方案**：
1. 检查 Supabase URL 和 Key
2. 确认数据库表已创建
3. 检查网络连接

## 💰 费用说明

### 免费额度

#### Railway
- $5/月免费额度
- 足够个人网站使用

#### Render
- 免费套餐
- 每月 750 小时运行时间

#### Supabase
- 免费套餐
- 500MB 数据库
- 2GB 带宽/月

#### Cloudinary
- 免费套餐
- 25GB 存储
- 25GB 带宽/月

### 升级建议
如果超出免费额度，考虑：
1. 优化图片大小
2. 清理无用数据
3. 升级到付费套餐

## 📈 性能优化建议

### 前端优化
- 使用 CDN 加载资源
- 压缩图片
- 启用浏览器缓存
- 懒加载图片

### 后端优化
- 数据库查询优化
- 启用缓存
- 使用连接池

### 图片优化
- 使用 WebP 格式
- 压缩图片质量
- 使用缩略图

## 🎉 部署完成清单

- [ ] 代码已推送到 GitHub
- [ ] 已选择部署平台
- [ ] 已配置环境变量
- [ ] 数据库已初始化
- [ ] Cloudinary 已配置
- [ ] 网站可以正常访问
- [ ] 所有功能测试通过
- [ ] 已修改默认密码
- [ ] 已配置 HTTPS
- [ ] 已设置监控

---

**祝你部署成功！** 🚀

如有问题，请查看 README.md 或提交 Issue。
