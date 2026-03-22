import { db } from '../db/index';
import { randomUUID } from 'crypto';

export const dbRequest = (operation: string, payload: any = {}): Promise<any> => {
  return new Promise((resolve) => {
    const requestId = randomUUID();

    const handler = (msg: any) => {
      if (msg.type === 'DB_RESPONSE' && msg.requestId === requestId) {
        process.removeListener('message', handler);
        resolve(msg.result);
      }
    };

    process.on('message', handler);
    process.send!({ type: 'DB_REQUEST', requestId, operation, payload });
  });
};
