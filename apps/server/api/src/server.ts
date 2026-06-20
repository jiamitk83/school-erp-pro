import dotenv from 'dotenv';

dotenv.config();

import { createApp } from './app';
import { connectDatabase } from './config/database';

const app = createApp();
const PORT = process.env.PORT || 4000;

connectDatabase()
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB Connection Failed');
    console.error(err);
    process.exit(1);
  });
