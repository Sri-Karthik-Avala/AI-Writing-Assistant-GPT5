import React from 'react';
import { useState } from 'react';
import { DocumentEditor } from './components/DocumentEditor';
import { Header } from './components/Header';
import { Settings } from './components/Settings';
import './index.css';

function App() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSettingsClick={() => setShowSettings(true)} />
      <DocumentEditor />
      <Settings 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
    </div>
  );
}

export default App;