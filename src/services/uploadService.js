// src/services/uploadService.js
const { S3Client, DeleteObjectCommand } = require('@aws-sdk/client-s3');

// Initialize the S3 client using environment variables
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  }
});

const deleteFileFromS3 = async (fileKey) => {
  try {
    const command = new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileKey, // The exact name of the file in the bucket (e.g., 'banners/my-image.jpg')
    });

    await s3.send(command);
    return true;
  } catch (error) {
    console.error('AWS S3 Deletion Error:', error);
    throw new Error('Failed to delete file from cloud storage.');
  }
};

module.exports = { deleteFileFromS3 };