import React from 'react';
import { FileText, Users, Share2, Settings } from 'lucide-react';

interface HeaderProps {
  onSettingsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-blue-600" />
          <h1 className="text-xl font-semibold text-gray-900">WriteAway AI</h1>
        </div>
        <div className="hidden md:flex items-center space-x-1 text-sm text-gray-500">
          <span>Untitled Document</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
          <Users className="h-4 w-4" />
          <span>Share</span>
        </button>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
          <Share2 className="h-4 w-4" />
        </button>
        <button 
          onClick={onSettingsClick}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};