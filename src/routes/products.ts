import { FastifyInstance } from 'fastify';
import { getAll, getById, create, update, deleteProduct } from '../controllers/products';

export const productRoutes = async (app: FastifyInstance) => {
  app.get('/api/products', getAll);
  app.get('/api/products/:id', getById);
  app.post('/api/products', create);
  app.put('/api/products/:id', update);
  app.delete('/api/products/:id', deleteProduct);
};