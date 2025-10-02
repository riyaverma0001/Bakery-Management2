import { useGetChefsQuery } from "../../app/ApiSlice";
import { useState } from "react";
import config from "../../config";

export default function Chef() {
  const { data, isLoading, error } = useGetChefsQuery();
  const [currentPage, setCurrentPage] = useState(0);

  if (isLoading)
    return <p className="text-center py-4">Loading Chefs data...</p>;
  if (error)
    return (
      <p className="text-center py-4 text-red-500">
        Failed to load chefs data
      </p>
    );

  const sectionheading = data?.chefData[0]?.sectionHeading || "";
  const sectiondescription = data?.chefData[0]?.sectionDescription || "";
  const chefs = data?.chefData[0]?.chefs || [];

  // Split heading for color effect
  const mid = Math.ceil(sectionheading.length / 2);
  const headingFirstHalf = sectionheading.slice(0, mid);
  const headingSecondHalf = sectionheading.slice(mid);

  const itemsPerPage = 3; // 3 chef cards per page
  const totalPages = Math.ceil(chefs.length / itemsPerPage);

  const getVisibleChefs = () => {
    const start = currentPage * itemsPerPage;
    return chefs.slice(start, start + itemsPerPage);
  };

  return (
    <section
      id="chefs"
      className="chef relative flex flex-col items-center w-full py-20 px-6 md:px-12 bg-gray-50"
      style={{ minHeight: "350px" }} // reduced section height
    >
      {/* Section Heading */}
      <div className="w-full max-w-6xl text-center mb-12">
        <h3 className="text-4xl md:text-5xl font-bold font-poppins">
          <span className="text-[#aa5fa4]">{headingFirstHalf}</span>
          <span className="text-black">{headingSecondHalf}</span>
        </h3>
        <p
          className="mt-4 text-[17px] md:text-lg font-open-sans text-gray-600 max-w-3xl mx-auto"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
        >
          {sectiondescription}
        </p>
      </div>

      {/* Chefs Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl"
        style={{ minHeight: "200px" }} // reduced grid height
      >
        {getVisibleChefs().map((chef, index) => (
          <div
            key={index}
            className="relative flex flex-col h-56 items-center bg-white rounded-3xl shadow-xl overflow-hidden group hover:-translate-y-2 hover:shadow-2xl transition-transform duration-500"
          >
            {/* Accent background */}
            <div className="absolute top-0 left-0 w-full h-36 bg-gradient-to-r from-[#aa5fa4]/50 to-transparent -rotate-3 transform origin-top-left"></div>

            {/* Chef Image */}
            <div className="w-32 h-44 md:w-36 md:h-48 rounded-full overflow-hidden border-4 border-white -mt-16 shadow-lg relative z-10">
              <img
                src={
                  chef.image?.startsWith("/uploads")
                    ? `${config.API_URL}${chef.image}`
                    : chef.image
                }
                alt={chef.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Chef Info */}
            <div className="text-center mt-5 px-4 pb-5">
              <h4 className="text-lg md:text-xl font-bold font-poppins text-gray-800">
                {chef.name}
              </h4>
              <h5
                className="text-sm md:text-[16px] text-gray-600 mb-2"
                style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
              >
                {chef.designation}
              </h5>

              {/* Optional socials */}
              <div className="flex justify-center gap-3">
                {chef.socials?.map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-gray-800 hover:bg-[#aa5fa4] hover:text-white transition"
                  >
                    <img
                      src={social.icon}
                      alt={social.platform}
                      className="w-4 h-4"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-3">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentPage(idx)}
              className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
                currentPage === idx ? "bg-[#aa5fa4]" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      )}
    </section>
  );
}
