import { useState } from 'react';
import { Upload, File, X, FileText, Image as ImageIcon } from 'lucide-react';
import api from '../api/axios';

export default function DocumentUpload({ patientId, appointmentId, onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState('other');
  const [description, setDescription] = useState('');

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 2MB for better compatibility)
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }

      // Check file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only PDF and image files (JPG, PNG) are allowed');
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a file');
      return;
    }

    setUploading(true);

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Data = reader.result;

        await api.post('/documents/upload', {
          patientId,
          appointmentId,
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileData: base64Data,
          category,
          description
        });

        alert('Document uploaded successfully!');
        setSelectedFile(null);
        setDescription('');
        setCategory('other');
        if (onUploadSuccess) onUploadSuccess();
      };

      reader.readAsDataURL(selectedFile);
    } catch (error) {
      alert('Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = () => {
    if (!selectedFile) return <File className="w-8 h-8 text-navy-400" />;
    
    if (selectedFile.type === 'application/pdf') {
      return <FileText className="w-8 h-8 text-red-500" />;
    }
    return <ImageIcon className="w-8 h-8 text-blue-500" />;
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-navy-800 dark:text-ice-100 mb-4">
        Upload Medical Documents
      </h3>

      {/* File Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
          Select File (PDF or Image, max 2MB)
        </label>
        <div className="relative">
          <input
            type="file"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-ice-300 dark:border-navy-600 rounded-lg cursor-pointer hover:border-ice-500 dark:hover:border-ice-500 transition-all"
          >
            <Upload className="w-6 h-6 text-ice-500" />
            <span className="text-navy-700 dark:text-navy-200">
              {selectedFile ? selectedFile.name : 'Click to select file'}
            </span>
          </label>
        </div>
      </div>

      {/* Selected File Preview */}
      {selectedFile && (
        <div className="mb-4 p-4 bg-ice-50 dark:bg-navy-700 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getFileIcon()}
            <div>
              <p className="font-medium text-navy-800 dark:text-ice-100">{selectedFile.name}</p>
              <p className="text-sm text-navy-600 dark:text-navy-300">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedFile(null)}
            className="text-red-500 hover:text-red-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Category */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
          Document Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="glass-input w-full"
        >
          <option value="lab-report">Lab Report</option>
          <option value="prescription">Previous Prescription</option>
          <option value="scan">Scan/MRI/CT</option>
          <option value="xray">X-Ray</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-navy-700 dark:text-navy-200">
          Description (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add any notes about this document..."
          className="glass-input w-full"
          rows="3"
        />
      </div>

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!selectedFile || uploading}
        className="glass-button w-full flex items-center justify-center gap-2"
      >
        <Upload className="w-4 h-4" />
        {uploading ? 'Uploading...' : 'Upload Document'}
      </button>
    </div>
  );
}
