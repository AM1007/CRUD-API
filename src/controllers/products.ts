import { FastifyRequest, FastifyReply } from 'fastify';
import { db, Product } from '../db/index';
import { dbRequest } from '../cluster/worker';

const isCluster = process.env.CLUSTER_MODE === 'true';

export const getAll = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  if (isCluster) {
    const products = await dbRequest('GET_ALL');
    return reply.status(200).send(products);
  }
  return reply.status(200).send(db);
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const getById = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) => {
  const { id } = request.params;

  if (!UUID_REGEX.test(id)) {
    return reply.status(400).send({ message: 'Invalid product id, must be a UUID' });
  }

  if (isCluster) {
    const product = await dbRequest('GET_BY_ID', { id });
    if (!product) {
      return reply.status(404).send({ message: 'Product not found' });
    }
    return reply.status(200).send(product);
  }

  const product = db.find((p) => p.id === id);

  if (!product) {
    return reply.status(404).send({ message: 'Product not found' });
  }

  return reply.status(200).send(product);
};

export const create = async (
  request: FastifyRequest<{ Body: Omit<Product, 'id'> }>,
  reply: FastifyReply
) => {
  const { name, description, price, category, inStock } = request.body;

  if (!name || !description || !price || category === undefined || inStock === undefined) {
    return reply.status(400).send({ message: 'Missing required fields' });
  }

  if (typeof price !== 'number' || price <= 0) {
    return reply.status(400).send({ message: 'Price must be a positive number' });
  }

  const product: Product = {
    id: crypto.randomUUID(),
    name,
    description,
    price,
    category,
    inStock,
  };

  if (isCluster) {
    const created = await dbRequest('CREATE', { product });
    return reply.status(201).send(created);
  }

  db.push(product);
  return reply.status(201).send(product);
};

export const update = async (
  request: FastifyRequest<{ Params: { id: string }; Body: Omit<Product, 'id'> }>,
  reply: FastifyReply
) => {
  const { id } = request.params;

  if (!UUID_REGEX.test(id)) {
    return reply.status(400).send({ message: 'Invalid product id, must be a UUID' });
  }

  if (isCluster) {
    const updated = await dbRequest('UPDATE', { id, data: request.body });
    if (!updated) {
      return reply.status(404).send({ message: 'Product not found' });
    }
    return reply.status(200).send(updated);
  }

  const index = db.findIndex((p) => p.id === id);

  if (index === -1) {
    return reply.status(404).send({ message: 'Product not found' });
  }

  db[index] = { ...db[index], ...request.body };
  return reply.status(200).send(db[index]);
};

export const deleteProduct = async (
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply
) => {
  const { id } = request.params;

  if (!UUID_REGEX.test(id)) {
    return reply.status(400).send({ message: 'Invalid product id, must be a UUID' });
  }

  if (isCluster) {
    const deleted = await dbRequest('DELETE', { id });
    if (!deleted) {
      return reply.status(404).send({ message: 'Product not found' });
    }
    return reply.status(204).send();
  }

  const index = db.findIndex((p) => p.id === id);

  if (index === -1) {
    return reply.status(404).send({ message: 'Product not found' });
  }

  db.splice(index, 1);
  return reply.status(204).send();
};

