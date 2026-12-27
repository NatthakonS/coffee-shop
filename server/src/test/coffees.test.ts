import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

const json = (method: string, body: unknown) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

describe('/api/coffees', () => {
  it('GET คืนเมนูทั้งหมดเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('สร้าง อ่าน แก้ไข และลบเมนูได้', async () => {
    const created = await app.request(
      '/api/coffees',
      json('POST', { name: 'Espresso', price: 45, type: 'hot' }),
    )
    expect(created.status).toBe(201)
    const { id } = await created.json()

    const found = await app.request(`/api/coffees/${id}`)
    expect(found.status).toBe(200)
    expect(await found.json()).toMatchObject({ id, name: 'Espresso', price: 45 })

    const updated = await app.request(`/api/coffees/${id}`, json('PATCH', { available: false }))
    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({ name: 'Espresso', available: false })

    const deleted = await app.request(`/api/coffees/${id}`, { method: 'DELETE' })
    expect(deleted.status).toBe(204)
    expect((await app.request(`/api/coffees/${id}`)).status).toBe(404)
  })

  it('POST ที่ข้อมูลไม่ครบได้ 400', async () => {
    const res = await app.request('/api/coffees', json('POST', { name: 'Espresso' }))
    expect(res.status).toBe(400)
  })

  it('GET, PATCH และ DELETE เมนูที่ไม่มีอยู่ได้ 404', async () => {
    expect((await app.request('/api/coffees/999')).status).toBe(404)
    expect((await app.request('/api/coffees/999', json('PATCH', { price: 1 }))).status).toBe(404)
    expect((await app.request('/api/coffees/999', { method: 'DELETE' })).status).toBe(404)
  })
})
