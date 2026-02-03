import React from 'react';
import { motion } from 'framer-motion';
import { Editor } from '@tiptap/react';
import { Wand2, RotateCcw, Expand, Shrink, Palette } from 'lucide-react';

interface InlineEditorProps {
  selectedText: string;
  onEdit: (action: string) => void;
  position: { from: number; to: number } | null;
  editor: Editor;
}

export const InlineEditor: React.FC<InlineEditorProps> = ({ 
  selectedText, 
  onEdit, 
  position, 
  editor 
}) => {
  if (!position || !selectedText) return null;

  const coords = editor.view.coordsAtPos(position.from);

  const actions = [
    { icon: Wand2, label: 'Improve', action: 'improve' },
    { icon: RotateCcw, label: 'Rewrite', action: 'rewrite' },
    { icon: Expand, label: 'Expand', action: 'expand' },
    { icon: Shrink, label: 'Shorten', action: 'shorten' },
    { icon: Palette, label: 'Change tone', action: 'tone' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="absolute z-40 bg-white border border-gray-200 rounded-lg shadow-lg p-2 flex space-x-1"
      style={{
        top: coords.bottom + 10,
        left: Math.max(10, coords.left - 100),
      }}
    >
      {actions.map(({ icon: Icon, label, action }) => (
        <button
          key={action}
          onClick={() => onEdit(action)}
          className="flex items-center space-x-1 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded transition-colors"
          title={label}
        >
          <Icon className="h-3 w-3" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </motion.div>
  );
};