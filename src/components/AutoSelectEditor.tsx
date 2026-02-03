import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Editor } from '@tiptap/react';
import { Wand2, RotateCcw, Expand, Shrink, Palette, Zap } from 'lucide-react';

interface AutoSelectEditorProps {
  editor: Editor;
  onEdit: (text: string, action: string, position: { from: number; to: number }) => void;
}

export const AutoSelectEditor: React.FC<AutoSelectEditorProps> = ({ editor, onEdit }) => {
  const [selectedText, setSelectedText] = useState('');
  const [selectionRange, setSelectionRange] = useState<{ from: number; to: number } | null>(null);
  const [showActions, setShowActions] = useState(false);
  const [autoSelectEnabled, setAutoSelectEnabled] = useState(true);
  const [customPrompt, setCustomPrompt] = useState('');

  useEffect(() => {
    // Load auto-select setting
    const savedSettings = localStorage.getItem('writeaway-settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setAutoSelectEnabled(settings.autoSelectEdit ?? true);
    }

    const handleSettingsUpdate = (event: CustomEvent) => {
      setAutoSelectEnabled(event.detail.autoSelectEdit ?? true);
    };

    window.addEventListener('settings-updated', handleSettingsUpdate);
    return () => window.removeEventListener('settings-updated', handleSettingsUpdate);
  }, []);

  useEffect(() => {
    if (!editor || !autoSelectEnabled) return;

    const handleSelectionUpdate = () => {
      const { from, to } = editor.state.selection;
      const text = editor.state.doc.textBetween(from, to);
      
      if (text && text.length > 0 && text.trim().length > 3) {
        setSelectedText(text);
        setSelectionRange({ from, to });
        setShowActions(true);
      } else {
        setSelectedText('');
        setSelectionRange(null);
        setShowActions(false);
      }
    };

    editor.on('selectionUpdate', handleSelectionUpdate);
    return () => editor.off('selectionUpdate', handleSelectionUpdate);
  }, [editor, autoSelectEnabled]);

  const handleAction = (action: string) => {
    if (selectedText && selectionRange) {
      onEdit(selectedText, action, selectionRange);
      setShowActions(false);
    }
  };

  const handleCustomApply = () => {
    if (selectedText && selectionRange && customPrompt.trim().length > 0) {
      onEdit(selectedText, `custom:${customPrompt.trim()}`, selectionRange);
      setShowActions(false);
      setCustomPrompt('');
    }
  };

  const actions = [
    { 
      icon: Wand2, 
      label: 'Improve', 
      action: 'improve',
      description: 'Enhance clarity and flow'
    },
    { 
      icon: RotateCcw, 
      label: 'Rewrite', 
      action: 'rewrite',
      description: 'Completely rewrite'
    },
    { 
      icon: Expand, 
      label: 'Expand', 
      action: 'expand',
      description: 'Add more detail'
    },
    { 
      icon: Shrink, 
      label: 'Shorten', 
      action: 'shorten',
      description: 'Make more concise'
    },
    { 
      icon: Palette, 
      label: 'Tone', 
      action: 'tone',
      description: 'Adjust writing tone'
    },
    { 
      icon: Zap, 
      label: 'Fix', 
      action: 'fix',
      description: 'Fix grammar & style'
    },
  ];

  if (!showActions || !selectionRange || !autoSelectEnabled) return null;

  const coords = editor.view.coordsAtPos(selectionRange.from);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: -10 }}
        className="absolute z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-2"
        style={{
          top: coords.bottom + 10,
          left: Math.max(10, coords.left - 150),
          minWidth: '300px',
        }}
      >
        <div className="text-xs text-gray-500 mb-2 px-2">
          Selected: "{selectedText.slice(0, 30)}{selectedText.length > 30 ? '...' : ''}"
        </div>
        
        <div className="grid grid-cols-2 gap-1">
          {actions.map(({ icon: Icon, label, action, description }) => (
            <button
              key={action}
              onClick={() => handleAction(action)}
              className="flex items-center space-x-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-100 rounded transition-colors text-left"
              title={description}
            >
              <Icon className="h-3 w-3 text-gray-500" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Custom prompt inline input */}
        <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-100">
          <div className="text-xs text-gray-500 mb-1">Custom instruction</div>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g., Make it more persuasive and add two examples"
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleCustomApply}
              className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Apply
            </button>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-2 pt-2">
          <button
            onClick={() => setShowActions(false)}
            className="w-full text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Press Esc to close
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};