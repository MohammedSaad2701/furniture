import { readFileSync, existsSync } from 'node:fs'
import { openDatabase } from './database.js'

if (existsSync('.env')) process.loadEnvFile('.env')
const products = JSON.parse(readFileSync(new URL('./products.json', import.meta.url), 'utf8'))
const db = await openDatabase(undefined, { seed: false })
try {
  // Refresh only the sample IDs. Other products and customer records stay intact.
  await db.products.bulkWrite(products.map((product, position) => ({
    replaceOne: {
      filter: { _id: product.id },
      replacement: { _id: product.id, ...product, position },
      upsert: true,
    },
  })))
  await db.products.updateMany(
    { _id: { $in: ['collection-artistic', 'collection-modern', 'hero-living-room', 'material-pistachio'] }, category: 'accessories' },
    { $set: { archived: true } },
  )
  console.log('Sample products saved:', products.length)
} finally {
  await db.client.close()
}
