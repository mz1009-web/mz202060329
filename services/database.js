/**
 * Supabase 数据库服务封装
 * 统一管理所有数据库操作
 */

const { createClient } = require('@supabase/supabase-js');
const config = require('../config');

// 初始化 Supabase 客户端
const supabase = createClient(
  config.services.database.supabase.url,
  config.services.database.supabase.key
);

// 数据库表名常量
const TABLES = {
  USERS: 'users',
  SCHEDULES: 'schedules',
  MOMENTS: 'moments',
  MUSIC: 'music',
  HIKING: 'hiking',
  ALBUM: 'album',
  DOCUMENTS: 'documents',
  GUESTBOOK: 'guestbook',
  COUNTDOWNS: 'countdowns',
  PROFILES: 'profiles'
};

// 用户相关操作
const userOperations = {
  // 验证管理员登录
  async verifyAdmin(username, password) {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .select('*')
      .eq('username', username)
      .eq('role', 'admin')
      .single();
    
    if (error || !data) return { valid: false, error };
    
    // 简单密码验证（生产环境建议使用 bcrypt）
    if (data.password === password) {
      return { valid: true, user: data };
    }
    return { valid: false, error: '密码错误' };
  },

  // 获取用户信息
  async getUser(userId) {
    const { data, error } = await supabase
      .from(TABLES.PROFILES)
      .select('*')
      .eq('id', userId)
      .single();
    
    return { data, error };
  },

  // 更新用户信息
  async updateUser(userId, updates) {
    const { data, error } = await supabase
      .from(TABLES.PROFILES)
      .update(updates)
      .eq('id', userId);
    
    return { data, error };
  },

  // 更新用户头像（管理员头像）
  async updateAvatar(userId, avatarUrl) {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .update({ avatar_url: avatarUrl })
      .eq('id', userId);
    
    return { data, error };
  },

  // 获取管理员头像
  async getAdminAvatar() {
    const { data, error } = await supabase
      .from(TABLES.USERS)
      .select('avatar_url')
      .eq('role', 'admin')
      .single();
    
    return { url: data?.avatar_url, error };
  },

  // 保存访客头像
  async saveVisitorAvatar(visitorId, avatarUrl) {
    // 先检查是否已存在
    const { data: existing } = await supabase
      .from('visitor_avatars')
      .select('*')
      .eq('visitor_id', visitorId)
      .single();
    
    if (existing) {
      // 更新已有头像
      const { data, error } = await supabase
        .from('visitor_avatars')
        .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() })
        .eq('visitor_id', visitorId);
      
      return { data, error };
    } else {
      // 创建新记录
      const { data, error } = await supabase
        .from('visitor_avatars')
        .insert([{
          visitor_id: visitorId,
          avatar_url: avatarUrl
        }]);
      
      return { data, error };
    }
  },

  // 获取访客头像
  async getVisitorAvatar(visitorId) {
    const { data, error } = await supabase
      .from('visitor_avatars')
      .select('avatar_url')
      .eq('visitor_id', visitorId)
      .single();
    
    return { url: data?.avatar_url, error };
  }
};

