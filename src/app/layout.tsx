import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import { CartProvider } from '../context/CartContext'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="p-4 max-w-5xl mx-auto">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
