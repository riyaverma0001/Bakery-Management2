import { useState } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useGetHeroQuery } from "../../app/ApiSlice";
import config from "../../config";

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const { data, isLoading, error } = useGetHeroQuery();
  
  if (isLoading) {
    return <p className="text-center py-4">Loading Hero Section...</p>;
  }

  if (error) {
    return <p className="text-center py-4 text-red-500">Failed to load Hero</p>;
  }

  const heroSlides = data?.heroData || [];
  const currentSlide = heroSlides[currentIndex];

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? heroSlides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === heroSlides.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section id="hero"
  className="relative w-full h-[92vh] bg-cover bg-center flex items-center transition-all duration-500"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${
      currentSlide?.backgroundImage
        ? currentSlide.backgroundImage.startsWith("/uploads")
          ? `${config.API_URL}${currentSlide.backgroundImage}`
          : currentSlide.backgroundImage
        : "" // fallback if no image
    })`,
  }}
>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-white w-full md:w-3/5 pt-24 pr-10 ml-auto text-right">
  {/* Title */}
  <h1 className="font-bold text-[40px] md:text-[60px] leading-tight">
    {currentSlide?.title}
  </h1>

  {/* Subtitle */}
  <h2 className="text-gray-300 text-md md:text-xl leading-[30px] pt-2"
  style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
    {currentSlide?.subtitle}
  </h2>

  {/* Button */}
  <a href={currentSlide?.buttonLink}>
    <button className="rounded-full h-[50px] w-[200px] mt-10 bg-[#aa5fa4] text-white font-semibold hover:bg-[#8e4e88] hover:text-white hover:cursor-pointer transition"
    style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
      {currentSlide?.buttonText}
    </button>
  </a>
</div>

      </div>

      {/* Left/Right Arrows */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white text-3xl bg-black bg-opacity-50 p-2 rounded-full z-20"
      >
        <MdKeyboardArrowLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white text-3xl bg-black bg-opacity-50 p-2 rounded-full z-20"
      >
        <MdKeyboardArrowRight />
      </button>
    </section>
  );
}
