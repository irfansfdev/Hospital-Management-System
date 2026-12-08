
"use client";

import { useRef, useState } from "react";
import { User } from "lucide-react";
import { MAX_PATIENT_IMAGE_SIZE_BYTES } from "../constants";

type ImageUploadProps = {
  label?: string;
  onFileSelect: (file: File | null) => void;
};

export default function ImageUpload({
  label = "Profile Image",
  onFileSelect,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > MAX_PATIENT_IMAGE_SIZE_BYTES) {
        setPreview(null);
        setError("Image must be 5 MB or smaller.");
        onFileSelect(null);
        e.target.value = "";
        return;
      }

      setError(null);
      setPreview(URL.createObjectURL(file));
      onFileSelect(file);
    }
  }

  return (
    <div className="flex items-center gap-4">
      <label className="text-sm font-medium text-slate-700 dark:text-gray-200">
        {label}
      </label>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-gray-700 dark:bg-surface"
      >
        {preview ? (
          <img
            src={preview}
            alt="Profile preview"
            className="h-full w-full object-cover"
          />
        ) : (
          <User className="h-8 w-8 text-slate-400 dark:text-gray-500" />
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />

      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

