import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-3 gap-10 items-center">
      
        <div className="flex justify-center">
          <Image
            src="/images/about.jpg"
            alt="About Us"
            width={420}
            height={500}
            className="rounded-3xl shadow-2xl object-cover"
          />
        </div>

  
        <div className="bg-white shadow-xl rounded-2xl p-8 h-full">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">About Us</h2>

          <p className="text-gray-600 leading-8">
            Welcome to MyStore, your trusted online shopping destination. We
            provide high-quality products at affordable prices with a secure and
            seamless shopping experience.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            Our commitment is to deliver premium products, fast shipping, secure
            payments, and outstanding customer support.
          </p>
        </div>

        
        <div className="bg-white shadow-xl rounded-2xl p-8 h-full">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h2>

          <p className="text-gray-600 leading-8 mb-6">
            To provide customers with the best shopping experience through
            quality products, affordable prices, and reliable services.
          </p>

          <hr className="my-6" />

          <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Vision</h2>

          <p className="text-gray-600 leading-8">
            To become one of the most trusted global eCommerce platforms,
            recognized for innovation, quality, and customer satisfaction.
          </p>
        </div>
      </div>
    </section>
  );
}
