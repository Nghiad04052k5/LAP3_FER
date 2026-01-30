<div className="bg-red-500 text-white text-4xl p-10">
  TAILWIND TEST
</div>

import Link from "next/link"
import ProductCard from "components/productsCard"
import { products } from "../data/products"

export default function HomePage() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Shoe Store</h1>

        <div className="flex space-x-6">
    <Link
      href="/login"
      className="text-blue-600 font-semibold text-lg hover:text-blue-800 transition-colors"
    >
      Login 
    </Link>
    <Link
      href="/register"
      className="text-blue-600 font-semibold text-lg hover:text-blue-800 transition-colors"
    >
      Register 
    </Link>
  </div>


      </div>

      <div className="grid grid-cols-3 gap-6">
      {products.map((product) => (
      <ProductCard
      key={product.id}
      name={product.name}
      image={product.image}
      description={product.description}
      price={product.price}
    />
      ))}
      </div>
    </div>
  )
}
