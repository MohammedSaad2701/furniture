import express from 'express'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { catalog, selection, updateSelections } from './database.js'
import { mountOrders } from './razorpay-order.mjs'

const derive = promisify(scrypt)
const lifetime = 14 * 86400000
const digest = token => createHash('sha256').update(token).digest('hex')
const normalize = value => typeof value === 'string' ? value.trim().toLowerCase() : ''
const validEmail = email => email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const cookie = 'forma_session'

async function hash(password, salt) {
  return derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 })
}

export function createApp(db) {
  const app = express()
  const onRender = process.env.RENDER_EXTERNAL_HOSTNAME === 'forma-ys31.onrender.com'
  const storefront = onRender ? 'https://forma-theta-weld.vercel.app' : undefined
  const appOrigin = process.env.APP_ORIGIN?.replace(/\/$/, '') || storefront
  app.disable('x-powered-by')
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (req.method !== 'GET' && (!req.is('application/json') ||
        (req.headers.origin && req.headers.origin !== (appOrigin || 'http://' + req.headers.host)))) {
      return res.status(403).json({ error: 'Invalid request origin or content type.' })
    }
    next()
  })
  app.use(express.json({ limit: '12kb' }), cookieParser())
  app.use(async (req, res, next) => {
    req.digest = digest(String(req.cookies[cookie] || ''))
    req.account = await db.accounts.findOne({
      sessions: { $elemMatch: { digest: req.digest, expires: { $gt: new Date() } } },
    })
    next()
  })

  function issue(res) {
    const token = randomBytes(32).toString('hex')
    res.cookie(cookie, token, {
      httpOnly: true, sameSite: 'lax', maxAge: lifetime, path: '/',
      secure: onRender || process.env.NODE_ENV === 'production',
    })
    return { digest: digest(token), expires: new Date(Date.now() + lifetime) }
  }

  async function snapshot(account, products) {
    return {
      user: account.email ? { email: account.email } : null,
      ...await selection(db, account, products),
    }
  }

  app.get('/api/store', async (req, res) => {
    if (!req.account) {
      const session = issue(res)
      req.account = { sessions: [session], guestExpires: session.expires, selections: [], revision: 0 }
      await db.accounts.insertOne(req.account)
    }
    const products = await catalog(db)
    res.json({ products, ...await snapshot(req.account, products) })
  })

  const limit = rateLimit({ windowMs: 600000, limit: 20, skipSuccessfulRequests: true,
    message: { error: 'Too many attempts. Try again in ten minutes.' } })
  app.post(['/api/login', '/api/signup'], limit, async (req, res) => {
    const email = normalize(req.body?.email)
    const password = req.body?.password
    const signup = req.path === '/api/signup'
    if (!validEmail(email) || typeof password !== 'string' || password.length < 8 || password.length > 128) {
      return res.status(400).json({ error: 'Enter a valid email and a password of 8 to 128 characters.' })
    }
    let user = await db.accounts.findOne({ email })
    const [salt, saved] = user?.password_hash.split(':') || [randomBytes(16).toString('hex')]
    const key = await hash(password, salt)
    if (!signup && (!saved || !timingSafeEqual(key, Buffer.from(saved, 'hex')))) {
      return res.status(401).json({ error: 'Incorrect email or password.' })
    }
    if (signup) {
      user = { email, password_hash: salt + ':' + key.toString('hex'), createdAt: new Date(),
        selections: [], sessions: [], revision: 0 }
      try {
        await db.accounts.insertOne(user)
      } catch (error) {
        if (error.code !== 11000) throw error
        return res.status(409).json({ error: 'Account already exists. Please sign in.' })
      }
    }

    if (req.account && !req.account.email) {
      const guest = await db.accounts.findOneAndDelete({ _id: req.account._id, 'sessions.digest': req.digest })
      if (guest?.selections.length) {
        await updateSelections(db, user._id, rows => {
          for (const item of guest.selections) {
            const existing = rows.find(row => row.id === item.id)
            if (!existing) rows.push(item)
            else {
              existing.quantity = Math.min(999, existing.quantity + item.quantity)
              existing.favorite ||= item.favorite
            }
          }
        })
      }
    } else if (req.account) {
      await db.accounts.updateOne({ _id: req.account._id }, { $pull: { sessions: { digest: req.digest } } })
    }

    const session = issue(res)
    const updated = await db.accounts.findOneAndUpdate({ _id: user._id }, [
      { $set: { sessions: { $concatArrays: [
        { $filter: { input: '$sessions', as: 's', cond: { $gt: ['$$s.expires', '$$NOW'] } } },
        [session],
      ] } } },
    ], { returnDocument: 'after' })
    res.json(await snapshot(updated))
  })

  app.post('/api/logout', async (req, res) => {
    await db.accounts.updateOne({ 'sessions.digest': req.digest }, { $pull: { sessions: { digest: req.digest } } })
    res.clearCookie(cookie, { path: '/' })
    res.json({ ok: true })
  })

  app.post('/api/newsletter', async (req, res) => {
    const email = normalize(req.body?.email)
    if (!validEmail(email)) return res.status(400).json({ error: 'Please enter a valid email.' })
    await db.subscribers.updateOne({ _id: email }, { $setOnInsert: { email, createdAt: new Date() } }, { upsert: true })
    res.json({ ok: true })
  })

  app.post('/api/selection', async (req, res) => {
    if (!req.account) return res.status(401).json({ error: 'Session expired. Reload the page.' })
    const { id, action, quantity } = req.body || {}
    if (typeof id !== 'string' || !await db.products.findOne({ _id: id, archived: { $ne: true } })) {
      return res.status(400).json({ error: 'Unknown product.' })
    }
    if (!['add', 'quantity', 'toggle', 'unfavorite'].includes(action) ||
        (action === 'quantity' && (!Number.isInteger(quantity) || quantity < 0 || quantity > 999))) {
      return res.status(400).json({ error: 'Invalid selection.' })
    }
    const account = await updateSelections(db, req.account._id, rows => {
      let row = rows.find(item => item.id === id)
      if (!row) {
        row = { id, quantity: 0, favorite: false }
        rows.push(row)
      }
      if (action === 'add') row.quantity = Math.min(999, row.quantity + 1)
      if (action === 'quantity') row.quantity = quantity
      if (action === 'toggle') row.favorite = !row.favorite
      if (action === 'unfavorite') row.favorite = false
    })
    res.json(await snapshot(account))
  })
  mountOrders(app, db)
  app.use((req, res) => res.status(404).json({ error: 'Unknown endpoint.' }))
  app.use((err, req, res, next) => {
    if (!err.status) console.error(err.message)
    res.status(err.status || 500).json({ error: 'Could not process this request.' })
  })
  return app
}
