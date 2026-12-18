# ![ChaiLai Nails & Spa](docs/neon/cover.svg?v=cinema1)

[Open the Thai booking site](https://v0-six-puce.vercel.app) · [Scheduling rules](booking.mjs) · [Tests](booking.test.mjs)

Customers pick a service, choose a time and see which technicians can take the appointment. The app checks the slot again before checkout and calculates a deposit from the service and extras.

**Full application** · React, TypeScript, Firebase Authentication and Firestore  
**Public sample** · A standalone JavaScript adaptation of the booking rules with fictional data. The full application and its configuration stay private.

<details>
<summary><strong>แนะนำโปรเจกต์ภาษาไทย</strong></summary>

ตัวอย่างนี้แยกกฎการจองออกจากเว็บร้านทำเล็บ ใช้ข้อมูลสมมติทดสอบการเลือกช่าง การยกเลิกคิว และการคำนวณเงินมัดจำได้โดยไม่ต้องเชื่อมต่อ Firebase โค้ดแอปฉบับเต็มและการตั้งค่าระบบยังเป็นส่วนตัว

</details>

## Booking flow

![Choose a service, find an available technician and recheck the slot before checkout.](docs/neon/flow.svg)

### What happens at 2 PM?

| Staff member | Calendar event | Appears at checkout? |
| --- | --- | --- |
| A | Pending booking at 2 PM | No |
| B | Confirmed booking at 3 PM | Yes |
| C | Administrator | No |

If B blocks 2 PM while the customer is choosing a service, the next availability check returns an empty list. The customer must choose another time. A cancelled booking releases a slot.

## Deposit examples

| Booking | Calculation | Deposit |
| --- | --- | ---: |
| Nail service | Fixed deposit | ฿150 |
| Nail service with removal | ฿150 + ฿50 | ฿200 |
| Training course priced at ฿3,500 | Half the course fee | ฿1,750 |

## Run the six tests

With Node.js 20 or later, run this from the repository root. No packages or Firebase account are required.

```sh
node --test booking.test.mjs
```

## Design limits

The sample compares exact start times. Services with varying lengths would need interval overlap checks. A second client-side check can catch a changed calendar, but two customers could still submit at the same time. A production reservation service should claim the slot atomically on the server.

---

[← jonatsoku3](https://github.com/jonatsoku3) &nbsp; · &nbsp; **04 / 06** &nbsp; · &nbsp; [Next project — JobNextU →](https://github.com/jonatsoku3/JobNextU)
