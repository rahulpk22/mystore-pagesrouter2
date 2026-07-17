import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold">MyStore</h2>

          <p className="mt-4">Your trusted online shopping destination.</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>

          <ul className="space-y-2">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/cart">Cart</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Contact</h3>

          <p>Email: support@mystore.com</p>

          <p>Phone: +91 9876543210</p>
        </div>
      </div>

      <p className="text-center mt-10">© 2026 MyStore. All Rights Reserved.</p>
    </footer>
  );
}
