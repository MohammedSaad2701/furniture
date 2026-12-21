import { MongoClient } from 'mongodb'
import { readFileSync } from 'node:fs'

export const defaultUri = 'mongodb://127.0.0.1:27017/forma_store'

export async function openDatabase(uri = process.env.MONGODB_URI || defaultUri, { seed = true } = {}) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
  try {
    await client.connect()
    // Atlas connection strings can omit the database path.
    const hasDatabase = /^mongodb(?:\+srv)?:\/\/[^/?]+\/[^?]+/i.test(uri)
    const db = hasDatabase ? client.db() : client.db('forma_store')
    if (db.databaseName === 'test') throw new Error('Include a dedicated database name in MONGODB_URI.')
    const accounts = db.collection('accounts')
    const products = db.collection('products')
    const subscribers = db.collection('subscribers')
    const orders = db.collection('orders')
    await accounts.createIndex({ email: 1 }, { unique: true, sparse: true })
    await accounts.createIndex({ 'sessions.digest': 1 }, { sparse: true })
    await accounts.createIndex({ guestExpires: 1 }, { expireAfterSeconds: 0 })
    await orders.createIndex({ account: 1, created_at: -1 })
    await orders.createIndex({ payment: 1 }, { unique: true, sparse: true })
    if (seed) {
      const catalog = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'))
      await products.bulkWrite(catalog.map((product, position) => ({
        updateOne: { filter: { _id: product.id }, update: { $setOnInsert: { ...product, position } }, upsert: true },
      })))
    }
    return { client, db, accounts, products, subscribers, orders }
  } catch (error) {
    await client.close()
    throw error
  }
}

export function catalog(db, filter = {}) {
  return db.products.find({ ...filter, archived: { $ne: true } }, { projection: { _id: 0, position: 0 } }).sort({ position: 1 }).toArray()
}

export async function selection(db, account, products) {
  const rows = account.selections
  const list = products ?? await catalog(db, { _id: { $in: rows.map(row => row.id) } })
  const byId = new Map(list.map(product => [product.id, product]))
  const items = [], favorites = []
  for (const row of rows) {
    const product = byId.get(row.id)
    if (!product) continue
    if (row.quantity) items.push({ ...product, quantity: row.quantity })
    if (row.favorite) favorites.push(product)
  }
  return { items, favorites }
}

// Retry competing cart updates without requiring a MongoDB replica set.
export async function updateSelections(db, id, modify) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const account = await db.accounts.findOne({ _id: id })
    if (!account) throw Object.assign(new Error('Expired session'), { status: 401 })
    const extra = modify(account.selections, account)
    const selections = account.selections.filter(row => row.quantity || row.favorite)
    const updated = await db.accounts.findOneAndUpdate(
      { _id: id, revision: account.revision },
      { $set: { selections, ...extra }, $inc: { revision: 1 } },
      { returnDocument: 'after' },
    )
    if (updated) return updated
  }
  throw Object.assign(new Error('Cart busy'), { status: 409 })
}
