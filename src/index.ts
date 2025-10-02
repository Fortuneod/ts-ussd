import express, { Request, Response } from 'express';

const app = express();
app.use(express.urlencoded({ extended: true }));

// In-memory session store (for demo only)
const sessions: Record<string, { level: number; data: any }> = {};

// USSD menu logic
function getMenu(level: number, data: any): string {
  switch (level) {
    case 0:
      return 'CON Welcome to TypeScript USSD Demo!\n1. Check Balance\n2. Buy Airtime';
    case 1:
      if (data.input === '1') return 'END Your balance is $100.';
      if (data.input === '2') return 'CON Enter amount to buy:';
      return 'END Invalid option.';
    case 2:
      return `END You have bought $${data.input} airtime.`;
    default:
      return 'END Session ended.';
  }
}

app.post('/ussd', (req: Request, res: Response) => {
  const { sessionId, phoneNumber, text } = req.body;
  // return res.send(sessionId);
  if (!sessionId) return res.send('END Invalid session.');

  // Parse user input
  const inputs = text ? text.split('*') : [];
  const level = inputs.length;
  const input = inputs[inputs.length - 1] || '';

  // Session management
  if (!sessions[sessionId]) sessions[sessionId] = { level: 0, data: {} };
  sessions[sessionId].level = level;
  sessions[sessionId].data.input = input;

  // Get menu response
  const response = getMenu(level, sessions[sessionId].data);
  if (response.startsWith('END')) delete sessions[sessionId];
  res.send(response);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`USSD app listening on port ${PORT}`);
});
