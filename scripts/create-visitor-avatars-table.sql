-- 创建访客头像表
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
COMMENT ON TABLE visitor_avatars IS '存储访客上传的头像图片 URL';
COMMENT ON COLUMN visitor_avatars.visitor_id IS '访客唯一标识符';
COMMENT ON COLUMN visitor_avatars.avatar_url IS 'Cloudinary 图片 URL';
