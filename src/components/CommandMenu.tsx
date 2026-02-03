import React from 'react';
import { motion } from 'framer-motion';
import { Editor } from '@tiptap/react';
import { FileText, List, Globe, BarChart3, Wand2, Hash } from 'lucide-react';

interface CommandMenuProps {
  position: { x: number; y: number };
  onClose: () => void;
  onInsertBlock: (blockType: string) => void;
  editor: Editor;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ 
  position, 
  onClose, 
  onInsertBlock,
  editor 
}) => {
  const commands = [
    {
      id: 'heading',
      icon: Hash,
      label: 'Heading',
      description: 'Add a heading',
      action: () => {
        editor.chain().focus().toggleHeading({ level: 2 }).run();
        onClose();
      }
    },
    {
      id: 'ai-complete',
      icon: Wand2,
      label: 'AI Complete',
      description: 'Let AI continue writing',
      action: () => {
        // Trigger AI completion
        onClose();
      }
    },
    {
      id: 'summary-block',
      icon: FileText,
      label: 'Summary Block',
      description: 'Auto-updating document summary',
      action: () => {
        onInsertBlock('summary');
        onClose();
      }
    },
    {
      id: 'outline-block',
      icon: List,
      label: 'Outline Block',
      description: 'Generate document outline',
      action: () => {
        onInsertBlock('outline');
        onClose();
      }
    },
    {
      id: 'translation-block',
      icon: Globe,
      label: 'Translation Block',
      description: 'Live translation of content',
      action: () => {
        onInsertBlock('translation');
        onClose();
      }
    },
    {
      id: 'analysis-block',
      icon: BarChart3,
      label: 'Analysis Block',
      description: 'Writing analysis and metrics',
      action: () => {
        onInsertBlock('analysis');
        onClose();
      }
    },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Menu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="absolute z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-64"
        style={{
          top: position.y + 10,
          left: position.x,
        }}
      >
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          AI Commands
        </div>
        
        {commands.map((command) => (
          <button
            key={command.id}
            onClick={command.action}
            className="w-full px-3 py-2 text-left hover:bg-gray-100 transition-colors flex items-center space-x-3"
          >
            <command.icon className="h-4 w-4 text-gray-500" />
            <div>
              <div className="font-medium text-sm text-gray-900">
                {command.label}
              </div>
              <div className="text-xs text-gray-500">
                {command.description}
              </div>
            </div>
          </button>
        ))}
      </motion.div>
    </>
  );
};