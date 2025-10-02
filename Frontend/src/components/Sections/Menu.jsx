import { useGetMenuQuery } from "../../app/ApiSlice";
import { useState } from "react";

export default function Menu() {
  const { data, isLoading, error } = useGetMenuQuery();
  const [currentPage, setCurrentPage] = useState(0);

  if (isLoading) return <p className="text-center py-4">Loading Menu Section...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Failed to load Menu</p>;

  const heading = data?.menuData[0]?.heading;
  const subheading = data?.menuData[0]?.subheading;
  const menuLeft = data?.menuData?.[0]?.items?.filter(item => item.section === "left") || [];
  const menuRight = data?.menuData?.[0]?.items?.filter(item => item.section === "right") || [];

  const itemsPerPage = 3; 
  const totalPages = Math.ceil(Math.max(menuLeft.length, menuRight.length) / itemsPerPage);

  const getVisibleItems = (items) => {
    const start = currentPage * itemsPerPage;
    return items.slice(start, start + itemsPerPage);
  };

  return (
    <div
      id="menu"
      className="menu w-[96.7%] min-h-[80vh] relative px-5 py-16"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6)),
          url('/images/new/menu-left.png'),
          url('/images/new/menu-right.png')
        `,
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
        backgroundPosition: "center, left center, right center",
        backgroundSize: "cover, auto 80%, auto 80%",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div className="menu-header text-center md:text-center mb-12">
        <h2 className="font-poppins font-bold text-[56px] inline-block relative">
          {heading && (() => {
            const mid = Math.ceil(heading.length / 2);
            const firstHalf = heading.slice(0, mid);
            const secondHalf = heading.slice(mid);
            return (
              <>
                <span className="text-[#aa5fa4]">{firstHalf}</span>
                <span className="text-[#333]">{secondHalf}</span>
              </>
            );
          })()}
        </h2>
        <p className="text-[20px] text-[#555] mt-2 leading-[30px]"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
          {subheading}
        </p>
      </div>

      {/* Menu Items */}
      <div className="menu-items flex flex-col md:flex-row items-start justify-evenly gap-8 min-h-[400px]">
        {/* Left Menu */}
        <div className="menu-left w-full md:w-2/5 flex flex-col justify-between h-full">
          {getVisibleItems(menuLeft).map((item, index) => (
            <div key={index} className="menu-item py-5 border-b border-gray-300">
              <h4 className="text-[20px] font-poppins font-bold text-[#242424] mb-2">{item.name}</h4>
              <p className="text-[17px] font-sans text-[#555]">
                {item.description}
                <span className="float-right text-[#aa5fa4] font-poppins font-bold">
                  ${item.price.toFixed(2)}
                </span>
              </p>
            </div>
          ))}
          {/* Fill empty space if fewer than 3 items */}
          {getVisibleItems(menuLeft).length < itemsPerPage &&
            Array.from({ length: itemsPerPage - getVisibleItems(menuLeft).length }).map((_, i) => (
              <div key={`empty-left-${i}`} className="menu-item py-5 border-b border-transparent">&nbsp;</div>
            ))
          }
        </div>

        {/* Right Menu */}
        <div className="menu-right w-full md:w-2/5 flex flex-col justify-between h-full">
          {getVisibleItems(menuRight).map((item, index) => (
            <div key={index} className="menu-item py-5 border-b border-gray-300">
              <h4 className="text-[20px] font-poppins font-bold text-[#242424] mb-2">{item.name}</h4>
              <p className="text-[16px] font-sans text-[#555]">
                {item.description}
                <span className="float-right text-[#aa5fa4] font-poppins font-bold">
                  ${item.price.toFixed(2)}
                </span>
              </p>
            </div>
          ))}
          {/* Fill empty space if fewer than 3 items */}
          {getVisibleItems(menuRight).length < itemsPerPage &&
            Array.from({ length: itemsPerPage - getVisibleItems(menuRight).length }).map((_, i) => (
              <div key={`empty-right-${i}`} className="menu-item py-5 border-b border-transparent">&nbsp;</div>
            ))
          }
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6 gap-3">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrentPage(idx)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${currentPage === idx ? "bg-[#aa5fa4]" : "bg-gray-300"}`}
          ></span>
        ))}
      </div>
    </div>
  );
}
