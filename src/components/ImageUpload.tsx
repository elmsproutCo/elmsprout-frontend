import { useRef, useState, useCallback } from "react";
import axios from "axios";
import ProfileImage from "./ProfileImage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

interface ImageUploadProps {
  currentImage: string | null;
  name: string;
  onImageUpdated: (imageUrl: string) => void;
}

function ImageUpload({ currentImage, name, onImageUpdated }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = useCallback(async (file: File) => {
    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Invalid file type. Only JPEG, PNG, and WebP are allowed.");
      return;
    }

    if (file.size > MAX_SIZE) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    setUploading(true);

    try {
      const token = localStorage.getItem("elmsprout_token");
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.put(`${API_URL}/api/users/image`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      onImageUpdated(response.data.imageUrl);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to upload image. Please try again.");
      }
    } finally {
      setUploading(false);
    }
  }, [onImageUpdated]);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <ProfileImage src={currentImage} name={name} size="lg" />

      <div
        className={`border-2 border-dashed rounded-lg px-4 py-3 text-center cursor-pointer transition-colors ${
          dragOver
            ? "border-primary bg-green-50"
            : "border-neutral-300 hover:border-primary"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleFileSelect}
        />
        {uploading ? (
          <p className="text-neutral-500 text-sm">Uploading...</p>
        ) : (
          <p className="text-neutral-500 text-sm">
            Drop an image here or click to select
          </p>
        )}
      </div>

      {error && (
        <p className="text-error text-sm">{error}</p>
      )}
    </div>
  );
}

export default ImageUpload;
