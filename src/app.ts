import Fastify from 'fastify';
import { productRoutes } from './routes/products';

const app = Fastify({ logger: true });

app.register(productRoutes);

app.setNotFoundHandler((request, reply) => {
  reply.status(404).send({ message: `Route ${request.method} ${request.url} not found` });
});

app.setErrorHandler((error, request, reply) => {
  app.log.error(error);
  reply.status(500).send({ message: 'Internal server error' });
});

export default app;