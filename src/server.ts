import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Agent } from './agent';
import { ChatMessage } from './types';

dotenv.config();

const app = express();
const port = process.env.PORT || 5178;
const agent = new Agent();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', agent: 'Claude Buddy Alex' });
});

app.post('/api/assistant', async (req, res) => {
  const { message, history } = req.body as {
    message: string;
    history?: ChatMessage[];
  };

  if (!message) {
    return res.status(400).json({ error: 'Сообщение не может быть пустым.' });
  }

  try {
    const answer = await agent.callRemoteModel(message, history ?? []);
    return res.json({ answer });
  } catch (error) {
    console.error('Assistant error:', error);
    return res.status(500).json({ error: 'Ошибка на сервере ассистента.' });
  }
});

app.listen(port, () => {
  console.log(`Claude Buddy Alex API is running at http://localhost:${port}`);
});
