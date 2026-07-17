import Image from "next/image";
import Link from "next/link";

import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      className="
      bg-white
      rounded-xl
      shadow
      hover:shadow-xl
      transition
      overflow-hidden
      "
    >
      <div
        className="
        h-60
        flex
        items-center
        justify-center
        bg-gray-100
        "
      >
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          className="object-contain h-52"
        />
      </div>

      <div className="p-5">
        <h2 className="font-semibold text-lg line-clamp-2">{product.title}</h2>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500">⭐ {product.rating}</span>

          <span className="text-gray-500">({product.reviews})</span>
        </div>

        <p className="text-xl font-bold text-black mt-3">₹{product.price}</p>

      
        <Link
          href={`/products/${product.id}`}
          className="
  block
  mt-4
  bg-black
  text-white
  text-center
  py-2
  rounded-lg
  hover:bg-gray-800
  "
        >
          View Product
        </Link>
      </div>
    </div>
  );
}
