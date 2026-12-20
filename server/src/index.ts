import { createApp } from './app.ts'

const PORT = Number(process.env.PORT ?? 3000)

createApp().listen(PORT, () => {
  console.log(`Coffee API พร้อมที่ http://localhost:${PORT}`)
})
