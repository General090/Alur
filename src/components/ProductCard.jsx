
export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group">
      <div className="relative overflow-hidden bg-gray-100">
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 bg-black px-3 py-2 text-[10px] font-bold text-white">
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex items-start justify-between gap-3 py-4">
        <div>
          <h3 className="text-sm font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm text-gray-500">
            ${product.price.toFixed(2)}
          </p>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="border border-black px-3 py-2 text-xs font-bold transition hover:bg-black hover:text-white"
        >
          ADD +
        </button>
      </div>
    </div>
  );
}