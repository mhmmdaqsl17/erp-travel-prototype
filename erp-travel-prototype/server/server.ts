import express, { Request, Response } from 'express'
import bodyParser from 'body-parser'
import { TravelPackage, Booking } from './types'

const app = express()
app.use(bodyParser.json())

const packages: TravelPackage[] = [
  { id: 1, title: 'Bali 3D2N', price: 2500000 },
  { id: 2, title: 'Yogyakarta City Tour', price: 750000 }
]

let bookings: Booking[] = []

app.get('/api/packages', (req: Request, res: Response) => {
  res.json(packages)
})

app.post('/api/bookings', (req: Request, res: Response) => {
  const { package_id, qty } = req.body
  const foundPkg = packages.find((p) => p.id === package_id)
  if (!foundPkg) return res.status(400).json({ error: 'Package not found' })
  const booking: Booking = {
    id: bookings.length + 1,
    booking_code: 'BK-' + Date.now(),
    total_amount: foundPkg.price * (qty ?? 1)
  }
  bookings.unshift(booking)
  res.json(booking)
})

app.listen(4000, () => console.log('TS Backend running at http://localhost:4000'))