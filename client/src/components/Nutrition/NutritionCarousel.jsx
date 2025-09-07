import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import NutritionCarouselCard from "./NutritionCarouselCard";

const NutritionCarousel = () => {
  const [categories, setCategories] = useState([
    {
      image:
        "https://s.alicdn.com/@sc04/kf/H676c3bb352e24375bb35551648596567M.jpg_300x300.jpg",
      title: "Protien & Fitness",
    },
    {
      image:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/360b6dc4-fbba-5471-949e-8415d7d13e1d/910b9a13-4eaa-50b5-a6dc-713984fd0d6f.jpg",
      title: "Sleep & stress",
    },
    {
      image:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/57f36cc8-a916-5752-b897-ed7aee6c8014/6528398e-1745-5f2b-8b29-66a4832ba6b4.jpg",
      title: "Digestion & Weight Loss",
    },
    {
      image:
        "https://images.immediate.co.uk/production/volatile/sites/2/2024/11/best-omega-3-supplement-uk-41b03f4.png?resize=768,711",
      title: "Omegas & CoQ10",
    },
    {
      image:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/37000d4c-6b16-5874-a25a-b6a603489b4c/f4f43772-24c9-567b-861f-2e998868d63d.jpg",
      title: "Beauty & Skin Care",
    },
    {
      image:
        "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/f04c31cc-6d28-5b87-b5dd-eecfa9d735d1/78b7eb7a-896e-57ff-b047-c69590dd28e7.jpg",
      title: "Immunity & Bones",
    },
  ]);

  const slideConfig = {
    slidesPerView: 1,
    spaceBetween: 10,
    pagination: {
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 10,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 0,
      },
    },
    modules: [Navigation],
    className: "diningSwiper",
    navigation: true,
  };

  return (
    <>
      <div className="lg:hidden grid grid-cols-2 gap-2">
        {categories.map((each, index) => (
          <NutritionCarouselCard key={index} {...each} />
        ))}
      </div>
      <div className="hidden lg:block">
        <Swiper {...slideConfig}>
          {categories.map((each, index) => (
            <SwiperSlide key={index}>
              <NutritionCarouselCard {...each} key={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default NutritionCarousel;
