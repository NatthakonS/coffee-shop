import { serve } from '@hono/node-server'
import { app } from './app.ts'

serve({ fetch: app.fetch, port: 8081 }, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
