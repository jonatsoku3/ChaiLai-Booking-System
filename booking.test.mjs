import test from 'node:test'
import assert from 'node:assert/strict'
import { availableStaff, deposit } from './booking.mjs'

const time = Date.parse('2026-04-02T14:00:00+07:00')
const staff = [{ uid: 'A', role: 'technician' }, { uid: 'B', role: 'technician' }, { uid: 'C', role: 'admin' }]
const available = (reservations = [], blocks = []) =>
  availableStaff(time, staff, reservations, blocks).map(s => s.uid)

test('admins never appear in the technician picker', () => assert.deepEqual(available(), ['A', 'B']))
for (const status of ['pending', 'confirmed']) {
  test(status + ' holds a slot', () => {
    assert.deepEqual(available([{ employeeId: 'A', time, status }]), ['B'])
  })
}
test('a cancellation frees the slot and a later booking leaves it free', () => {
  assert.deepEqual(available([{ employeeId: 'A', time, status: 'cancelled' },
    { employeeId: 'B', time: time + 3600000, status: 'confirmed' }]), ['A', 'B'])
})
test('a new block can remove the last choice before checkout', () => {
  const held = [{ employeeId: 'A', time, status: 'pending' }]
  assert.deepEqual(available(held, [{ employeeId: 'B', time }]), [])
})
test('service and course deposits include optional removal', () => {
  assert.equal(deposit({}), 150)
  assert.equal(deposit({ removal: true }), 200)
  assert.equal(deposit({ course: true, price: 3500 }), 1750)
  assert.equal(deposit({ course: true, price: 3500, removal: true }), 1800)
  assert.throws(() => deposit({ course: true }), RangeError)
})
