import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "Electronics",
    image: "/images/electronics.jpg",
    link: "electronics",
  },
  {
    name: "Jewellery",
    image: "/images/Jewellery.jpg",
    link: "jewelery",
  },
  {
    name: "Men's Fashion",
    image: "/images/Men's Fashion.jpg",
    link: "men's clothing",
  },
  {
    name: "Women's Fashion",
    image: "/images/Women's Fashion.jpg",
    link: "women's clothing",
  },
];

export default function Categories() {
  return (
    <section className="bg--100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900">Category</h2>

          <Link
            href="/products"
            className="text-blue-900 font-semibold hover:text-black- transition"
          >
            View All →
          </Link>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${category.link}`}
            >
              <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden">
                
                <div className="flex justify-center items-center h-72 bg-white p-8">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={180}
                    height={180}
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

            
                <div className="pb-8 px-4 text-center">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {category.name}
                  </h3>

                  <p className="text-gray-500 mt-2 text-sm">Shop Collection</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
