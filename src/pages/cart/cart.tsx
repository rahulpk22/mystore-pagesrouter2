import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } =
    useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity ?? 1),
    0,
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl text-neutral-800 font-bold mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <h2 className="text-xl text-blue-800">Your cart is empty</h2>
      ) : (
        <>
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-6 border rounded-lg p-5 mb-5 shadow bg-gray-400 hover:bg-white"
            >
              <Image
                src={product.image}
                alt={product.title}
                width={100}
                height={100}
                className="object-cover"
              />

              <div className="flex-1">
                <h2 className="text-lg font-bold">{product.title}</h2>

                <p className="text-blue-900 font-bold mt-2">₹{product.price}</p>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decreaseQuantity(product.id)}
                    className="bg-blue-900 text-white px-4 py-2 rounded"
                  >
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(product.id)}
                    className="bg-blue-900 text-white px-4 py-2 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(product.id)}
                  className="mt-4 bg-black text-white px-4 py-2 rounded  hover:bg-yellow-600"
                >
                  Remove
                </button>
              </div>

              <div>₹{(product.price * (product.quantity ?? 1)).toFixed(2)}</div>
            </div>
          ))}

          <div className="text-right mt-8">
            <h2 className="text-3xl font-bold">
              Total : ₹{totalPrice.toFixed(2)}
            </h2>

            <button
              className="
              mt-5
              bg-blue-900
              text-white
              hover:bg-yellow-600
              px-8
              py-3
              rounded-lg
              "
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}
