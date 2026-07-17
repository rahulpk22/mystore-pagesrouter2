import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="
      mt-8
      bg-blue-900
      text-white
      px-8
      py-3
      rounded-lg
      font-semibold
      hover:bg-blue-700
      transition
      "
    >
      Add To Cart
    </button>
  );
}
