import { Hono } from 'hono'
import {
  CoffeeService,
  type CoffeeRepository,
  type CoffeeType,
  type NewCoffee,
} from '../services/CoffeeService.ts'

const coffeeTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

// สร้างครั้งเดียวที่ระดับโมดูล ทุก request จึงใช้ข้อมูลชุดเดียวกัน
const coffeeService: CoffeeRepository = new CoffeeService([
  { name: 'Americano', price: 50, type: 'hot', description: 'กาแฟดำ', available: true },
  { name: 'Iced Latte', price: 60, type: 'iced', description: 'กาแฟนมเย็น', available: true },
  { name: 'Mocha Frappe', price: 75, type: 'frappe', description: 'มอคค่าปั่น', available: true },
])

// path ในไฟล์นี้เป็น path ย่อย เพราะ app.ts mount ไว้ที่ /api/coffees
export const coffeesRoute = new Hono()
  .get('/', async (c) => {
    return c.json(await coffeeService.findAll())
  })

  .get('/:id', async (c) => {
    const coffee = await coffeeService.findById(Number(c.req.param('id')))
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  .post('/', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()
    if (!body.name || body.price === undefined || !body.type || !coffeeTypes.includes(body.type)) {
      return c.json({ error: 'กรุณาส่ง name, price และ type (hot, iced, frappe)' }, 400)
    }
    const coffee = await coffeeService.create({
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    })
    return c.json(coffee, 201)
  })

  .patch('/:id', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()
    const coffee = await coffeeService.update(Number(c.req.param('id')), body)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  .delete('/:id', async (c) => {
    const deleted = await coffeeService.remove(Number(c.req.param('id')))
    if (!deleted) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.body(null, 204)
  })