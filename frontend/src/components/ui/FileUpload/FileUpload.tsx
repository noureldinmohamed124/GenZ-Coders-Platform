import React, { useRef } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { cn } from "@/utils/cn";

export interface FileUploadProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  accept?: string;
  value?: File | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  helperText,
  error,
  required,
  accept = "image/*",
  value,
  onChange,
  disabled = false,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrl = value ? URL.createObjectURL(value) : null;

  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onChange(file);
  };

  const handleRemove = () => {
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      {label && (
        <p className="mb-2 text-sm font-medium text-text-primary">
          {label}
          {required && <span className="ml-1 text-primary">*</span>}
        </p>
      )}

      {!value ? (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-surface/50 px-6 py-10",
            "transition-colors hover:border-primary/40 hover:bg-primary-light/20",
            "focus:outline-none focus:ring-2 focus:ring-primary/20",
            disabled && "cursor-not-allowed opacity-60",
            error && "border-error/60"
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-subtle">
            <Upload className="h-5 w-5 text-primary" aria-hidden />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-text-primary">
              Click to upload payment screenshot
            </p>
            <p className="mt-1 text-xs text-text-secondary">PNG, JPG up to 5MB</p>
          </div>
        </button>
      ) : (
        <div className="relative overflow-hidden rounded-2xl border border-border bg-white">
          {previewUrl && value.type.startsWith("image/") ? (
            <img
              src={previewUrl}
              alt="Payment screenshot preview"
              className="max-h-64 w-full object-contain bg-surface"
            />
          ) : (
            <div className="flex items-center gap-3 p-4">
              <ImagePlus className="h-8 w-8 text-text-secondary" aria-hidden />
              <div>
                <p className="text-sm font-medium text-text-primary">{value.name}</p>
                <p className="text-xs text-text-secondary">
                  {(value.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleRemove}
            disabled={disabled}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-subtle transition-colors hover:bg-white"
            aria-label="Remove uploaded file"
          >
            <X className="h-4 w-4 text-text-primary" />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={handleFileChange}
        disabled={disabled}
        aria-invalid={!!error}
      />

      {helperText && !error && (
        <p className="mt-1.5 text-xs text-text-secondary">{helperText}</p>
      )}
      {error && (
        <p className="mt-1.5 text-xs text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default FileUpload;
