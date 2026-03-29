-- 创建 profiles 表（用户资料）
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

-- 创建 visitor_avatars 表（访客头像）
CREATE TABLE IF NOT EXISTS visitor_avatars (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id TEXT NOT NULL UNIQUE,
  avatar_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_visitor_avatars_visitor_id ON visitor_avatars(visitor_id);

-- 添加注释
COMMENT ON TABLE profiles IS '用户资料表 - 存储用户的个性化配置';
COMMENT ON TABLE visitor_avatars IS '访客头像表 - 存储访客上传的头像';
