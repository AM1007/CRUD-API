import cluster from 'cluster';
import { Product } from '../db/index';

const db: Product[] = [];

export const startMaster = (workerCount: number, basePort: number) => {
  console.log(`Master ${process.pid} started`);

  for (let i = 1; i <= workerCount; i++) {
    const worker = cluster.fork({ WORKER_PORT: basePort + i });

    worker.on('message', (msg) => {
      if (msg.type === 'DB_REQUEST') {
        const result = handleDbOperation(msg.operation, msg.payload);
        worker.send({ type: 'DB_RESPONSE', requestId: msg.requestId, result });
      }
    });
  }
};

const handleDbOperation = (operation: string, payload: any) => {
  switch (operation) {
    case 'GET_ALL':
      return db;
    case 'GET_BY_ID':
      return db.find((p) => p.id === payload.id) ?? null;
    case 'CREATE':
      db.push(payload.product);
      return payload.product;
    case 'UPDATE':
      const index = db.findIndex((p) => p.id === payload.id);
      if (index === -1) return null;
      db[index] = { ...db[index], ...payload.data };
      return db[index];
    case 'DELETE':
      const i = db.findIndex((p) => p.id === payload.id);
      if (i === -1) return null;
      db.splice(i, 1);
      return true;
    default:
      return null;
  }
};