import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Wand2 } from 'lucide-react';
import { Editor } from '@tiptap/react';
import { openAIService } from '../services/openai';

interface SidebarChatProps {
  onClose: () => void;
  editor: Editor;
}

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  action?: {
    type: 'edit' | 'insert';
    text: string;
    position?: number;
  };
}

export const SidebarChat: React.FC<SidebarChatProps> = ({ onClose, editor }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hi! I\'m your AI writing partner. I can help you improve your document, generate content, or answer questions about your writing. What would you like to work on?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let aiText = '';
      let action: ChatMessage['action'] | undefined = undefined;
      const { from, to } = editor.state.selection;
      const selected = editor.state.doc.textBetween(from, to);
      const docText = editor.getText();

      if (openAIService.isConfigured() && selected) {
        // Treat chat input as instruction to edit the selected text
        aiText = await openAIService.editText({ text: selected, instruction: inputValue, maxTokens: 200 });
        action = { type: 'edit', text: aiText };
      } else if (openAIService.isConfigured()) {
        // Generate continuation using chat prompt as guidance
        const context = docText.slice(Math.max(0, from - 500), from);
        aiText = await openAIService.generateCompletion({ prompt: inputValue, context, maxTokens: 150 });
        action = { type: 'insert', text: aiText, position: from };
      } else {
        aiText = generateAIResponse(inputValue);
      }

      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiText || generateAIResponse(inputValue),
        timestamp: new Date(),
        action,
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (e) {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'There was an error contacting the AI. Please check API settings.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const applyAction = (action: ChatMessage['action']) => {
    if (!action || !editor) return;

    if (action.type === 'insert') {
      const position = action.position ?? editor.state.selection.from;
      editor.chain().focus().insertContentAt(position, action.text).run();
    } else if (action.type === 'edit') {
      const { from, to } = editor.state.selection;
      editor.chain().focus().setTextSelection({ from, to }).deleteSelection().insertContent(action.text).run();
    }
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed right-0 top-16 h-full w-80 bg-white border-l border-gray-200 shadow-lg z-30 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Wand2 className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">AI Writing Partner</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              {message.action && (
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <button
                    onClick={() => applyAction(message.action)}
                    className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                  >
                    Apply to document
                  </button>
                </div>
              )}
              <div className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 p-3 rounded-lg max-w-[85%]">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Ask AI about your writing..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputValue.trim()}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Ask me to improve, expand, or rewrite parts of your document
        </div>
      </div>
    </motion.div>
  );
};

// Helper functions
function generateAIResponse(input: string): string {
  const responses = [
    "I can help you improve that section. Would you like me to make it more concise or expand on the ideas?",
    "That's an interesting topic! I can help you develop those thoughts further or restructure for better clarity.",
    "I notice you're working on that section. I can suggest some improvements to make it more engaging.",
    "Great question! Let me analyze your document and provide some specific suggestions.",
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

function shouldIncludeAction(input: string): boolean {
  const actionKeywords = ['write', 'add', 'insert', 'create', 'expand', 'improve'];
  return actionKeywords.some(keyword => input.toLowerCase().includes(keyword));
}