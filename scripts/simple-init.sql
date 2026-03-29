-- 铭泽的空间 - 最小化数据库表（仅登录注册功能）
-- 在 Supabase SQL Editor 中执行

-- 如果 users 表不存在，创建它
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 如果 profiles 表不存在，创建它
CREATE TABLE IF NOT EXISTS profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  avatar_url TEXT,
  bio TEXT,
  motto TEXT,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);

-- 插入默认管理员账号（如果不存在）
INSERT INTO users (username, password, role) 
SELECT 'mz1009', '123456', 'admin'
WHERE NOT EXISTS (
  SELECT 1 FROM users WHERE username = 'mz1009'
);
