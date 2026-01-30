type ProductCardProps = {
  name: string
  image: string
  description: string
  price: number
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  image,
  description,
  price,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover rounded-md"
      />

      <h2 className="text-lg font-bold mt-3">{name}</h2>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
      <p className="text-blue-600 font-semibold mt-2">
        {price.toLocaleString()} VND
      </p>
    </div>
  )
}

export default ProductCard
