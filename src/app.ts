import express, { Application, Request, Response } from 'express';
import { rootRoute } from './routes';
import globalErrorHandler from './middleware/globalErrorHandler';
import cors from 'cors';

const app: Application = express();

app.use(cors());
app.use(express());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'EventHive server running successfully',
    author: 'Shipon Roy',
  });
});

// All Route Handle this is root route
app.use(rootRoute);
app.use(globalErrorHandler);

export default app;
