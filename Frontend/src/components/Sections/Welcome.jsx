import { useGetWelcomeQuery } from "../../app/ApiSlice";
import config from '../../config'

export default function Welcome({ welcome }) {
  const { data, isLoading, error } = useGetWelcomeQuery();

  if (isLoading) {
    return <p className="text-center py-4">Loading Welcome Section...</p>;
  }

  if (error) {
    return <p className="text-center py-4 text-red-500">Failed to load Welcome Section</p>;
  }

  const heading = data?.welcomeData[0]?.heading || "";
  const subheading = data?.welcomeData[0]?.subHeading;
  const description = data?.welcomeData[0]?.description;
  const buttonText = data?.welcomeData[0]?.buttonText;
  const buttonLink = data?.welcomeData[0]?.buttonLink;
  const image = data?.welcomeData[0]?.image;

  const headingParts = heading.split(" ");
  const firstPart = headingParts.slice(0, 3).join(" ");
  const secondPart = headingParts.slice(3).join(" ");

  return (
    <section
      id="welcome"
      className="w-full min-h-[90vh] border-b border-gray-300 flex flex-col md:flex-row items-center justify-between bg-[#f4f4f4] pt-6 px-4 sm:px-6 md:px-12"
    >
      {/* Text Content */}
      <div className="welcome-content text-center md:text-center w-full md:w-1/2 mb-8 md:mb-0">
        <h2 className="font-bold text-3xl sm:text-4xl md:text-[56px] leading-snug sm:leading-normal md:leading-[64px] mb-4">
          <span className="block text-[#aa5fa4]">{firstPart}</span>
          <span className="block text-[#333]">{secondPart}</span>
        </h2>

        {subheading && (
          <h3 className="text-lg sm:text-xl text-gray-700 mb-3">
            {subheading}
          </h3>
        )}

        <p
          className="mt-4 sm:mt-5 text-gray-500 tracking-wide text-[14px] sm:text-[15px]"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
        >
          {description}
        </p>

        <a href={buttonLink}>
          <button
            className="welcome-btn relative overflow-hidden bg-[#aa5fa4] text-white rounded-[22px] px-6 sm:px-8 py-3 sm:py-4 mt-6 font-semibold text-[13px] sm:text-[14px] hover:bg-[#8f4f8a] transition-all duration-300"
            style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
          >
            {buttonText}
          </button>
        </a>
      </div>

      {/* Image */}
      <div className="welcome-img w-full md:w-1/2 flex justify-center md:justify-end">
        <img
          src={
            image?.startsWith("/uploads")
              ? `${config.API_URL}${image}`
              : image
          }
          alt="Welcome"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}
