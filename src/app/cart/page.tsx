'use client'
import { useCart } from '../../context/CartContext'

const CartPage = () => {
  const { cart, removeFromCart } = useCart()
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty current Now.</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between border-b py-2">
              <span>{item.title} (x{item.quantity})</span>
              <div>
                <span>${item.price * item.quantity}</span>
                <button
                  className="ml-4 text-red-500"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-4 font-bold">Total: ${total}</div>
        </div>
      )}
    </div>
  )
}

export default CartPage
