import { useState, useEffect } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useGetSpecialRecipeQuery } from "../../app/ApiSlice";
import config from '../../config'

export default function SpecialRecipe({ special }) {
  const { data, isLoading, error } = useGetSpecialRecipeQuery();

  const specialSlides = data?.specialRecipeData || [];
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    if (!isLoading && specialSlides.length > 0) {
      const savedIndex = localStorage.getItem("specialRecipeIndex");
      setCurrentIndex(savedIndex ? parseInt(savedIndex) : 0);
    }
  }, [isLoading, specialSlides.length]);

  useEffect(() => {
    if (currentIndex !== null) {
      localStorage.setItem("specialRecipeIndex", currentIndex);
    }
  }, [currentIndex]);

  if (isLoading || currentIndex === null) {
    return <p className="text-center py-4">Loading special recipe section...</p>;
  }

  if (error) {
    return <p className="text-center py-4 text-red-500">Failed to load special recipe section.</p>;
  }

  const currentSlide = specialSlides[currentIndex];

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? specialSlides.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === specialSlides.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section id="specialRecipe" className="relative w-full h-[80vh]">
      {/* Fixed Background Layer */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-fixed"
        style={{
          backgroundImage: `url(${
            currentSlide.backgroundImage?.startsWith("/uploads")
              ? `${config.API_URL}${currentSlide.backgroundImage}`
              : currentSlide.backgroundImage
          })`,
        }}
      />

      {/* Content Layer */}
      <div className="special flex items-center w-full h-full relative z-10">
        {/* Image */}
        <div className="special-img flex items-center justify-center h-[80%] w-[35%] ml-6 md:ml-12">
          <img
            src={
              currentSlide.image?.startsWith("/uploads")
                ? `${config.API_URL}${currentSlide.image}`
                : currentSlide.image
            }
            alt={currentSlide.heading}
            className="object-cover rounded-lg"
          />
        </div>

        {/* Divider */}
        <div className="hidden md:block border border-white h-[65%] mx-6"></div>

        {/* Content */}
        <div className="special-content text-white h-[70%] w-[65%] pr-8 md:pr-20 ml-6 md:ml-0 text-left">
          <h2 className="text-[56px] font-bold mb-5">
            {currentSlide.heading}
          </h2>
          <p className="text-[16px] leading-[30px] mb-8 font-light text-gray-200"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
            {currentSlide.description}
          </p>
          {currentSlide.buttonLink && (
            <a href={currentSlide.buttonLink}>
              <button className="relative overflow-hidden bg-[#aa5fa4] text-white px-6 py-3 rounded-[20px] w-[200px] h-[50px] transition-colors duration-400 hover:text-[#aa5fa4] hover:bg-white hover:cursor-pointer" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                {currentSlide.buttonText}
                <span className="absolute top-0 left-[-200%] w-[200%] h-full bg-gradient-to-r from-transparent via-black/60 to-transparent transition-all duration-600 ease-in-out hover:left-[100%]" ></span>
              </button>
            </a>
          )}
        </div>
      </div>

      {/* Arrows */}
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
