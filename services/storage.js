/**
 * Cloudinary 图片存储服务封装
 * 统一管理所有图片上传操作
 */

const cloudinary = require('cloudinary').v2;
const config = require('../config');

// 配置 Cloudinary
cloudinary.config({
  cloud_name: config.services.storage.cloudinary.cloudName,
  api_key: config.services.storage.cloudinary.apiKey,
  api_secret: config.services.storage.cloudinary.apiSecret
});

// 上传选项配置
const uploadOptions = {
  folder: 'mingze-space', // 统一文件夹前缀
  resource_type: 'auto',
  transformation: [
    { quality: 'auto', fetch_format: 'auto' } // 自动优化
  ]
};

// 按类型分类的上传配置
const categoryFolders = {
  avatar: 'avatars',
  moments: 'moments',
  hiking: 'hiking',
  album: 'album',
  portfolio: 'portfolio',
  documents: 'documents'
};

/**
 * 上传图片到 Cloudinary
 * @param {string} filePath - 本地文件路径
 * @param {string} category - 图片分类 (avatar, moments, hiking, album, portfolio)
 * @param {string} publicId - 可选的自定义文件名
 * @returns {Promise<{url: string, publicId: string, error: any}>}
 */
async function uploadImage(filePath, category = 'album', publicId = null) {
  try {
    const options = {
      ...uploadOptions,
      folder: `${uploadOptions.folder}/${categoryFolders[category] || categoryFolders.album}`
    };

    if (publicId) {
      options.public_id = publicId;
    }

    const result = await cloudinary.uploader.upload(filePath, options);

    return {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      width: result.width,
      height: result.height
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    return { error };
  }
}

/**
 * 从 Cloudinary 删除图片
 * @param {string} publicId - 图片的 public_id
 * @returns {Promise<{result: string, error: any}>}
 */
async function deleteImage(publicId) {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return { result };
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    return { error };
  }
}

/**
 * 生成图片缩略图 URL
 * @param {string} publicId - 图片的 public_id
 * @param {number} width - 缩略图宽度
 * @param {number} height - 缩略图高度
 * @returns {string}
 */
function getThumbnailUrl(publicId, width = 300, height = 300) {
  return cloudinary.url(publicId, {
    transformation: [
      { width, height, crop: 'fill' },
      { quality: 'auto' }
    ]
  });
}

/**
 * 批量上传图片
 * @param {Array<{filePath: string, category?: string}>} files - 文件数组
 * @returns {Promise<Array<{url: string, publicId: string}>>}
 */
async function uploadMultipleImages(files) {
  const results = await Promise.all(
    files.map(file => uploadImage(file.filePath, file.category || 'album'))
  );
  return results;
}

module.exports = {
  cloudinary,
  uploadImage,
  deleteImage,
  getThumbnailUrl,
  uploadMultipleImages
};
