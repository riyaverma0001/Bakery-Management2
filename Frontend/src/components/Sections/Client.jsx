import { useGetClientsQuery } from "../../app/ApiSlice";
import { useState, useEffect } from "react";
import config from "../../config";

export default function Client() {
  const { data, isLoading, error } = useGetClientsQuery();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [clientsPerPage, setClientsPerPage] = useState(1);

  // Responsive: adjust clients per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setClientsPerPage(2); // Desktop
      else if (window.innerWidth >= 768) setClientsPerPage(2); // Tablet
      else setClientsPerPage(1); // Mobile
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto scroll every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev + clientsPerPage >= clients.length ? 0 : prev + clientsPerPage
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [clientsPerPage, data]);

  if (isLoading) return <p className="text-center py-4">Loading Clients data...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Failed to load clients data</p>;

  const sectionHeading = data?.clientData?.[0]?.sectionHeading;
  const clients = data?.clientData?.[0]?.clients;

  if (!clients || clients.length === 0)
    return <p className="text-center py-8">No client feedback available</p>;

  const visibleClients = clients.slice(currentIndex, currentIndex + clientsPerPage);

  // Dynamic width for cards
  const cardWidth = `${100 / clientsPerPage}%`;

  // Total pages for dots
  const totalPages = Math.ceil(clients.length / clientsPerPage);

  return (
    <div
      id="clients"
      className="client-says w-full flex flex-col px-6 md:px-12 py-16 bg-cover bg-center bg-no-repeat"
      style={{
        minHeight: "100vh", // 👈 Increased height
        backgroundImage: `url('/images/new/b.jpg')`, // 👈 Replace with your image path
        backgroundAttachment: "fixed", // 👈 Makes background fixed
      }}
    >
      {/* Section Heading */}
      <h3 className="text-white font-poppins font-bold mt-8 text-3xl md:text-[56px] text-center mb-12">
        {sectionHeading}
      </h3>

      {/* Carousel */}
      <div className="w-full flex gap-6 overflow-hidden justify-center">
        {visibleClients.map((client, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start bg-black/50 p-6 rounded-lg shadow-lg transition-all duration-500"
            style={{ width: cardWidth }}
          >
            {/* Client Image + Quote */}
            <div className="client-img flex flex-col items-center w-full md:w-1/4 relative">
              <img
                src={
                  client.image?.startsWith("/uploads")
                    ? `${config.API_URL}${client.image}`
                    : client.image
                }
                alt={client.clientName}
                className="h-[100px] w-[100px] object-cover rounded-full"
              />
              <h3 className="text-white font-sans text-[100px] leading-[80px] mt-2">“</h3>
            </div>

            {/* Client Content */}
            <div className="client-content w-full md:w-3/4 mt-6 md:mt-0 md:ml-6">
              <p className="text-white text-lg md:text-[16px] leading-[28px] tracking-wide"
              style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                {client.feedback}
              </p>
              <h5 className="text-white text-base md:text-[18px] leading-[28px] tracking-wide pt-4">
                - {client.clientName}, {client.designation}
              </h5>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 gap-3">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrentIndex(idx * clientsPerPage)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
              currentIndex / clientsPerPage === idx ? "bg-white" : "bg-white/50"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}
