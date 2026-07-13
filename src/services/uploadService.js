import imageCompression from "browser-image-compression";

const CLOUD_NAME = "fgoitycp";
const UPLOAD_PRESET = "campuskart_unsigned";

const compressionOptions = {
  maxSizeMB: 0.5,
  maxWidthOrHeight: 1280,
  useWebWorker: true,
};

export async function compressImage(file) {
  return imageCompression(file, compressionOptions);
}

export async function uploadImage(file) {
  const compressedImage = await compressImage(file);

  const formData = new FormData();

  formData.append("file", compressedImage);
  formData.append("upload_preset", UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    throw new Error("Image upload failed.");
  }

  const data = await response.json();

  return data.secure_url;
}

export async function uploadMultipleImages(files) {
  return Promise.all(files.map(uploadImage));
}
