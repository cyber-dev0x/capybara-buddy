import fetch from 'cross-fetch';
import { AgentConfig, ChatMessage } from './types';

const defaultAgentConfig: AgentConfig = {
  name: 'Alex',
  persona: 'Claude Buddy Alex is a calm, helpful AI assistant with a warm tone and strong contextual memory.',
  identity: 'AI Assistant',
  tone: 'friendly, precise, supportive',
};

export class Agent {
  constructor(private config: AgentConfig = defaultAgentConfig) {}

  getSystemMessage(): ChatMessage {
    return {
      role: 'system',
      content: `You are ${this.config.name}. ${this.config.persona} Answer naturally and with helpful clarity.`,
    };
  }

  buildMessages(userInput: string, history: ChatMessage[] = []): ChatMessage[] {
    const messages: ChatMessage[] = [this.getSystemMessage(), ...history];
    messages.push({ role: 'user', content: userInput });
    return messages;
  }

  async callRemoteModel(userInput: string, history: ChatMessage[] = []): Promise<string> {
    const payload = this.buildMessages(userInput, history);
    const body = {
      model: 'claude-2.0',
      messages: payload,
    };

    const apiKey = process.env.CLAUDE_API_KEY || process.env.OPENAI_API_KEY;
    const url = process.env.CLAUDE_API_KEY
      ? 'https://api.anthropic.com/v1/complete'
      : 'https://api.openai.com/v1/chat/completions';

    if (!apiKey) {
      return this.fallbackResponse(userInput);
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(this.buildRequestBody(body)),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Model request failed: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return this.parseModelResponse(data);
  }

  private buildRequestBody(body: any) {
    if (process.env.CLAUDE_API_KEY) {
      return {
        model: 'claude-2.1',
        prompt: body.messages.map((item: ChatMessage) => `${item.role}: ${item.content}`).join('\n'),
        max_tokens_to_sample: 800,
      };
    }

    return {
      model: 'gpt-4.1-mini',
      messages: body.messages,
      temperature: 0.7,
    };
  }

  private parseModelResponse(data: any): string {
    if (data?.choices?.[0]?.message?.content) {
      return data.choices[0].message.content;
    }
    if (data?.completion) {
      return data.completion;
    }
    return 'Извините, я не смог получить ответ от модели.';
  }

  private fallbackResponse(userInput: string): string {
    return `Привет! Я Алекс — Claude Buddy. Я умею отвечать на ваши вопросы, но сейчас работаю в режиме офлайн. Вы спросили: "${userInput}"`;  }
}
