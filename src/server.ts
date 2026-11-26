import app from './app';
import config from './config';
import { initDB } from './database';

app.listen(config.port, () => {
  initDB();
  console.log(`EventHive server running on port ${config.port}`);
});
