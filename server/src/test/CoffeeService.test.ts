import { describe, it, expect } from 'vitest'
import { CoffeeService, type NewCoffee } from '../services/CoffeeService.ts'

const latte: NewCoffee = {
  name: 'Latte',
  price: 60,
  type: 'iced',
  description: 'กาแฟนมเย็น',
  available: true,
}

describe('CoffeeService (in-memory)', () => {
  it('(ก) กำหนด id อัตโนมัติจาก constructor เริ่มที่ 1', async () => {
    const service = new CoffeeService([latte, { ...latte, name: 'Mocha' }])
    const ids = (await service.findAll()).map((item) => item.id)
    expect(ids).toEqual([1, 2])
  })

  it('(ข) create แล้ว findById เจอ', async () => {
    const service = new CoffeeService()
    const coffee = await service.create(latte)
    expect(await service.findById(coffee.id)).toEqual({ id: 1, ...latte })
  })

  it('(ค) update เปลี่ยนเฉพาะฟิลด์ที่ส่งมา', async () => {
    const service = new CoffeeService([latte])
    await service.update(1, { name: 'Hot Latte' })
    expect(await service.findById(1)).toEqual({ id: 1, ...latte, name: 'Hot Latte' })
  })

  it('(ค) update แก้ available เป็น false และ price เป็น 0 ได้', async () => {
    const service = new CoffeeService([latte])
    expect(await service.update(1, { available: false, price: 0 })).toEqual({
      id: 1,
      ...latte,
      available: false,
      price: 0,
    })
  })

  it('(ง) update และ findById id ที่ไม่มีได้ undefined', async () => {
    const service = new CoffeeService([latte])
    expect(await service.findById(99)).toBeUndefined()
    expect(await service.update(99, { name: 'X' })).toBeUndefined()
  })

  it('(จ) remove ได้ true แล้วลบซ้ำได้ false', async () => {
    const service = new CoffeeService([latte])
    expect(await service.remove(1)).toBe(true)
    expect(await service.remove(1)).toBe(false)
  })
})