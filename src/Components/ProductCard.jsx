function ProductCard({ name, price, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition duration-300">
      <h2 className="text-2xl font-bold text-indigo-700 mb-3">
        {name}
      </h2>

      <p className="text-lg font-semibold text-green-600 mb-3">
        {price.toLocaleString()} تومان
      </p>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default ProductCard;