// src/services/s3Service.js
const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const s3Client = require('../config/s3');

const uploadFile = async (file, fileName) => {
  const uploadParams = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: fileName,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  const command = new PutObjectCommand(uploadParams);
  await s3Client.send(command);
  
  return `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
};

const deleteFile = async (fileKey) => {
  const deleteParams = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: fileKey,
  };

  const command = new DeleteObjectCommand(deleteParams);
  await s3Client.send(command);
  return true;
};

module.exports = { uploadFile, deleteFile };