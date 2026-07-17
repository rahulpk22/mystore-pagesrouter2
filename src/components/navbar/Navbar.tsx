import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const router = useRouter();

  const { cartItems } = useCart();

  const [search, setSearch] = useState("");

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity ?? 1),
    0,
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (search.trim()) {
      router.push({
        pathname: "/products",
        query: {
          search: search,
        },
      });
    }
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
        <Link href="/" className="text-4xl font-bold text-blue-800">
          MyStore
        </Link>

        <form onSubmit={handleSearch} className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            outline-none
            "
          />
        </form>

        <div className="flex gap-6">
          <Link
            href="/"
            className=" font-bold    text-blue-800 hover:text-green-800"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="font-bold  text-blue-800 hover:text-green-800"
          >
            Products
          </Link>

          <Link
            href="/about/about"
            className="font-bold  text-blue-800 hover:text-green-800"
          >
            About
          </Link>

          <Link
            href="/contact/contac"
            className="font-bold  text-blue-800 hover:text-green-800"
          >
            Contact
          </Link>

          <Link
            href="/cart/cart"
            className="relative  text-blue-800 hover:text-blue-800"
          >
            <FaShoppingCart size={24} />

            {cartCount > 0 && (
              <span
                className="
              absolute
              -top-2
              -right-3
              bg-yellow-600
              text-white
              rounded-full
              w-5
              h-5
              flex
              justify-center
              items-center
              text-xs
              "
              >
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
