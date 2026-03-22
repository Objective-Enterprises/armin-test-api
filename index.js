import express from 'express'
import dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/neon-http'
dotenv.config()

const db = drizzle(process.env.DB_URL)

const api = express()

api.get('/', (request, response) => {
  console.log('Root request received')
  response.send('test')
})

api.listen(3000)