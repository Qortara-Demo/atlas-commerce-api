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
  const invalid = await send('application/jsonx');
  assert.equal(invalid.status, 415, 'unsupported media type must not be accepted');
});
