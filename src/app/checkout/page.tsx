'use client'
import { useCart } from '../../context/CartContext'

const CheckoutPage = () => {
  const { cart, clearCart } = useCart()
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    alert('Checkout successful!')
    clearCart()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      {cart.length === 0 ? (
        <p>No items to checkout.</p>
      ) : (
        <div>
          <ul>
            {cart.map(item => (
              <li key={item.id}>
                {item.title} x {item.quantity} = ${item.price * item.quantity}
              </li>
            ))}
          </ul>
          <div className="mt-4 font-bold">Total: ${total}</div>
          <button
            className="mt-2 bg-green-500 text-white px-4 py-1 rounded"
            onClick={handleCheckout}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  )
}

export default CheckoutPage
