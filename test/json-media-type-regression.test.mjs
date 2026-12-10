import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApi } from '../src/server.mjs';

test('quote endpoint rejects unsupported JSON-prefix media types', async t => {
  const server = createApi();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = 'http://127.0.0.1:' + server.address().port + '/v1/quotes';
  const send = type => fetch(url, {
    method: 'POST', headers: { 'content-type': type },
    body: JSON.stringify({ items: [{ id: 'atlas-mug', quantity: 1 }] })
  });
  const valid = await send('application/json; charset=utf-8');
  assert.equal(valid.status, 200);
  await valid.json();
  for (const type of ['application/json', 'Application/JSON; charset="UTF-8"']) {
    const response = await send(type);
    assert.equal(response.status, 200, type);
    await response.json();
  }
  for (const type of ['application/jsonx', 'text/plain', 'application/json;', 'application/json; charset=latin1', 'application/json; charset=utf-8; charset=utf-8']) {
    const response = await send(type);
    assert.equal(response.status, 415, type);
    await response.json();
  }
  const oversized = await fetch(url, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ padding: 'x'.repeat(16384) })
  });
  assert.equal(oversized.status, 413);
  await oversized.json();
});
