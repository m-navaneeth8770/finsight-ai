"use client";

import React, { useState, useCallback } from "react";

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  isLoading?: boolean;
}

export default function FileUpload({ onFileUpload, isLoading = false }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const validateFiles = (files: FileList | null) => {
    if (!files) return [];
    
    const validFiles: File[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type === "application/pdf" || file.type === "text/plain") {
        validFiles.push(file);
      }
    }
    
    if (validFiles.length === 0) {
      alert("Please upload PDF or text files only");
    } else if (validFiles.length < files.length) {
      alert(`${files.length - validFiles.length} file(s) were skipped (only PDF and TXT files are supported)`);
    }
    
    return validFiles;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = validateFiles(e.dataTransfer.files);
    if (files.length > 0) {
      setSelectedFiles(files);
      onFileUpload(files);
    }
  }, [onFileUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = validateFiles(e.target.files);
    if (files.length > 0) {
      setSelectedFiles(files);
      onFileUpload(files);
    }
  }, [onFileUpload]);

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
  };

  return (
    <div className="w-full animate-fade-in-up">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 backdrop-blur-xl ${
          isDragging
            ? "border-blue-500 bg-blue-500/20 shadow-2xl shadow-blue-500/20 scale-[1.02]"
            : "border-slate-700 bg-slate-900/60 hover:border-slate-600 hover:bg-slate-900/70"
        } ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".pdf,.txt"
          onChange={handleFileInput}
          disabled={isLoading}
          multiple
        />
        
        <div className="flex flex-col items-center">
          <div className="p-6 bg-blue-500/10 rounded-2xl mb-6">
            <svg
              className="w-20 h-20 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>
          
          {selectedFiles.length > 0 ? (
            <div className="mb-6 w-full">
              <p className="text-white font-bold text-xl mb-4">
                {selectedFiles.length} file(s) selected
              </p>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {selectedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 text-left border border-slate-700 hover:border-slate-600 transition-all duration-200 hover:scale-[1.01]"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold truncate">
                        {file.name}
                      </p>
                      <p className="text-slate-400 text-sm mt-1">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                    {!isLoading && (
                      <button
                        onClick={() => removeFile(index)}
                        className="ml-3 p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="text-white text-2xl font-bold mb-3">
                Drop your documents here
              </p>
              <p className="text-slate-400 text-lg mb-6">
                or click to browse (multiple files supported)
              </p>
            </>
          )}
          
          <label
            htmlFor="file-upload"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-bold cursor-pointer transition-all duration-200 shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105"
          >
            {selectedFiles.length > 0 ? "Choose Different Files" : "Select Files"}
          </label>
          
          <p className="text-slate-500 text-sm mt-6">
            Supports PDF and TXT files • Multiple files allowed
          </p>
        </div>
      </div>
    </div>
  );
}
