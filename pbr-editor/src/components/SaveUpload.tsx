import React from 'react';
import type { ChangeEvent } from 'react';
import { parseSaveFile } from '../utils/saveParser';
import type { SaveFile } from '../utils/saveStructures';

interface SaveUploadProps {
  onSaveLoaded: (save: SaveFile) => void;
}

export const SaveUpload: React.FC<SaveUploadProps> = ({ onSaveLoaded }) => {
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      const save = await parseSaveFile(buffer);
      onSaveLoaded(save);
    } catch (error) {
      console.error("Failed to load save file:", error);
      alert("Error loading save file. Please make sure it's a valid Pokemon save.");
    }
  };

  return (
    <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
      <h2 className="text-xl font-bold mb-4">Upload Save File</h2>
      <p className="mb-4 text-gray-600">Select your PBR (PbrSaveData) or Mainline save file</p>
      <input
        type="file"
        onChange={handleFileChange}
        className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100"
      />
    </div>
  );
};
