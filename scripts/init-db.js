/**
 * 数据库初始化脚本
 * 确保管理员账号存在
 */

const { createClient } = require('@supabase/supabase-js');
const config = require('../config');

// 初始化 Supabase 客户端
const supabase = createClient(
  config.services.database.supabase.url,
  config.services.database.supabase.key
);

async function ensureAdminUser() {
  try {
    // 检查管理员账号是否存在
    const { data: existingAdmin } = await supabase
      .from('users')
      .select('*')
      .eq('username', 'mz1009')
      .eq('role', 'admin')
      .single();

    if (!existingAdmin) {
      // 创建管理员账号
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            username: 'mz1009',
            password: '123456',
            role: 'admin'
          }
        ]);

      if (error) {
        console.error('创建管理员账号失败:', error);
        return false;
      }

      console.log('✓ 管理员账号已创建 (账号：mz1009, 密码：123456)');
      return true;
    } else {
      console.log('✓ 管理员账号已存在');
      return true;
    }
  } catch (error) {
    console.error('检查管理员账号失败:', error.message);
    return false;
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  ensureAdminUser()
    .then(() => {
      console.log('数据库初始化完成');
      process.exit(0);
    })
    .catch((error) => {
      console.error('数据库初始化失败:', error);
      process.exit(1);
    });
}

module.exports = { ensureAdminUser };
