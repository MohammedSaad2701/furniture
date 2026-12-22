import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { openDatabase } from './database.js'
import { createApp } from './app.js'

const env = fileURLToPath(new URL('./.env', import.meta.url))
if (existsSync(env)) process.loadEnvFile(env)
const db = await openDatabase()
const PORT = Number(process.env.PORT || 3001)
const server = createApp(db).listen(PORT, '0.0.0.0', () => {
  console.log(`FORMA API listening on port ${PORT}`)
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => db.client.close()))
}
