import cluster from 'cluster';
import os from 'os';
import 'dotenv/config';
import { startMaster } from './cluster/master';
import { startBalancer } from './cluster/balancer';
import app from './app';

const PORT = Number(process.env.PORT) || 4000;
const WORKER_COUNT = os.availableParallelism() - 1;
const workerPorts = Array.from({ length: WORKER_COUNT }, (_, i) => PORT + i + 1);

if (cluster.isPrimary) {
  startBalancer(PORT, workerPorts);
  startMaster(WORKER_COUNT, PORT);
} else {
  const WORKER_PORT = Number(process.env.WORKER_PORT);

  app.listen({ port: WORKER_PORT, host: '0.0.0.0' });
}