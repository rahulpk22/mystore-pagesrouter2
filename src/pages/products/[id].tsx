import Image from "next/image";
import { GetServerSideProps } from "next";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { products, Product } from "@/types/product";

interface Props {
  product: Product | null;
}

export default function ProductDetails({ product }: Props) {
  if (!product) {
    return <h1 className="text-center py-20 text-3xl">Product Not Found</h1>;
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div
          className="
          bg-gray-100
          rounded-2xl
          p-10
          flex
          justify-center
          "
        >
          <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="object-contain h-96"
          />
        </div>

        <div>
          <p className="uppercase text-gray-500">{product.category}</p>

          <h1 className="text-4xl font-bold mt-3">{product.title}</h1>

          <div className="flex gap-3 mt-5">
            <span
              className="
              bg-blue-900
              text-white
              px-3
              py-1
              rounded
              "
            >
              ⭐ {product.rating}
            </span>

            <span>{product.reviews} Reviews</span>
          </div>

          <h2
            className="
            text-3xl
            text--600
            
            font-bold
            mt-6
            "
          >
            ₹{product.price}
          </h2>

          <p className="mt-6 text-gray-700 leading-7">{product.description}</p>

          <div className="mt-8 space-y-2">
            <p>✅ Free Delivery</p>

            <p>✅ 7 Days Easy Return</p>

            <p>✅ Secure Payment</p>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </section>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = Number(context.params?.id);

  const product = products.find((p) => p.id === id) || null;

  return {
    props: {
      product,
    },
  };
};
