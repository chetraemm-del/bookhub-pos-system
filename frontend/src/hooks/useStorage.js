
import toast from "react-hot-toast";
import { api } from "../configs/api";
import { useState } from "react";
import imageCompression from "browser-image-compression";

export const useStorage = () => {
  const [isLoading, setIsLoading] = useState(false);

  const uploadFile = async (file) => {
    try {
      setIsLoading(true);

      // Compress image before uploading
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);

      const formData = new FormData();
      formData.append("imageUrl", compressedFile, compressedFile.name);

      const res = await api.post("/upload", formData);

      if (res.data?.success) {
        return res.data;
      }

      return null;
    } catch (error) {
      toast.error(error?.response?.data?.error || "Upload failed");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const removeFile = async (publicId) => {
    if (!publicId) return null;

    try {
      setIsLoading(true);

      const res = await api.delete("/upload", {
        data: { publicId },
      });

      if (res.data?.success) {
        return res.data;
      }

      return null;
    } catch (error) {
      toast.error(error?.response?.data?.error || "Delete failed");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    uploadFile,
    removeFile,
    isLoading,
  };
};
