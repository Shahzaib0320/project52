'use client'
import { Product } from '../types'
import { useCart } from '../context/CartContext'
import Image from 'next/image'

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart()

  return (
    <div className="border p-4 rounded shadow">
      <Image src={product.image} alt={product.title} width={200} height={200} />
      <h2 className="text-lg font-bold mt-2">{product.title}</h2>
      <p>${product.price}</p>
      <button
        className="mt-2 bg-blue-500 text-white px-4 py-1 rounded"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
