
import ProductCard from "./ProductCard";

export default function ProductSection({
  title,
  products,
  onAddToCart,
}) {
  return (
    <section id="merch" className="px-5 py-16 lg:px-12 lg:py-24">
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-2xl font-black uppercase tracking-wider md:text-4xl">
          {title}
        </h2>

        <a href="#collections" className="text-xs font-bold uppercase underline">
          View All
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}