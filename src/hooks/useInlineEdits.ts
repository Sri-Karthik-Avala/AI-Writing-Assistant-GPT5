import { useState, useCallback } from 'react';
import { openAIService } from '../services/openai';

interface InlineEdit {
  originalText: string;
  newText: string;
  action: string;
  position: { from: number; to: number };
  decoratedHTML?: string;
  summary?: string;
}

interface InlineEditsState {
  inlineEdit: InlineEdit | null;
  isEditing: boolean;
}

export const useInlineEdits = () => {
  const [state, setState] = useState<InlineEditsState>({
    inlineEdit: null,
    isEditing: false,
  });

  const requestEdit = useCallback((
    text: string, 
    action: string, 
    position: { from: number; to: number }
  ) => {
    setState({ inlineEdit: null, isEditing: true });

    // Process with AI or fallback
    setTimeout(async () => {
      try {
        let editedText: string;
        
        if (openAIService.isConfigured()) {
          const instruction = getInstructionForAction(action);
          editedText = await openAIService.editText({
            text,
            instruction,
          });
        } else {
          editedText = generateEditedText(text, action);
        }
        const { html, summary } = buildDecoratedHTML(text, editedText);

        setState({
          inlineEdit: {
            originalText: text,
            newText: editedText,
            action,
            position,
            decoratedHTML: html,
            summary,
          },
          isEditing: false,
        });
      } catch (error) {
        console.error('Edit error:', error);
        setState({ inlineEdit: null, isEditing: false });
      }
    }, 1500);
  }, []);

  const acceptEdit = useCallback(() => {
    setState({ inlineEdit: null, isEditing: false });
  }, []);

  const rejectEdit = useCallback(() => {
    setState({ inlineEdit: null, isEditing: false });
  }, []);

  return {
    ...state,
    requestEdit,
    acceptEdit,
    rejectEdit,
  };
};

function getInstructionForAction(action: string): string {
  // Support custom freeform prompt passed as action prefixed with 'custom:'
  if (action.startsWith('custom:')) {
    return action.slice('custom:'.length).trim() || 'Improve this text.';
  }
  switch (action) {
    case 'improve':
      return 'Improve the clarity, flow, and overall quality of this text while maintaining its original meaning.';
    case 'rewrite':
      return 'Completely rewrite this text to express the same ideas in a different way.';
    case 'expand':
      return 'Expand this text with additional details, examples, or explanations.';
    case 'shorten':
      return 'Make this text more concise while preserving all key information.';
    case 'tone':
      return 'Adjust the tone of this text to be more professional and engaging.';
    case 'fix':
      return 'Fix any grammar, spelling, or style issues in this text.';
    default:
      return 'Improve this text.';
  }
}

function generateEditedText(text: string, action: string): string {
  switch (action) {
    case 'improve':
      return `Enhanced version: ${text.charAt(0).toUpperCase() + text.slice(1)} with improved clarity and flow.`;
    
    case 'rewrite':
      return `Rewritten: ${text.split(' ').reverse().join(' ')} (restructured for better impact).`;
    
    case 'expand':
      return `${text} Additionally, this concept extends further to encompass broader implications and detailed considerations that enhance overall understanding.`;
    
    case 'shorten':
      return text.split(' ').slice(0, Math.max(1, Math.floor(text.split(' ').length / 2))).join(' ') + '.';
    
    case 'tone':
      return `${text.replace(/\./g, '!')} (adjusted for a more enthusiastic tone)`;
    
    default:
      return `Improved: ${text}`;
  }
}

function buildDecoratedHTML(originalText: string, newText: string): { html: string; summary: string } {
  if (!originalText || !newText) {
    return { html: '', summary: 'No changes proposed' };
  }
  if (originalText === newText) {
    return { html: '', summary: 'No changes proposed' };
  }
  // Very lightweight diff: if newText contains original, treat as insertion; if shorter, treat as deletion.
  // This is a placeholder until a richer word-level diff is added.
  let html = '';
  let summary = '';
  if (newText.length > originalText.length) {
    html = `<span class="ai-suggestion-inline-insert" contenteditable="false" style="background: rgba(34, 197, 94, 0.15); border-radius: 4px; padding: 2px 4px; margin: 0 1px;">${escapeHtml(newText)}</span>`;
    summary = 'Added content';
  } else if (newText.length < originalText.length) {
    html = `<span class="ai-suggestion-delete" style="text-decoration: line-through; background: rgba(239, 68, 68, 0.12); border-radius: 3px; padding: 1px 2px;">${escapeHtml(originalText)}</span>`;
    summary = 'Removed content';
  } else {
    html = `<span class="ai-suggestion-inline-insert" contenteditable="false" style="background: rgba(34, 197, 94, 0.15); border-radius: 4px; padding: 2px 4px; margin: 0 1px;">${escapeHtml(newText)}</span>`;
    summary = 'Rewrote content';
  }
  return { html, summary };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}