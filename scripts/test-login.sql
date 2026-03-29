-- 最简单的登录注册表
-- 在 Supabase SQL Editor 执行

-- 创建 users 表
CREATE TABLE IF NOT EXISTS public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 插入测试账号
INSERT INTO public.users (username, password, role)
VALUES ('mz1009', '123456', 'admin')
ON CONFLICT (username) DO NOTHING;

-- 验证
SELECT * FROM public.users;
