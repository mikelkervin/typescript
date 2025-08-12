import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

type Note = { id: number; title: string; body: string };
let notes: Note[] = [
  { id: 1, title: 'First', body: 'Welcome' }
];

app.get('/notes', (_req: Request, res: Response) => {
  res.json(notes);
});

app.post('/notes', (req: Request, res: Response) => {
  const { title, body } = req.body;
  const id = notes.length ? notes[notes.length-1].id + 1 : 1;
  const note = { id, title, body };
  notes.push(note);
  res.status(201).json(note);
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));
