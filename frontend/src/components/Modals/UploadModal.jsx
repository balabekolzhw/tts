import React from 'react';
import { Upload } from 'lucide-react';

const UploadModal = ({ isOpen, onClose, onFileSelect }) => {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="text-center">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-gray-300 mb-4">
              <Upload className="w-10 h-10 text-gray-400" />
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-800">ЗАГРУЗИТЕ</h3>
          <p className="text-gray-600 mb-6">ФАЙЛ</p>
          <input
            type="file"
            className="hidden"
            id="file-upload"
            onChange={handleFileChange}
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer inline-block px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            Выбрать файл
          </label>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
