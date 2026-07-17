import ProductCard from "@/components/productcard/ProductCard";
import { GetServerSideProps } from "next";
import { getProducts } from "@/services/productService";
import { Product } from "@/types/product";

interface ProductsPageProps {
  products: Product[];
}

export default function ProductsPage({ products }: ProductsPageProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const products = await getProducts();

  
  const search =
    typeof context.query.search === "string" ? context.query.search : "";

  
  let filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  const sort =
    typeof context.query.sort === "string" ? context.query.sort : "default";

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return {
    props: {
      products: filteredProducts,
    },
  };
};
