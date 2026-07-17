import { products } from "@/types/product";
import ProductCard from "../productcard/ProductCard";

export default function FeaturedProducts() {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto py-14 px-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold  text-neutral-700">
          Featured Products
        </h2>

        <button className="text-blue-900 font-semibold">View All</button>
      </div>

      <div
        className="
grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-4
gap-6
"
      >
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