// 日程相关操作
const scheduleOperations = {
  // 获取所有日程
  async getAll(limit = 100) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .select('*')
      .order('date', { ascending: true })
      .limit(limit);
    
    return { data, error };
  },

  // 获取指定日期的日程
  async getByDate(date) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .select('*')
      .gte('date', date)
      .lt('date', new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000).toISOString())
      .order('time');
    
    return { data, error };
  },

  // 获取最近的日程
  async getRecent(limit = 3) {
    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .select('*')
      .gte('date', now)
      .order('date', { ascending: true })
      .limit(limit);
    
    return { data, error };
  },

  // 添加日程
  async add(schedule) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .insert([schedule]);
    
    return { data, error };
  },

  // 更新日程
  async update(id, updates) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .update(updates)
      .eq('id', id);
    
    return { data, error };
  },

  // 删除日程
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.SCHEDULES)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 动态相关操作
const momentOperations = {
  // 获取所有动态
  async getAll(limit = 50) {
    const { data, error } = await supabase
      .from(TABLES.MOMENTS)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 获取最近的动态
  async getRecent(limit = 2) {
    const { data, error } = await supabase
      .from(TABLES.MOMENTS)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 添加动态
  async add(moment) {
    const { data, error } = await supabase
      .from(TABLES.MOMENTS)
      .insert([moment]);
    
    return { data, error };
  },

  // 删除动态
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.MOMENTS)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 音乐相关操作
const musicOperations = {
  // 获取所有音乐
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.MUSIC)
      .select('*')
      .order('created_at', { ascending: false });
    
    return { data, error };
  },

  // 获取最近播放的音乐
  async getRecent(limit = 1) {
    const { data, error } = await supabase
      .from(TABLES.MUSIC)
      .select('*')
      .order('played_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 添加音乐
  async add(music) {
    const { data, error } = await supabase
      .from(TABLES.MUSIC)
      .insert([music]);
    
    return { data, error };
  },

  // 更新播放记录
  async updatePlayCount(id) {
    const { data, error } = await supabase.rpc('increment_play_count', { row_id: id });
    return { data, error };
  }
};

// 徒步相关操作
const hikingOperations = {
  // 获取所有徒步记录
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.HIKING)
      .select('*')
      .order('date', { ascending: false });
    
    return { data, error };
  },

  // 获取最近的徒步记录
  async getRecent(limit = 1) {
    const { data, error } = await supabase
      .from(TABLES.HIKING)
      .select('*')
      .order('date', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 添加徒步记录
  async add(hiking) {
    const { data, error } = await supabase
      .from(TABLES.HIKING)
      .insert([hiking]);
    
    return { data, error };
  },

  // 更新徒步记录
  async update(id, updates) {
    const { data, error } = await supabase
      .from(TABLES.HIKING)
      .update(updates)
      .eq('id', id);
    
    return { data, error };
  },

  // 删除徒步记录
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.HIKING)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 相册相关操作
const albumOperations = {
  // 获取所有相册图片
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.ALBUM)
      .select('*')
      .order('created_at', { ascending: false });
    
    return { data, error };
  },

  // 获取最新的图片
  async getRecent(limit = 4) {
    const { data, error } = await supabase
      .from(TABLES.ALBUM)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 添加图片
  async add(image) {
    const { data, error } = await supabase
      .from(TABLES.ALBUM)
      .insert([image]);
    
    return { data, error };
  },

  // 删除图片
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.ALBUM)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 文档相关操作
const documentOperations = {
  // 获取所有文档
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .select('*')
      .order('updated_at', { ascending: false });
    
    return { data, error };
  },

  // 获取最近的文档
  async getRecent(limit = 3) {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .select('id, title, updated_at')
      .order('updated_at', { ascending: false })
      .limit(limit);
    
    return { data, error };
  },

  // 获取单个文档
  async getById(id) {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .select('*')
      .eq('id', id)
      .single();
    
    return { data, error };
  },

  // 添加文档
  async add(document) {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .insert([document]);
    
    return { data, error };
  },

  // 更新文档
  async update(id, updates) {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .update(updates)
      .eq('id', id);
    
    return { data, error };
  },

  // 删除文档
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.DOCUMENTS)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 留言板相关操作
const guestbookOperations = {
  // 获取所有留言
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.GUESTBOOK)
      .select('*')
      .order('created_at', { ascending: false });
    
    return { data, error };
  },

  // 添加留言
  async add(message) {
    const { data, error } = await supabase
      .from(TABLES.GUESTBOOK)
      .insert([message]);
    
    return { data, error };
  },

  // 删除留言
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.GUESTBOOK)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

// 倒计时相关操作
const countdownOperations = {
  // 获取所有倒计时
  async getAll() {
    const { data, error } = await supabase
      .from(TABLES.COUNTDOWNS)
      .select('*')
      .order('target_date', { ascending: true });
    
    return { data, error };
  },

  // 添加倒计时
  async add(countdown) {
    const { data, error } = await supabase
      .from(TABLES.COUNTDOWNS)
      .insert([countdown]);
    
    return { data, error };
  },

  // 更新倒计时
  async update(id, updates) {
    const { data, error } = await supabase
      .from(TABLES.COUNTDOWNS)
      .update(updates)
      .eq('id', id);
    
    return { data, error };
  },

  // 删除倒计时
  async delete(id) {
    const { data, error } = await supabase
      .from(TABLES.COUNTDOWNS)
      .delete()
      .eq('id', id);
    
    return { data, error };
  }
};

module.exports = {
  supabase,
  TABLES,
  userOperations,
  scheduleOperations,
  momentOperations,
  musicOperations,
  hikingOperations,
  albumOperations,
  documentOperations,
  guestbookOperations,
  countdownOperations
};
