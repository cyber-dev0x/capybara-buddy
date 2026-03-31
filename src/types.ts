export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AgentConfig {
  name: string;
  persona: string;
  identity: string;
  tone: string;
}
