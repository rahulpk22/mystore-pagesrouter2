"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const banners = [
  {
    id: 1,
    title: "Mega Summer Sale",
    description: "Up to 50% OFF on Fashion Products",
    image: "/images/summer sale.webp",
  },

  {
    id: 2,
    title: "New Arrivals",
    description: "Latest Products Just For You",
    image: "/images/banner2.jpg",
  },

  {
    id: 3,
    title: "Special Weekend Offer",
    description: "Extra Discounts Available",
    image: "/images/banner3.jpg",
  },
];

export default function PromoCarousel() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div
              className="
relative
h-[250px]
rounded-xl
overflow-hidden
"
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="
object-cover
"
              />

              <div
                className="
absolute
inset-0
bg-black/40
flex
flex-col
justify-center
px-10
text-white
"
              >
                <h2
                  className="
text-3xl
font-bold
"
                >
                  {banner.title}
                </h2>

                <p
                  className="
mt-3
text-lg
"
                >
                  {banner.description}
                </p>

                <button
                  className="
mt-5
bg-white
text-black
px-5
py-2
rounded-lg
w-fit
"
                >
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
