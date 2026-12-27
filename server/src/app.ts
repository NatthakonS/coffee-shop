import { Hono } from 'hono'

type CoffeeType = 'hot' | 'iced' | 'frappe'

interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const coffees: Coffee[] = [
  { id: 1, name: 'Americano', price: 50, type: 'hot', description: 'กาแฟดำ', available: true },
  { id: 2, name: 'Iced Latte', price: 60, type: 'iced', description: 'กาแฟนมเย็น', available: true },
  { id: 3, name: 'Mocha Frappe', price: 75, type: 'frappe', description: 'มอคค่าปั่น', available: true },
]
let nextId = 4

const coffeeTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

export const app = new Hono()
  .get('/api/coffees', (c) => c.json(coffees))

  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()
    if (!body.name || body.price === undefined || !body.type || !coffeeTypes.includes(body.type)) {
      return c.json({ error: 'กรุณาส่ง name, price และ type (hot, iced, frappe)' }, 400)
    }
    const coffee: Coffee = {
      id: nextId++,
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    }
    coffees.push(coffee)
    return c.json(coffee, 201)
  })

  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    const body = await c.req.json<Partial<Coffee>>()
    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available
    return c.json(coffee)
  })

  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app
