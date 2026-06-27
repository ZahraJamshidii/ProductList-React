import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      name: "لپ‌تاپ",
      price: 35000000,
      description: "لپ‌تاپ قدرتمند مناسب برنامه‌نویسی و طراحی.",
    },
    {
      id: 2,
      name: "گوشی موبایل",
      price: 18000000,
      description: "گوشی هوشمند با دوربین حرفه‌ای و باتری قوی.",
    },
    {
      id: 3,
      name: "هدفون بی‌سیم",
      price: 2500000,
      description: "هدفون با کیفیت صدای عالی و حذف نویز.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 to-purple-100 p-8">
      <h1 className="text-4xl font-bold text-center text-indigo-800 mb-10">
        🛍️ لیست محصولات
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;