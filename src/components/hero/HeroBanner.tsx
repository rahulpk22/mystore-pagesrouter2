import Link from "next/link";

export default function HeroBanner() {
  return (
    <section
      className="
      relative
      bg-cover
      bg-center
      bg-no-repeat
      min-h-[500px]
      flex
      items-center
      "
      style={{
        backgroundImage: "url('/images/banner.webp')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-white">
        <p className="text-yellow-400 font-semibold text-lg"></p>

        <h1 className="text-5xl font-bold mt-4 leading-tight">
          Shop Everything
          <br />
          You Love
        </h1>

        <p className="mt-5 text-lg text-gray-200 max-w-lg">
          Discover the latest electronics, fashion, jewellery and more at
          amazing prices.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/products"
            className="
            bg-blue-400
            px-8
            py-3
            rounded-lg
            font-semibold
            hover:bg-white
            hover:text-black
            "
          >
            Shop Now
          </Link>

          <Link
            href="/about/about"
            className="
            border
            border-white
            px-8
            py-3
            rounded-lg
            hover:bg-white
            hover:text-black
            "
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
