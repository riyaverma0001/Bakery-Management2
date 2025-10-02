import { useGetBlogsQuery } from "../../app/ApiSlice";
import { useState } from "react";
import config from "../../config";

export default function Blog() {
  const { data, isLoading, error } = useGetBlogsQuery();
  const [currentPage, setCurrentPage] = useState(0); // track current blog page

  if (isLoading) return <p className="text-center py-4">Loading Blogs data...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Failed to load blogs data</p>;

  const sectionheading = data?.blogData?.[0]?.sectionHeading;
  const sectionsubheading = data?.blogData?.[0]?.sectionSubheading;
  const bgText = data?.blogData?.[0]?.bgText;
  const bgImage = data?.blogData?.[0]?.bgImage;
  const blogs = data?.blogData?.[0]?.blogs || [];

  if (!blogs || blogs.length === 0) return <p className="text-center py-8">No blogs available</p>;

  const itemsPerPage = 2;
  const totalPages = Math.ceil(blogs.length / itemsPerPage);

  const getVisibleBlogs = () => {
    const start = currentPage * itemsPerPage;
    return blogs.slice(start, start + itemsPerPage);
  };

  return (
    <div id="blog" className="blogs w-full py-12 px-6 md:px-12">
      {/* Blog Header */}
      <div className="w-full max-w-6xl mx-auto text-center md:text-left mb-10">
        <h3 className="font-poppins font-bold text-[50px] md:text-[56px] text-center">
          {(() => {
            if (!sectionheading) return null;
            const words = sectionheading.split(" ");
            const firstHalf = words.slice(0, 1).join(" ");
            const secondHalf = words.slice(1).join(" ");
            return (
              <>
                <span className="text-[#aa5fa4]">{firstHalf} </span>
                <span className="text-[#333]">{secondHalf}</span>
              </>
            );
          })()}
        </h3>
        <h5
          className="text-lg md:text-[20px] text-[#555] mt-3 leading-[30px] text-center"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
        >
          {sectionsubheading}
        </h5>
      </div>

      {/* Blog Grid */}
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-8 justify-center items-start">
        {/* Background Image */}
        {bgImage && (
          <div
            className="w-full md:w-1/3 min-h-[250px] md:min-h-[400px] bg-cover bg-center flex items-end rounded-lg shadow-md"
            style={{
              backgroundImage: `url(${
                bgImage?.startsWith("/uploads")
                  ? `${config.API_URL}${bgImage}`
                  : bgImage
              })`,
            }}
          >
            <p className="text-[18px] md:text-[22px] text-white font-poppins font-bold mb-6 ml-4">
              {bgText}
            </p>
          </div>
        )}

        {/* Blog Cards */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-4 flex-1">
          {getVisibleBlogs().map((blog, index) => (
            <div
              key={index}
              className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden w-full md:w-1/2"
            >
              {blog.image && (
                <div>
                  <img
                    src={
                      blog.image?.startsWith("/uploads")
                        ? `${config.API_URL}${blog.image}`
                        : blog.image
                    }
                    alt={blog.title}
                    className="w-full h-48 md:h-56 object-cover"
                  />
                </div>
              )}
              <div className="flex-1 w-full p-4">
                <h5 className="text-[13px] md:text-sm text-[#242424] font-open-sans mt-2">
                  {blog.subtitle}
                </h5>
                <h4 className="text-lg md:text-[22px] font-poppins font-bold text-[#242424] mb-2">
                  {blog.title}
                </h4>
                <p
                  className="text-[17px] md:text-[15px] text-[#545454] font-open-sans leading-relaxed"
                  style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
                >
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>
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
    </div>
  );
}
