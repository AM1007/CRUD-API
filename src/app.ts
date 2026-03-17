import Fastify from 'fastify';
import { productRoutes } from './routes/products';

const app = Fastify({ logger: true });

app.register(productRoutes);

export default app;