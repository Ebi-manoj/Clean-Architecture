import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { connectDB } from '../../infrastructure/database/mongo';
import { env } from '../../infrastructure/config/env';

dotenv.config();
connectDB(env.MONGO_URI);

const app = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Application is running on the port 3000');
});

app.listen(env.PORT, () =>
  console.log(`Server running on the port${env.PORT}`)
);
