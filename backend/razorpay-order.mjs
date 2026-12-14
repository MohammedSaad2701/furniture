import { createHmac, timingSafeEqual } from 'node:crypto'
import { selection, updateSelections } from './database.js'

export function mountOrders(app, db) {
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret } = process.env
  app.use(['/api/orders', '/api/razorpay-order'], (req, res, next) => {
    if (!req.account?.email) return res.status(401).json({ error: 'Sign in to view orders or check out.' })
    if (req.method === 'POST' && (!key || !secret)) return res.status(503).json({ error: 'Checkout is not configured.' })
    next()
  })

  app.get('/api/orders', async (req, res) => {
    const rows = await db.orders.find({ account: req.account._id }).sort({ created_at: -1 }).toArray()
    res.json(rows.map(({ _id, items, amount, created_at, payment }) => ({
      id: _id, amount, items, created_at, confirmed: Number(Boolean(payment)),
    })))
  })

  app.post('/api/razorpay-order', async (req, res) => {
    const { items } = await selection(db, req.account)
    const amount = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0)
    if (!amount) return res.status(400).json({ error: 'Your cart is empty.' })
    try {
      const response = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Basic ' + Buffer.from(key + ':' + secret).toString('base64'),
        },
        body: JSON.stringify({ amount, currency: 'INR', receipt: 'receipt_' + Date.now() }),
        signal: AbortSignal.timeout(10000),
      })
      if (!response.ok) return res.status(502).json({ error: 'Unable to create order.' })
      const { id } = await response.json()
      await db.orders.insertOne({
        _id: id, account: req.account._id, items, amount, created_at: Math.floor(Date.now() / 1000),
      })
      res.json({ id, amount, currency: 'INR', key })
    } catch {
      res.status(502).json({ error: 'Payment service unavailable.' })
    }
  })

  app.post('/api/orders/confirm', async (req, res) => {
    const { razorpay_order_id: id, razorpay_payment_id: payment, razorpay_signature: signature } = req.body || {}
    const account = req.account._id
    const order = typeof id === 'string' && await db.orders.findOne({ _id: id, account })
    if (!order || typeof payment !== 'string' || typeof signature !== 'string' || !/^[0-9a-f]{64}$/.test(signature)) {
      return res.status(400).json({ error: 'Invalid payment details.' })
    }
    const expected = createHmac('sha256', secret).update(order._id + '|' + payment).digest()
    if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
      return res.status(400).json({ error: 'Could not verify payment signature.' })
    }
    // A callback may be retried between saving payment and updating the cart.
    const result = await db.orders.updateOne(
      { _id: id, account, $or: [{ payment: { $exists: false } }, { payment }] },
      { $set: { payment } },
    )
    if (!result.matchedCount) return res.status(409).json({ error: 'Order already paid.' })
    await updateSelections(db, account, (rows, user) => {
      const processed = user.processedOrders || []
      if (processed.includes(id)) return
      for (const item of order.items) {
        const row = rows.find(entry => entry.id === item.id)
        if (row) row.quantity = Math.max(0, row.quantity - item.quantity)
      }
      return { processedOrders: [...processed, id] }
    })
    res.json({ ok: true })
  })
}
