import express, { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send('Application is running on the port 3000');
});

app.listen(PORT, () => console.log(`Server running on the port${PORT}`));
