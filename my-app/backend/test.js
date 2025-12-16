const http = require('http');
const assert = require('assert');

function request(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  try {
    const item = JSON.stringify({ name: 'Teste CI' });
    const post = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/items',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(item)
      }
    }, item);

    assert.strictEqual(post.status, 201);

    const created = JSON.parse(post.body).item;
    const id = created._id;

    const get = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/items',
      method: 'GET'
    });

    const items = JSON.parse(get.body);
    assert.ok(items.length > 0);

    const del = await request({
      hostname: 'localhost',
      port: 3000,
      path: `/items/${id}`,
      method: 'DELETE'
    });

    assert.strictEqual(del.status, 200);

    console.log('✔ Todos os testes passaram');
    process.exit(0);

  } catch (err) {
    console.error('✖ Falha nos testes:', err.message);
    process.exit(1);
  }
})();
