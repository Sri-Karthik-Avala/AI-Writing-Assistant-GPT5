interface OpenAISettings {
  apiKey: string;
  model: string;
  maxTokens: number;
  verbosity?: 'low' | 'medium' | 'high';
  reasoningEffort?: 'minimal' | 'medium';
}

interface CompletionRequest {
  prompt: string;
  context?: string;
  maxTokens?: number;
}

interface EditRequest {
  text: string;
  instruction: string;
  maxTokens?: number;
}

class OpenAIService {
  private settings: OpenAISettings | null = null;

  constructor() {
    this.loadSettings();
    window.addEventListener('settings-updated', this.handleSettingsUpdate.bind(this));
  }

  private loadSettings() {
    const savedSettings = localStorage.getItem('writeaway-settings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      this.settings = {
        apiKey: parsed.openaiApiKey,
        model: parsed.openaiModel,
        maxTokens: parsed.maxTokens,
        verbosity: parsed.verbosity || 'medium',
        reasoningEffort: parsed.minimalReasoning ? 'minimal' : 'medium',
      };
    }
  }

  private handleSettingsUpdate(event: Event) {
    const settings = (event as CustomEvent).detail;
    this.settings = {
      apiKey: settings.openaiApiKey,
      model: settings.openaiModel,
      maxTokens: settings.maxTokens,
      verbosity: settings.verbosity || 'medium',
      reasoningEffort: settings.minimalReasoning ? 'minimal' : 'medium',
    };
  }

  private buildRequestBody(messages: any[], maxTokens?: number): any {
    const model = this.settings?.model || 'gpt-5-mini';
    const body: any = { model, messages };
    const isGpt5 = model.startsWith('gpt-5');
    if (isGpt5) {
      if (maxTokens) body.max_completion_tokens = maxTokens;
      // GPT-5 Mini specific parameters
      if (this.settings?.verbosity) body.verbosity = this.settings.verbosity;
      if (this.settings?.reasoningEffort === 'minimal') {
        body.reasoning = { effort: 'minimal' };
      }
      // Omit temperature/stop for gpt-5-mini as only default values are supported
    } else {
      if (maxTokens) body.max_tokens = maxTokens;
      body.temperature = 0.7;
    }
    return body;
  }

  private async makeRequest(endpoint: string, body: any): Promise<any> {
    if (!this.settings?.apiKey) {
      throw new Error('OpenAI API key not configured. Please check your settings.');
    }

    const response = await fetch(`https://api.openai.com/v1/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.settings.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
      throw new Error(error.error?.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async generateCompletion({ prompt, context, maxTokens }: CompletionRequest): Promise<string> {
    try {
      const systemPrompt = `You are an AI writing assistant. Continue the user's text naturally and concisely. Only provide the continuation, not the original text.`;
      
      const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Context: ${context || ''}\n\nContinue this text: ${prompt}` }
      ];

      const response = await this.makeRequest(
        'chat/completions', 
        this.buildRequestBody(messages, maxTokens || this.settings?.maxTokens || 150)
      );

      return response.choices[0]?.message?.content?.trim() || '';
    } catch (error) {
      console.error('OpenAI completion error:', error);
      return '';
    }
  }

  async editText({ text, instruction, maxTokens }: EditRequest): Promise<string> {
    try {
      const systemPrompt = `You are an AI writing assistant. Follow the user's instruction to edit the provided text. Return only the edited text, nothing else.`;
      
      const messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Instruction: ${instruction}\n\nText to edit: ${text}` }
      ];

      const response = await this.makeRequest(
        'chat/completions', 
        this.buildRequestBody(messages, maxTokens || this.settings?.maxTokens || 150)
      );

      return response.choices[0]?.message?.content?.trim() || text;
    } catch (error) {
      console.error('OpenAI edit error:', error);
      throw error;
    }
  }

  async generateBlockContent(blockType: string, documentText: string): Promise<string> {
    try {
      let instruction = '';
      
      switch (blockType) {
        case 'summary':
          instruction = 'Create a concise summary of the following document:';
          break;
        case 'outline':
          instruction = 'Create a structured outline of the following document:';
          break;
        case 'translation':
          instruction = 'Translate the following document to Spanish:';
          break;
        case 'analysis':
          instruction = 'Analyze the writing style, tone, and readability of the following document:';
          break;
        default:
          instruction = 'Process the following document:';
      }

      const messages = [
        { role: 'system', content: 'You are an AI writing assistant. Provide helpful analysis and processing of documents.' },
        { role: 'user', content: `${instruction}\n\n${documentText}` }
      ];

      const response = await this.makeRequest(
        'chat/completions', 
        this.buildRequestBody(messages, 300)
      );

      return response.choices[0]?.message?.content?.trim() || 'Processing...';
    } catch (error) {
      console.error('OpenAI block generation error:', error);
      return 'Error generating content. Please check your API settings.';
    }
  }

  isConfigured(): boolean {
    return !!(this.settings?.apiKey);
  }
}

export const openAIService = new OpenAIService();