import fs from "fs";
import AWS from "aws-sdk";
import { promisify } from "util";

const s3 = new AWS.S3();
const unlinkAsync = promisify(fs.unlink);

export async function uploadFileToAwsS3({ fileName, blob, imagePath }) {
  const uploadedImage = await s3
    .upload({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: blob,
    })
    .promise();
  unlinkAsync(imagePath);
  return uploadedImage;
}

export async function uploadFileToAwsS3ZAP({ fileName, blob, imagePath }) {
  const uploadedImage = await s3
    .upload({
      Bucket: process.env.AWS_S3_BUCKET_NAME_ZAP,
      Key: fileName,
      Body: blob,
    })
    .promise();

  fs.unlink(imagePath, (err) => {
    if (err) {
      console.error(err);
      return;
    }
  });
  return uploadedImage;
}
