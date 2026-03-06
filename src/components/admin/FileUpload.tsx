import React, { useState } from 'react';
import { Upload, X, ImageIcon, Video, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface FileUploadProps {
  value: string;
  onChange: (url: string) => void;
  type?: 'image' | 'video';
  label?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  value, 
  onChange, 
  type = 'image', 
  label = 'Upload File' 
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (e.g., limit to 10MB for demonstration)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size too large. Please select a file under 10MB.');
      return;
    }

    setUploading(true);
    
    // Using FileReader to simulate an upload by creating a base64 data URL
    // In a production app, this would be an API call to S3/Cloudinary/Supabase Storage
    const reader = new FileReader();
    
    reader.onload = () => {
      const result = reader.result as string;
      onChange(result);
      setUploading(false);
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully`);
    };

    reader.onerror = () => {
      setUploading(false);
      toast.error('Failed to process file');
    };

    // Simulate network delay
    setTimeout(() => {
      reader.readAsDataURL(file);
    }, 800);
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">{label}</label>
      <div className="relative">
        {value ? (
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-video group">
            {type === 'image' || (!value.includes('video') && !value.endsWith('.mp4')) ? (
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <video src={value} className="w-full h-full object-cover" controls />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="text-white text-xs font-bold uppercase tracking-widest bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">Click to Change</span>
            </div>
            <button
              type="button"
              onClick={clearFile}
              className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-xl text-red-500 shadow-sm hover:bg-white hover:scale-110 transition-all z-10"
              title="Remove File"
            >
              <X size={18} />
            </button>
            <label className="absolute inset-0 cursor-pointer">
              <input 
                type="file" 
                className="hidden" 
                accept={type === 'image' ? 'image/*' : 'video/*,image/*'} 
                onChange={handleFileChange} 
                disabled={uploading} 
              />
            </label>
          </div>
        ) : (
          <label className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 hover:bg-slate-100 hover:border-amber-500/50 transition-all cursor-pointer ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="flex flex-col items-center justify-center p-6 text-center">
              {uploading ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="w-10 h-10 text-amber-600 animate-spin mb-3" />
                  <p className="text-sm text-slate-600 font-bold uppercase tracking-widest">Uploading Asset...</p>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm mb-4 text-amber-600">
                    {type === 'image' ? <ImageIcon size={28} /> : <Video size={28} />}
                  </div>
                  <p className="text-sm text-slate-700 font-bold">Select {type === 'image' ? 'Image' : 'Media'}</p>
                  <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest">Drag & drop or browse</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept={type === 'image' ? 'image/*' : 'video/*,image/*'} 
              onChange={handleFileChange} 
              disabled={uploading} 
            />
          </label>
        )}
      </div>
    </div>
  );
};

export default FileUpload;