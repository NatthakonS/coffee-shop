import express from 'express'
import type { Request, Response } from 'express'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

const initialMenu: Coffee[] = [
  { id: 1, name: 'Americano', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 60, type: 'iced', available: true },
  { id: 3, name: 'Mocha Frappe', price: 75, type: 'frappe', available: true },
]

function isCoffeeType(value: unknown): value is CoffeeType {
  return value === 'hot' || value === 'iced' || value === 'frappe'
}

// สร้างแอปใหม่ทุกครั้งที่เรียก เพื่อให้แต่ละเทสต์เริ่มจากข้อมูลชุดเดิม
export function createApp() {
  const app = express()
  app.use(express.json())

  const coffees: Coffee[] = initialMenu.map((c) => ({ ...c }))
  let nextId = coffees.length + 1

  app.get('/api/coffees', (_req: Request, res: Response) => {
    res.json(coffees)
  })

  app.get('/api/coffees/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const coffee = coffees.find((c) => c.id === id)
    if (!coffee) {
      res.status(404).json({ message: `ไม่พบเมนู id ${req.params.id}` })
      return
    }
    res.json(coffee)
  })

  app.post('/api/coffees', (req: Request, res: Response) => {
    const body: unknown = req.body
    if (typeof body !== 'object' || body === null) {
      res.status(400).json({ message: 'ต้องส่ง JSON' })
      return
    }
    const { name, price, type } = body as Record<string, unknown>
    if (typeof name !== 'string' || name.trim() === '') {
      res.status(400).json({ message: 'name ต้องเป็นข้อความที่ไม่ว่าง' })
      return
    }
    if (typeof price !== 'number' || price <= 0) {
      res.status(400).json({ message: 'price ต้องเป็นตัวเลขมากกว่า 0' })
      return
    }
    if (!isCoffeeType(type)) {
      res.status(400).json({ message: 'type ต้องเป็น hot, iced หรือ frappe' })
      return
    }
    const coffee: Coffee = { id: nextId, name: name.trim(), price, type, available: true }
    nextId += 1
    coffees.push(coffee)
    res.status(201).json(coffee)
  })

  return app
}
