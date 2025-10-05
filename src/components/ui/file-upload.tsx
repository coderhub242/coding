import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from './button';
import { Progress } from './progress';
import { X, Upload, FileImage } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onFileRemove?: () => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  currentFile?: string | null;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  onFileRemove,
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
  maxSize = 5 * 1024 * 1024, // 5MB
  currentFile,
  disabled = false,
  className,
  placeholder = 'Drop your file here or click to browse'
}) => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setIsUploading(true);
      setUploadProgress(0);
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            setIsUploading(false);
            onFileSelect(acceptedFiles[0]);
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
    disabled: disabled || isUploading
  });

  const handleRemove = () => {
    setUploadProgress(0);
    onFileRemove?.();
  };

  return (
    <div className={cn('w-full', className)}>
      {currentFile ? (
        <div className="relative">
          <div className="flex items-center gap-3 p-4 border border-border rounded-lg bg-muted/50">
            <FileImage className="h-8 w-8 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm font-medium">File uploaded</p>
              <p className="text-xs text-muted-foreground">Ready to use</p>
            </div>
            {onFileRemove && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleRemove}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
            isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50',
            disabled && 'opacity-50 cursor-not-allowed',
            isUploading && 'pointer-events-none'
          )}
        >
          <input {...getInputProps()} />
          
          <div className="flex flex-col items-center gap-4">
            <Upload className="h-12 w-12 text-muted-foreground" />
            
            <div>
              <p className="text-lg font-medium">
                {isDragActive ? 'Drop the file here' : placeholder}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Max file size: {Math.round(maxSize / (1024 * 1024))}MB
              </p>
            </div>
            
            {!isDragActive && (
              <Button type="button" variant="outline" disabled={disabled || isUploading}>
                Browse Files
              </Button>
            )}
          </div>
          
          {isUploading && (
            <div className="mt-4">
              <Progress value={uploadProgress} className="w-full" />
              <p className="text-xs text-muted-foreground mt-1">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}
        </div>
      )}
      
      {fileRejections.length > 0 && (
        <div className="mt-2">
          {fileRejections.map(({ file, errors }) => (
            <div key={file.name} className="text-sm text-destructive">
              {errors.map(error => (
                <p key={error.code}>
                  {error.code === 'file-too-large' 
                    ? `File too large (max ${Math.round(maxSize / (1024 * 1024))}MB)`
                    : error.message
                  }
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};