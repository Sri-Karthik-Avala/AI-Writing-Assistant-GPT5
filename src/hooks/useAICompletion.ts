import { useState, useCallback, useRef } from 'react';
import { openAIService } from '../services/openai';

interface AICompletionState {
  ghostText: string;
  isLoading: boolean;
}

export const useAICompletion = () => {
  const [state, setState] = useState<AICompletionState>({
    ghostText: '',
    isLoading: false,
  });
  const [completionDelay, setCompletionDelay] = useState(1000);

  const timeoutRef = useRef<NodeJS.Timeout>();

  // Load settings and listen for updates
  useState(() => {
    const loadSettings = () => {
      const savedSettings = localStorage.getItem('writeaway-settings');
      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        setCompletionDelay(settings.completionDelay || 1000);
      }
    };

    loadSettings();
    
    const handleSettingsUpdate = (event: CustomEvent) => {
      setCompletionDelay(event.detail.completionDelay || 1000);
    };

    window.addEventListener('settings-updated', handleSettingsUpdate);
    return () => window.removeEventListener('settings-updated', handleSettingsUpdate);
  });
  const requestCompletion = useCallback((text: string, cursor: number) => {
    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Don't generate completions for very short text or if cursor is not at end
    if (text.length < 10 || cursor < text.length) {
      setState({ ghostText: '', isLoading: false });
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));

    // Debounce completion requests
    timeoutRef.current = setTimeout(async () => {
      try {
        if (openAIService.isConfigured()) {
          // Get context (last 200 characters before cursor)
          const contextStart = Math.max(0, cursor - 200);
          const context = text.slice(contextStart, cursor);
          const prompt = text.slice(Math.max(0, cursor - 50), cursor);
          
          const completion = await openAIService.generateCompletion({
            prompt,
            context,
            maxTokens: 50,
          });
          
          setState({
            ghostText: completion,
            isLoading: false,
          });
        } else {
          // Fallback to mock completions
          const completions = [
            ' and explore new possibilities.',
            ' with innovative solutions.',
            ' that can transform your workflow.',
            ' through advanced AI capabilities.',
            ' and enhance productivity significantly.',
          ];

          const randomCompletion = completions[Math.floor(Math.random() * completions.length)];
          
          setState({
            ghostText: randomCompletion,
            isLoading: false,
          });
        }

        // Clear ghost text after 10 seconds
        setTimeout(() => {
          setState(prev => ({ ...prev, ghostText: '' }));
        }, 10000);
      } catch (error) {
        console.error('Completion error:', error);
        setState({ ghostText: '', isLoading: false });
      }
    }, completionDelay);
  }, [completionDelay]);

  const clearCompletion = useCallback(() => {
    setState({ ghostText: '', isLoading: false });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  return {
    ...state,
    requestCompletion,
    clearCompletion,
  };
};