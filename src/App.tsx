import { useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const nextMessages = [...messages, { role: 'user', content: input }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5178/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, history: nextMessages.map(msg => ({ role: msg.role, content: msg.content })) }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Network error');
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <h1>Claude Buddy Alex</h1>
        <p>AI-помощник в духе Claude, готовый помочь с текстом, идеями и кодом.</p>
      </header>

      <main>
        <div className="chat-window">
          {messages.length === 0 && <div className="empty-state">Напишите сообщение, чтобы начать диалог.</div>}
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <div className="message-role">{msg.role === 'user' ? 'Вы' : 'Alex'}</div>
              <div className="message-text">{msg.content}</div>
            </div>
          ))}
        </div>

        <div className="composer">
          <textarea
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder="Скажите что-нибудь Alex"
          />
          <button onClick={sendMessage} disabled={loading}>
            {loading ? 'Отправка...' : 'Отправить'}
          </button>
        </div>

        {error && <div className="error-message">Ошибка: {error}</div>}
      </main>
    </div>
  );
}

export default App;
