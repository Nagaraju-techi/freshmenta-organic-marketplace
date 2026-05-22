import { storage } from './firebaseConfig';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export const uploadImage = async (file, path) => {
  try {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    return url;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

export const uploadMultipleImages = async (files, basePath) => {
  try {
    const uploadPromises = Array.from(files).map(async (file, index) => {
      const fileExtension = file.name.split('.').pop();
      const fileName = `${Date.now()}_${index}_${Math.random().toString(36).substring(7)}.${fileExtension}`;
      const path = `${basePath}/${fileName}`;
      return await uploadImage(file, path);
    });
    return await Promise.all(uploadPromises);
  } catch (error) {
    console.error('Error uploading multiple images:', error);
    throw error;
  }
};

export const deleteImage = async (url) => {
  try {
    const imageRef = ref(storage, url);
    await deleteObject(imageRef);
    return true;
  } catch (error) {
    console.error('Error deleting image:', error);
    return false;
  }
};