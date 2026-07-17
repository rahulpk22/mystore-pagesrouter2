import Image from "next/image";

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">


      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900">Contact Us</h1>

        <p className="text-gray-500 mt-4 text-lg">
          We'd love to hear from you. Feel free to reach out anytime.
        </p>
      </div>

    

      <div className="flex justify-center mb-12">
        <Image
          src="/images/Contact Us.jpg"
          alt="Contact"
          width={380}
          height={380}
          className="rounded-3xl shadow-xl"
        />
      </div>

      

      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8 space-y-8 ">
        <div className="flex items-center gap-5 hover:bg-white- ">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-2xl">
            📧
          </div>

          <div>
            <h3 className="text-xl font-semibold">Email</h3>

            <p className="text-gray-600">support@mystore.com</p>
          </div>
        </div>

        <hr />

        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-2xl">
            📞
          </div>

          <div>
            <h3 className="text-xl font-semibold">Phone</h3>

            <p className="text-gray-600">+91 98765 43210</p>
          </div>
        </div>

        <hr />

        <div className="flex items-center gap-5 ">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-2xl">
            📍
          </div>

          <div>
            <h3 className="text-xl font-semibold ">Address</h3>

            <p className="text-gray-600">Kochi, Kerala, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
