import React, { useState, useEffect, useRef } from 'react';
import { Editor } from '@tiptap/react';
import { motion } from 'framer-motion';
import { FileText, List, Globe, BarChart3 } from 'lucide-react';
import { openAIService } from '../services/openai';

interface AIBlocksProps {
  editor: Editor;
}

interface AIBlock {
  id: string;
  type: 'summary' | 'outline' | 'translation' | 'analysis';
  content: string;
  position: number;
  isUpdating: boolean;
}

export const AIBlocks: React.FC<AIBlocksProps> = ({ editor }) => {
  const [blocks, setBlocks] = useState<AIBlock[]>([]);
  const blocksRef = useRef<AIBlock[]>([]);

  // Keep a synced ref of blocks to safely read current state in async flows
  const setBlocksAndRef = (updater: (current: AIBlock[]) => AIBlock[]) => {
    setBlocks(current => {
      const next = updater(current);
      blocksRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    // Simulate reactive blocks updating based on document changes
    const updateBlocks = async () => {
      const documentText = editor.getText();
      
      setBlocksAndRef(current => 
        current.map(block => ({
          ...block,
          isUpdating: true,
          content: generateBlockContent(block.type, documentText)
        }))
      );

      // Simulate AI processing time
      setTimeout(async () => {
        const currentSnapshot = blocksRef.current;
        const updatedBlocks = await Promise.all(currentSnapshot.map(async (block) => {
          let content: string;
          if (openAIService.isConfigured()) {
            try {
              content = await openAIService.generateBlockContent(block.type, documentText);
            } catch (error) {
              console.error('Block generation error:', error);
              content = generateBlockContent(block.type, documentText);
            }
          } else {
            content = generateBlockContent(block.type, documentText);
          }
          return { ...block, content, isUpdating: false };
        }));
        setBlocks(updatedBlocks);
        blocksRef.current = updatedBlocks;
      }, 1500);
    };

    const debouncedUpdate = debounce(updateBlocks, 1000);
    
    editor.on('update', debouncedUpdate);
    return () => editor.off('update', debouncedUpdate);
  }, [editor]);

  const generateBlockContent = (type: AIBlock['type'], documentText: string): string => {
    return generateFallbackBlockContent(type, documentText);
  };

  const generateFallbackBlockContent = (type: AIBlock['type'], documentText: string): string => {
    switch (type) {
      case 'summary':
        return `Summary: This document discusses ${documentText.split(' ').slice(0, 5).join(' ')}... (${documentText.split(' ').length} words)`;
      case 'outline':
        return `Outline:\n1. Introduction\n2. Main concepts\n3. Key insights\n4. Conclusion`;
      case 'translation':
        return `Translation (ES): Este documento discute...`;
      case 'analysis':
        return `Analysis: Readability: Good | Tone: Professional | Length: ${documentText.split(' ').length} words`;
      default:
        return 'AI processing...';
    }
  };

  const addBlock = (type: AIBlock['type']) => {
    const newBlock: AIBlock = {
      id: Date.now().toString(),
      type,
      content: generateBlockContent(type, editor.getText()),
      position: editor.state.selection.from,
      isUpdating: false,
    };
    
    setBlocks(current => [...current, newBlock]);
  };

  const removeBlock = (id: string) => {
    setBlocks(current => current.filter(block => block.id !== id));
  };

  const blockTypes = [
    { type: 'summary' as const, icon: FileText, label: 'Summary' },
    { type: 'outline' as const, icon: List, label: 'Outline' },
    { type: 'translation' as const, icon: Globe, label: 'Translation' },
    { type: 'analysis' as const, icon: BarChart3, label: 'Analysis' },
  ];

  return (
    <div className="mt-8 space-y-4">
      {/* Add Block Buttons */}
      <div className="flex flex-wrap gap-2">
        {blockTypes.map(({ type, icon: Icon, label }) => (
          <button
            key={type}
            onClick={() => addBlock(type)}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Icon className="h-4 w-4" />
            <span>Add {label}</span>
          </button>
        ))}
      </div>

      {/* AI Blocks */}
      <div className="space-y-3">
        {blocks.map((block) => (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 relative ${
              block.isUpdating ? 'animate-pulse' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  {blockTypes.find(b => b.type === block.type)?.icon && 
                    React.createElement(blockTypes.find(b => b.type === block.type)!.icon, {
                      className: "h-4 w-4 text-blue-600"
                    })
                  }
                  <span className="text-sm font-medium text-blue-900 capitalize">
                    AI {block.type}
                  </span>
                  {block.isUpdating && (
                    <span className="text-xs text-blue-600 animate-pulse">Updating...</span>
                  )}
                </div>
                <div className="text-sm text-gray-700 whitespace-pre-line">
                  {block.content}
                </div>
              </div>
              <button
                onClick={() => removeBlock(block.id)}
                className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ×
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Utility function
function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}