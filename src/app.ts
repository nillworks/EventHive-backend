import express, { Request, Response } from 'express';

const app = express();

app.use(express());

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'EventHive server running successfully',
    author: 'Shipon Roy',
  });
});

export default app;
