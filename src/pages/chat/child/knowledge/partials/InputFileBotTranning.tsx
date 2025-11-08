import { ErrorMessage, useField, useFormikContext } from 'formik';
import { ComponentProps, useCallback, useEffect, useRef, useState } from 'react';
import { Upload, X, File as FileIcon, Image as ImageIcon } from 'lucide-react';

interface IInputFile extends ComponentProps<'input'> {
  name: string;
  label: string;
  labelClassName?: string;
  dropAreaClassName?: string;
  maxSize?: number; // in MB
  previewSize?: 'small' | 'medium' | 'large';
  showFileName?: boolean;
  allowedTypes?: string[];
  baseUrl?: string; // Base URL for backend files
}

export const InputFileBotTranning: React.FC<IInputFile> = ({
  name,
  label,
  className,
  required,
  maxSize = 10,
  previewSize = 'medium',
  showFileName = true,
  allowedTypes = ['image/*'],
  baseUrl = '',
  ...props
}) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [backendFile, setBackendFile] = useState<{
    url: string;
    name?: string;
    size?: number;
    type?: string;
  } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Preview size classes
  const previewSizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-32 h-32',
    large: 'w-48 h-48',
  };

  // Helper function to check if a string is a valid URL or file path
  const isValidUrl = (str: string): boolean => {
    try {
      new URL(str);
      return true;
    } catch {
      return str.startsWith('/') || str.includes('.'); // Simple path check
    }
  };

  // Helper function to determine if a file is an image based on extension or type
  const isImageFile = (file: File | string | { type?: string; url: string }): boolean => {
    if (file instanceof File) {
      return file.type.startsWith('image/');
    }

    if (typeof file === 'string') {
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'];
      const lowerUrl = file.toLowerCase();
      return imageExtensions.some((ext) => lowerUrl.includes(ext));
    }

    if (file && typeof file === 'object' && 'type' in file) {
      return file.type?.startsWith('image/') || isImageFile(file.url);
    }

    return false;
  };

  // Extract filename from URL/path
  const getFileNameFromUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;
      return pathname.split('/').pop() || 'Unknown file';
    } catch {
      return url.split('/').pop() || 'Unknown file';
    }
  };

  // Validate file size and type
  const validateFile = useCallback(
    (file: File): string | null => {
      if (maxSize && file.size > maxSize * 1024 * 1024) {
        return `File size must be less than ${maxSize}MB`;
      }

      const fileType = file.type;
      const isValidType = allowedTypes.some((type) => {
        if (type.endsWith('/*')) {
          return fileType.startsWith(type.slice(0, -1));
        }
        return fileType === type;
      });

      if (!isValidType) {
        return `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`;
      }

      return null;
    },
    [maxSize, allowedTypes]
  );

  // Handle file processing
  const processFile = useCallback(
    async (file: File) => {
      setIsLoading(true);

      const validationError = validateFile(file);
      if (validationError) {
        setFieldValue(name, null);
        setIsLoading(false);
        return;
      }

      try {
        setFieldValue(name, file);
        setUploadedFile(file);
        setBackendFile(null); // Clear backend file when new file is uploaded

        // Create preview URL for images
        if (file.type.startsWith('image/')) {
          const url = URL.createObjectURL(file);
          setPreviewUrl(url);
        } else {
          setPreviewUrl(null);
        }
      } catch (error) {
        console.error('Error processing file:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [name, setFieldValue, validateFile]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDeleteFile = () => {
    setFieldValue(name, '');
    setUploadedFile(null);
    setBackendFile(null);

    // Clean up preview URL to prevent memory leaks
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  // Handle field value changes (from backend or form)
  useEffect(() => {
    const value = field?.value;

    if (!value) {
      setUploadedFile(null);
      setBackendFile(null);
      setPreviewUrl(null);
      return;
    }

    // Handle File objects (newly uploaded)
    if (value instanceof File) {
      setUploadedFile(value);
      setBackendFile(null);

      if (value.type.startsWith('image/')) {
        const url = URL.createObjectURL(value);
        setPreviewUrl(url);
      } else {
        setPreviewUrl(null);
      }
      return;
    }

    // Handle string URLs/paths from backend
    if (typeof value === 'string' && isValidUrl(value)) {
      const fullUrl = value.startsWith('http') ? value : `${baseUrl}${value}`;
      const fileName = getFileNameFromUrl(value);

      setBackendFile({
        url: fullUrl,
        name: fileName,
        type: isImageFile(value) ? 'image' : 'file',
      });
      setUploadedFile(null);

      if (isImageFile(value)) {
        setPreviewUrl(fullUrl);
      } else {
        setPreviewUrl(null);
      }
      return;
    }

    // Handle object from backend (with metadata)
    if (typeof value === 'object' && value !== null && 'url' in value) {
      const fullUrl = value.url.startsWith('http') ? value.url : `${baseUrl}${value.url}`;

      setBackendFile({
        url: fullUrl,
        name: value.name || getFileNameFromUrl(value.url),
        size: value.size,
        type: value.type || (isImageFile(value) ? 'image' : 'file'),
      });
      setUploadedFile(null);

      if (isImageFile(value)) {
        setPreviewUrl(fullUrl);
      } else {
        setPreviewUrl(null);
      }
      return;
    }

    // Fallback
    setUploadedFile(null);
    setBackendFile(null);
    setPreviewUrl(null);
  }, [field?.value, baseUrl]);

  // Cleanup preview URLs on unmount
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Determine current file info
  const currentFile = uploadedFile || backendFile;
  const isImage = uploadedFile
    ? uploadedFile.type.startsWith('image/')
    : backendFile
      ? backendFile.type?.startsWith('image') || isImageFile(backendFile.url)
      : false;
  const hasFile = Boolean(currentFile);
  const displayName = uploadedFile ? uploadedFile.name : backendFile?.name;
  const displaySize = uploadedFile ? uploadedFile.size : backendFile?.size;

  return (
    <div className="flex flex-col gap-3 [box-shadow:0px_0px_2px_0px_#00000014,0px_1px_4px_0px_#454B571F,0px_0px_0px_1px_#98A1B21A] rounded-[8px]">
      {!hasFile ? (
        <label
          htmlFor={name}
          className={`relative w-full rounded-lg transition-all duration-200 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 ${
            isDragOver
              ? 'border-blue-500 bg-blue-50'
              : meta.touched && meta.error
                ? 'border-red-300 bg-red-50/20'
                : 'border-gray-300 bg-gray-50/50'
          } ${className}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center px-6 py-8">
            {isLoading ? (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            ) : (
              <>
                <div className="mb-3">
                  <svg
                    width="32"
                    height="23"
                    viewBox="0 0 32 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.0417 22.1667H7.125C5.15006 22.1667 3.46908 21.4774 2.08208 20.0988C0.694028 18.7224 0 17.0456 0 15.0686C0 13.2541 0.620139 11.6438 1.86042 10.2378C3.10069 8.83183 4.64233 8.07658 6.48533 7.97208C6.84106 5.66569 7.90189 3.76042 9.66783 2.25625C11.4338 0.752084 13.4889 0 15.8333 0C18.4743 0 20.7179 0.923083 22.5641 2.76925C24.4102 4.61542 25.3333 6.859 25.3333 9.5V11.0833H26.3087C27.8244 11.1319 29.0964 11.6887 30.1245 12.7537C31.1526 13.8188 31.6667 15.1092 31.6667 16.625C31.6667 18.1777 31.1315 19.4898 30.0612 20.5612C28.9887 21.6315 27.6767 22.1667 26.125 22.1667H16.625V10.4183L19.95 13.7275L21.071 12.635L15.8333 7.4005L10.5957 12.6382L11.7167 13.7275L15.0417 10.4215V22.1667Z"
                      fill="#D3A3C1"
                    />
                  </svg>
                </div>

                <p className="typo-caption-regular text-text-400 text-center mb-1">
                  drag file here or click to upload
                </p>
                <span className="typo-caption-regular text-white px-2.5 py-1 rounded-4xl bg-secondary-500">
                  Browse File
                </span>
              </>
            )}
          </div>
        </label>
      ) : (
        <div className="border border-gray-200 rounded-lg p-4 bg-white">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              {previewUrl && isImage ? (
                <img
                  crossOrigin="anonymous"
                  src={previewUrl}
                  alt="Preview"
                  className={`${previewSizeClasses[previewSize]} object-cover rounded-lg border border-gray-200`}
                  onError={() => {
                    console.error('Failed to load image:', previewUrl);
                    setPreviewUrl(null);
                  }}
                />
              ) : (
                <div
                  className={`${previewSizeClasses[previewSize]} flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200`}
                >
                  {isImage ? (
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  ) : (
                    <FileIcon className="w-8 h-8 text-gray-400" />
                  )}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              {showFileName && displayName && (
                <>
                  <p className="text-sm font-medium text-gray-900 truncate" title={displayName}>
                    {displayName}
                  </p>
                  {displaySize && (
                    <p className="text-xs text-gray-500 mt-1">{formatFileSize(displaySize)}</p>
                  )}
                  {backendFile && <p className="text-xs text-blue-600 mt-1">From server</p>}
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleDeleteFile}
              className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
              title="Remove file"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Replace file option */}
          <label
            htmlFor={name}
            className="inline-flex items-center px-3 py-2 mt-3 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 cursor-pointer transition-colors"
          >
            <Upload className="w-3 h-3 mr-1" />
            {backendFile ? 'Replace file' : 'Change file'}
          </label>
        </div>
      )}

      <input
        accept={allowedTypes.join(',')}
        id={name}
        type="file"
        className="hidden"
        onChange={handleFileChange}
        ref={fileInputRef}
        {...props}
      />

      {meta.touched && meta.error && (
        <ErrorMessage name={name} component="div" className="text-red-500 text-sm" />
      )}
    </div>
  );
};
