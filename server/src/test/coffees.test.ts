import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { createApp } from '../app.ts'

describe('Coffee API', () => {
  it('GET /api/coffees ตอบ 200 และได้เมนู 3 รายการ', async () => {
    const res = await request(createApp()).get('/api/coffees')
    assert.equal(res.status, 200)
    assert.equal(res.body.length, 3)
  })

  it('GET /api/coffees/1 ตอบ 200 และได้ Americano', async () => {
    const res = await request(createApp()).get('/api/coffees/1')
    assert.equal(res.status, 200)
    assert.equal(res.body.name, 'Americano')
  })

  it('GET /api/coffees/999 ตอบ 404', async () => {
    const res = await request(createApp()).get('/api/coffees/999')
    assert.equal(res.status, 404)
  })

  it('POST /api/coffees ที่ข้อมูลถูกต้อง ตอบ 201 และได้ id ใหม่', async () => {
    const app = createApp()
    const res = await request(app)
      .post('/api/coffees')
      .send({ name: 'Mocha', price: 65, type: 'hot' })
    assert.equal(res.status, 201)
    assert.equal(res.body.id, 4)

    const list = await request(app).get('/api/coffees')
    assert.equal(list.body.length, 4)
  })

  it('POST /api/coffees ที่ price ไม่ใช่ตัวเลข ตอบ 400', async () => {
    const res = await request(createApp())
      .post('/api/coffees')
      .send({ name: 'Mocha', price: 'แพง', type: 'hot' })
    assert.equal(res.status, 400)
  })
})
