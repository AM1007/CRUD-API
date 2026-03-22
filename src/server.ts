import 'dotenv/config';
import app from './app';

const PORT = Number(process.env.PORT) || 4000;

const start = async () => {
  try {
    await app.listen({ port: PORT, host: '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();