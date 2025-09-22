'use client'
import Link from 'next/link'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cart } = useCart()
  const total = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/cart">Cart ({total})</Link>
        <Link href="/checkout">Checkout</Link>
      </div>
    </nav>
  )
}

export default Navbar
