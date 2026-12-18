// Standalone version of the booking page's fixed-slot rules.
// Times are UTC epoch milliseconds. Prices and deposits are in Thai baht.
export function availableStaff(time, staff, reservations, blocks) {
  if (!Number.isSafeInteger(time)) throw new TypeError('Expected a timestamp in milliseconds')
  const busy = new Set()
  for (const r of reservations) {
    if (r.time === time && ['pending', 'confirmed'].includes(r.status)) busy.add(r.employeeId)
  }
  for (const block of blocks) {
    if (block.time === time) busy.add(block.employeeId)
  }
  return staff.filter(person => person.role !== 'admin' && !busy.has(person.uid))
}

export function deposit({ course = false, price, removal = false }) {
  if (course && (!Number.isFinite(price) || price < 0)) throw new RangeError('Invalid course price')
  return (course ? price / 2 : 150) + (removal ? 50 : 0)
}
