import http from 'http';

export const startBalancer = (port: number, workerPorts: number[]) => {
  let current = 0;

  const server = http.createServer((req, res) => {
    const target = workerPorts[current];
    current = (current + 1) % workerPorts.length;

    const options = {
      hostname: 'localhost',
      port: target,
      path: req.url,
      method: req.method,
      headers: req.headers,
    };

    const proxy = http.request(options, (workerRes) => {
      res.writeHead(workerRes.statusCode!, workerRes.headers);
      workerRes.pipe(res);
    });

    req.pipe(proxy);
  });

  server.listen(port, () => {
    console.log(`Load balancer listening on port ${port}`);
  });
};