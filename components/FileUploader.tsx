
import React, { useState } from 'react';

interface FileUploaderProps {
  label: string;
  id: string;
  onImageSelect: (base64: string) => void;
  preview: string | null;
  placeholderText?: string;
  dropText?: string;
}

const FileUploader: React.FC<FileUploaderProps> = ({ 
  label, id, onImageSelect, preview, placeholderText, dropText 
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">{label}</label>
      <div 
        className={`relative h-64 w-full glass-panel rounded-3xl flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 ${
          isDragging ? 'border-white/40 ring-4 ring-white/5 scale-[0.98]' : 'border-white/5'
        } ${preview ? 'border-transparent' : 'border-dashed border-2'}`}
        onClick={() => document.getElementById(id)?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center p-6">
            <div className={`w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-2xl transition-colors ${isDragging ? 'bg-white text-black' : 'bg-white/5 text-gray-500'}`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-xs font-medium text-gray-400">
              {isDragging ? (dropText || 'Drop Here') : (placeholderText || 'Click or drag photo')}
            </p>
          </div>
        )}
        <input 
          type="file" 
          id={id} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange} 
        />
      </div>
    </div>
  );
};

export default FileUploader;
