// src/controllers/uploadController.js
const s3Service = require('../services/s3Service');
const { sendSuccess } = require('../utils/responseHandler'); // Bring in the standardizer

const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('No file uploaded.'); // Let the global error handler catch this
    }

    // Keep your exact naming logic
    const fileName = `banners/${Date.now()}_${req.file.originalname}`;
    
    // Upload to S3
    const fileUrl = await s3Service.uploadFile(req.file, fileName);

    // Use our standardized response
    sendSuccess(res, { url: fileUrl }, 201);
  } catch (error) {
    next(error);
  }
};

const deleteImage = async (req, res, next) => {
  try {
    // Reconstruct the file key from the two URL parameters
    const { folder, filename } = req.params;
    const fileKey = `${folder}/${filename}`;
    
    await s3Service.deleteFile(fileKey);
    
    sendSuccess(res, { message: `Image ${fileKey} deleted successfully` }, 200);
  } catch (error) {
    next(error);
  }
};

module.exports = { uploadImage, deleteImage };