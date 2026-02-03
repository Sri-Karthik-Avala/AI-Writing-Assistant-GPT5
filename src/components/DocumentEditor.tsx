import React, { useState, useCallback, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Typography from '@tiptap/extension-typography';
import CharacterCount from '@tiptap/extension-character-count';
import { motion, AnimatePresence } from 'framer-motion';

import { GhostText } from './GhostText';
import { InlineEditor } from './InlineEditor';
import { AutoSelectEditor } from './AutoSelectEditor';
import { AIBlocks } from './AIBlocks';
import { SidebarChat } from './SidebarChat';
import { CommandMenu } from './CommandMenu';
import { useAICompletion } from '../hooks/useAICompletion';
import { useInlineEdits } from '../hooks/useInlineEdits';

export const DocumentEditor: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showCommandMenu, setShowCommandMenu] = useState(false);
  const [commandMenuPosition, setCommandMenuPosition] = useState({ x: 0, y: 0 });

  const { 
    ghostText, 
    isLoading: completionLoading, 
    requestCompletion 
  } = useAICompletion();

  const {
    inlineEdit,
    isEditing,
    acceptEdit,
    rejectEdit,
    requestEdit
  } = useInlineEdits();

  const editor = useEditor({
    extensions: [
      StarterKit,
      Typography,
      CharacterCount,
      Placeholder.configure({
        placeholder: 'Start writing... Press "/" for AI commands',
      }),
    ],
    content: `
      <h1>Welcome to WriteAway AI</h1>
      <p>This is your intelligent writing companion. Start typing to see AI completions, select text for inline edits, or use "/" to insert AI blocks.</p>
      <p></p>
    `,
    onUpdate: ({ editor }) => {
      // Trigger AI completion on content change
      const text = editor.getText();
      const cursor = editor.state.selection.from;
      requestCompletion(text, cursor);
    },
  });

  const handleTabCompletion = useCallback(() => {
    if (editor && ghostText) {
      const { from } = editor.state.selection;
      editor.chain().focus().insertContentAt(from, ghostText).run();
    }
  }, [editor, ghostText]);

  const handleSlashCommand = useCallback((position: { x: number; y: number }) => {
    setCommandMenuPosition(position);
    setShowCommandMenu(true);
  }, []);

  const handleInlineEdit = useCallback((action: string) => {
    const { from, to } = editor.state.selection;
    const text = editor.state.doc.textBetween(from, to);
    
    if (text && editor) {
      requestEdit(text, action, { from, to });
    }
  }, [editor, requestEdit]);

  const handleAutoSelectEdit = useCallback((text: string, action: string, position: { from: number; to: number }) => {
    requestEdit(text, action, position);
  }, [requestEdit]);

  const handleAcceptInlineEdit = useCallback(() => {
    if (inlineEdit && editor) {
      editor.chain()
        .focus()
        .setTextSelection(inlineEdit.position)
        .deleteSelection()
        .insertContent(inlineEdit.newText)
        .run();
      acceptEdit();
    }
  }, [inlineEdit, editor, acceptEdit]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && ghostText && !e.shiftKey) {
        e.preventDefault();
        handleTabCompletion();
      }
      
      if (e.key === '/' && editor?.isFocused) {
        const coords = editor.view.coordsAtPos(editor.state.selection.from);
        handleSlashCommand({ x: coords.left, y: coords.bottom });
      }

      if (e.key === 'Escape') {
        setShowCommandMenu(false);
        if (inlineEdit) {
          rejectEdit();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [ghostText, handleTabCompletion, handleSlashCommand, editor, inlineEdit, rejectEdit]);

  if (!editor) return null;

  return (
    <div className="flex h-screen pt-16">
      <div className="flex-1 flex">
        <div className="flex-1 max-w-4xl mx-auto px-6 py-8 relative">
          <div className="relative">
            <EditorContent 
              editor={editor} 
              className="prose prose-lg max-w-none focus:outline-none"
            />
            
            {/* Ghost Text Overlay */}
            {ghostText && (
              <GhostText
                text={ghostText}
                position={editor.state.selection.from}
                editor={editor}
              />
            )}

            {/* Inline Edit Interface */}
            <AutoSelectEditor
              editor={editor}
              onEdit={(text, action, pos) => {
                // Show suggestion inline by inserting decorated HTML placeholder before accept
                requestEdit(text, action, pos);
                // For visual effect, insert the decorated span next to selection (on accept we replace fully)
                // We rely on the overlay controls for accept/reject, not the old box
              }}
            />

            {/* Inline Suggestion Controls (in-editor) */}
            {inlineEdit && (
              <div
                className="ai-suggestion-controls ProseMirror-widget"
                style={{
                  position: 'absolute',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  margin: '12px auto 20px',
                  padding: '12px 20px',
                  background: 'linear-gradient(135deg, rgba(59,130,246,1) 0%, rgba(59,130,246,0.8) 100%)',
                  color: 'white',
                  borderRadius: '12px',
                  fontSize: '0.875rem',
                  boxShadow: 'rgba(0, 0, 0, 0.1) 0px 8px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px',
                  border: '1px solid rgba(255,255,255,0.15)',
                  maxWidth: '800px',
                  top: inlineEdit.position ? editor.view.coordsAtPos(inlineEdit.position.from).top - 60 : 0,
                  left: Math.max(10, inlineEdit.position ? editor.view.coordsAtPos(inlineEdit.position.from).left - 20 : 10),
                  zIndex: 50,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 500 }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>AI Suggestion</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>{inlineEdit.summary || 'Changes proposed'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button
                    onClick={handleAcceptInlineEdit}
                    style={{
                      background: 'rgba(34,197,94,0.9)',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 12px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  >
                    Accept
                  </button>
                  <button
                    onClick={rejectEdit}
                    style={{
                      background: 'rgba(239,68,68,0.9)',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 12px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  >
                    Reject
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* AI Blocks */}
          <AIBlocks editor={editor} />

          {/* Command Menu */}
          <AnimatePresence>
            {showCommandMenu && (
              <CommandMenu
                position={commandMenuPosition}
                onClose={() => setShowCommandMenu(false)}
                onInsertBlock={(blockType) => {
                  // Handle block insertion
                  setShowCommandMenu(false);
                }}
                editor={editor}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar Chat */}
        <AnimatePresence>
          {isChatOpen && (
            <SidebarChat onClose={() => setIsChatOpen(false)} editor={editor} />
          )}
        </AnimatePresence>
      </div>

      {/* Chat Toggle */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}
    </div>
  );
};