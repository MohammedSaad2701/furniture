import { randomUUID } from 'node:crypto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { openDatabase } from './database.js'
import { createApp } from './app.js'

test('store, account isolation, guest merge and logout', async t => {
  const uri = 'mongodb://127.0.0.1:27017/forma_test_' + randomUUID()
  const db = await openDatabase(uri)
  const server = createApp(db).listen(0, '127.0.0.1')
  t.after(async () => {
    server.close()
    await db.db.dropDatabase()
    await db.client.close()
  })
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port
  let cookie = ''
  async function request(path, body, expected = 200, origin = base) {
    const response = await fetch(base + '/api/' + path, {
      method: body ? 'POST' : 'GET', headers: { cookie, origin, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await response.json()
    assert.equal(response.status, expected, path + ': ' + data.error)
    const header = response.headers.get('set-cookie')
    if (header) cookie = header.split(';')[0]
    return data
  }
  const { products } = await request('store')
  assert.ok(products.length > 0)
  const { id, price } = products[0]
  const credentials = { email: 'Sample@example.com', password: 'sample-pass-123' }
  await request('orders', undefined, 401)
  await request('selection', { action: 'add', id }, 403, 'https://other.example')
  await request('selection', { action: 'add', id: 'missing' }, 400)
  await request('selection', { action: 'quantity', id, quantity: -1 }, 400)
  await request('selection', { action: 'add', id, price: 1 })
  await request('selection', { action: 'toggle', id })
  for (const product of products.slice(1)) {
    await request('selection', { action: 'add', id: product.id })
    await request('selection', { action: 'toggle', id: product.id })
  }
  const guest = cookie
  const account = await request('signup', credentials)
  assert.notEqual(cookie, guest)
  assert.equal(account.user.email, 'sample@example.com')
  assert.equal(account.items[0].price, price)
  assert.equal(account.favorites[0].id, id)
  assert.notEqual((await db.accounts.findOne({ email: account.user.email })).password_hash, credentials.password)
  const signedIn = cookie
  await request('signup', credentials, 409)
  await request('logout', {})
  cookie = signedIn
  assert.equal((await request('store')).user, null)
  assert.deepEqual((await request('store')).items, [])
  await request('login', { ...credentials, password: 'incorrect' }, 401)
  await request('selection', { action: 'add', id })
  const restored = await request('login', credentials)
  assert.deepEqual(restored.favorites, products)
  assert.deepEqual(restored.items, products.map(product => ({
    ...product, quantity: product.id === id ? 2 : 1,
  })))
  assert.equal((await request('store')).items[0].quantity, 2)
  assert.deepEqual(await request('orders'), [])
  await request('logout', {})
  await request('store')
  const other = await request('signup', { ...credentials, email: 'other@example.com' })
  assert.deepEqual(other.items, [])
  assert.deepEqual(other.favorites, [])
  await request('newsletter', credentials)
  await request('newsletter', credentials)
  assert.equal(await db.subscribers.countDocuments(), 1)
})

test('MongoDB reconnect and checkout with a simulated payment provider', async t => {
  const { createHmac } = await import('node:crypto')
  const uri = 'mongodb://127.0.0.1:27017/forma_test_' + randomUUID()
  const originalEnv = process.env
  process.env = { ...originalEnv, RAZORPAY_KEY_ID: 'test', RAZORPAY_KEY_SECRET: 'mock-secret' }
  let db = await openDatabase(uri)
  let server
  t.after(async () => {
    process.env = originalEnv
    server?.close()
    await db.db.dropDatabase()
    await db.client.close()
  })
  const send = globalThis.fetch
  let amount
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.razorpay.com/v1/orders')
    amount = JSON.parse(options.body).amount
    return Response.json({ id: 'order_test' })
  })
  let cookie = ''
  async function start() {
    server = createApp(db).listen(0, '127.0.0.1')
    await once(server, 'listening')
  }
  async function request(path, body, status = 200) {
    const response = await send('http://127.0.0.1:' + server.address().port + '/api/' + path, {
      method: body ? 'POST' : 'GET', headers: { cookie, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    assert.equal(response.status, status)
    if (response.headers.has('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0]
    return response.json()
  }
  await start()
  const { id, price } = (await request('store')).products[0]
  await request('signup', { email: 'test@example.invalid', password: 'local-test-123' })
  await request('selection', { id, action: 'quantity', quantity: 2 })
  const before = (await request('store')).products
  await db.products.deleteOne({ _id: before[1].id })
  await db.products.updateOne({ _id: before[2].id }, { $set: { price: 12345 } })
  await new Promise(resolve => server.close(resolve))
  await db.client.close()
  db = await openDatabase(uri)
  await start()
  const restored = await request('store')
  assert.deepEqual(restored.products, before.map((product, index) =>
    index === 2 ? { ...product, price: 12345 } : product))
  assert.equal(restored.user.email, 'test@example.invalid')
  assert.equal(restored.items[0].quantity, 2)
  await request('razorpay-order', { amount: 1 })
  assert.equal(amount, price * 200)
  const callback = { razorpay_order_id: 'order_test', razorpay_payment_id: 'pay_test', razorpay_signature: '0'.repeat(64) }
  await request('orders/confirm', callback, 400)
  assert.equal((await request('orders'))[0].confirmed, 0)
  callback.razorpay_signature = createHmac('sha256', 'mock-secret').update('order_test|pay_test').digest('hex')
  await request('orders/confirm', callback)
  assert.equal((await request('orders'))[0].confirmed, 1)
  assert.deepEqual((await request('store')).items, [])
  await request('selection', { action: 'add', id })
  await request('orders/confirm', callback)
  assert.equal((await request('store')).items[0].quantity, 1)
})

test('sample catalog has usable filters and matching storefront assets', async () => {
  const { readFileSync, existsSync } = await import('node:fs')
  const samples = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'))
  const categories = ['sofas', 'chairs', 'tables', 'beds', 'storage', 'outdoor']
  assert.equal(new Set(samples.map(p => p.id)).size, samples.length)
  for (const item of samples) {
    assert.ok(categories.includes(item.category), item.id)
    assert.ok(item.features.length && item.colors.length && item.sizes.length, item.id)
    assert.ok(item.colors.every(c => c.name && /^#[a-f0-9]{6}$/i.test(c.hex)), item.id)
    assert.ok(existsSync(new URL('../frontend/public' + item.image, import.meta.url)), item.image)
    assert.ok(item.price > 0)
    assert.equal(item.badge === 'Sale', item.originalPrice > item.price)
  }
  for (const category of categories) {
    const rows = samples.filter(p => p.category === category)
    for (const key of ['material', 'subcategory', 'features']) {
      assert.ok(new Set(rows.flatMap(p => p[key])).size > 1, category + ' ' + key)
    }
  }
})
