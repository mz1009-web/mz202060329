/**
 * 创建访客头像表
 */
const { createClient } = require('@supabase/supabase-js');
const config = require('../config');

const supabase = createClient(
  config.services.database.supabase.url,
  config.services.database.supabase.key
);

async function createVisitorAvatarsTable() {
  try {
    // 执行 SQL 创建表
    const sql = `
      CREATE TABLE IF NOT EXISTS visitor_avatars (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        visitor_id TEXT NOT NULL UNIQUE,
        avatar_url TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
      
      CREATE INDEX IF NOT EXISTS idx_visitor_avatars_visitor_id ON visitor_avatars(visitor_id);
    `;
    
    // Supabase JS 客户端不直接支持执行任意 SQL，需要通过 RPC 或 REST API
    // 这里我们手动创建表
    const { error } = await supabase.rpc('exec_sql', { sql_string: sql });
    
    if (error) {
      console.error('创建表失败:', error);
      return false;
    }
    
    console.log('✓ visitor_avatars 表已创建');
    return true;
  } catch (error) {
    console.error('创建表失败:', error.message);
    console.log('\n请手动在 Supabase 控制台执行以下 SQL:\n');
    console.log(`
CREATE TABLE IF NOT EXISTS visitor_avatars (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id TEXT NOT NULL UNIQUE,
  avatar_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_visitor_avatars_visitor_id ON visitor_avatars(visitor_id);
    `);
    return false;
  }
}

if (require.main === module) {
  createVisitorAvatarsTable()
    .then(() => {
      console.log('数据库表创建完成');
      process.exit(0);
    })
    .catch((error) => {
      console.error('数据库表创建失败:', error);
      process.exit(1);
    });
}

module.exports = { createVisitorAvatarsTable };
