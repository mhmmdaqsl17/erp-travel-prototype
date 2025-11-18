import React, { useEffect, useState } from 'react'

export type Package = { id: number; title: string; price: number }
export type Booking = { id: number; booking_code: string; total_amount: number }

const App: React.FC = () => {
  const [packages, setPackages] = useState<Package[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [error, setError] = useState<string>('')

  useEffect(() => {
    fetch('http://localhost:4000/api/packages')
      .then((r) => r.json())
      .then(setPackages)
      .catch(() => setError('Backend tidak dapat dihubungi'))
  }, [])

  async function createBooking(pkg: Package) {
    const payload = { package_id: pkg.id, qty: 1, customer_id: 1 }
    const resp = await fetch('http://localhost:4000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!resp.ok) return alert('Gagal membuat booking — backend wajib online!')
    const data: Booking = await resp.json()
    setBookings((b) => [data, ...b])
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Inter, sans-serif' }}>
      <h1>ERP Travel Agent – Full TypeScript</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <h2>Packages</h2>
      <ul>
        {packages.map((p) => (
          <li key={p.id}>
            <strong>{p.title}</strong> — Rp {p.price.toLocaleString('id-ID')}
            <br />
            <button onClick={() => createBooking(p)}>Buat Booking</button>
          </li>
        ))}
      </ul>
      <h2>Recent Bookings</h2>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            {b.booking_code} — Rp {b.total_amount.toLocaleString('id-ID')}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App