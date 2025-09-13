import React, { useState, useRef } from 'react';
import { useResume } from '../contexts/ResumeContext';
import { resumeAPI } from '../services/api';
import { toast } from 'react-hot-toast';
import { DocumentArrowUpIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function UploadResume({ onNext }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const fileInputRef = useRef(null);
  const { dispatch, setIsProcessing } = useResume();

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(selectedFile.type)) {
        toast.error('Please upload a PDF or DOCX file');
        return;
      }

      // Validate file size (5MB limit)
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }

      setFile(selectedFile);
      setUploadComplete(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      const event = { target: { files: [droppedFile] } };
      handleFileSelect(event);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const processResume = async () => {
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    try {
      setUploading(true);
      setIsProcessing(true);

      const response = await resumeAPI.processResume({ file }, true);

      if (response.success) {
        // Load the extracted resume data
        dispatch({ type: 'LOAD_RESUME', payload: response.data });
        setUploadComplete(true);
        toast.success('Resume processed successfully!');

        // Auto-advance after a short delay
        setTimeout(() => {
          onNext();
        }, 1500);
      } else {
        toast.error(response.message || 'Failed to process resume');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to process resume. Please try again.');
    } finally {
      setUploading(false);
      setIsProcessing(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setUploadComplete(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Upload Your Resume
        </h2>
        <p className="text-lg text-gray-600">
          Upload your existing resume (PDF or DOCX) and our AI will extract and enhance your information
        </p>
      </div>

      <div className="card">
        {!file ? (
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-primary-400 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Drop your resume here or click to browse
            </h3>
            <p className="text-gray-500 mb-4">
              Supports PDF and DOCX files up to 5MB
            </p>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.docx"
              onChange={handleFileSelect}
            />
            <button className="btn-primary">
              Choose File
            </button>
          </div>
        ) : (
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              {uploadComplete ? (
                <CheckCircleIcon className="h-12 w-12 text-green-500" />
              ) : (
                <DocumentArrowUpIcon className="h-12 w-12 text-primary-600" />
              )}
            </div>

            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {file.name}
            </h3>
            <p className="text-gray-500 mb-4">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>

            {uploadComplete ? (
              <div className="space-y-4">
                <p className="text-green-600 font-medium">
                  ✓ Resume processed successfully!
                </p>
                <button
                  onClick={onNext}
                  className="btn-primary"
                >
                  Continue to Edit
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={processResume}
                    disabled={uploading}
                    className="btn-primary"
                  >
                    {uploading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      'Process Resume'
                    )}
                  </button>

                  <button
                    onClick={removeFile}
                    disabled={uploading}
                    className="btn-secondary"
                  >
                    Remove
                  </button>
                </div>

                <p className="text-sm text-gray-500">
                  Our AI will extract your information and make it ATS-friendly
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-4">
          Don't have a resume to upload?
        </p>
        <button
          onClick={onNext}
          className="btn-secondary"
        >
          Create New Resume
        </button>
      </div>
    </div>
  );
}
