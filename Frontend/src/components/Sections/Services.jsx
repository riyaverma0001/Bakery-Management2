import { useState } from "react";
import { useGetServicesQuery } from "../../app/ApiSlice";
import config from '../../config'

export default function Services() {
  const { data, isLoading, error } = useGetServicesQuery();
  const [currentPage, setCurrentPage] = useState(0); // for slider dots

  if (isLoading) {
    return <p className="text-center py-4">Loading service section...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">Failed to load service</p>
    );
  }

  const services = data?.serviceData || [];
  const servicesPerPage = 3;
  const totalPages = Math.ceil(services.length / servicesPerPage);

  // Slice the services to show only current 3
  const visibleServices = services.slice(
    currentPage * servicesPerPage,
    currentPage * servicesPerPage + servicesPerPage
  );

  return (
    <section id="services" className="py-12 px-6 md:px-12 bg-[#aa5fa4]">
      <h2 className="text-[56px] font-bold text-white text-center mb-12">
        Main Services We Provide
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {visibleServices.map((service, index) => (
          <div
            key={index}
            className="service-card rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition min-h-[250px]"
          >
            <div className="service-img mb-4 flex items-center justify-center w-20 h-20">
              <img
                src={
                  service.image?.startsWith("/uploads")
                    ? `${config.API_URL}${service.image}`
                    : service.image
                }
                alt={service.title}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="service-content flex-1 flex flex-col justify-between">
              <h3 className="text-xl font-semibold mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-white text-[17px]"
               style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Dots Navigation */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-3">
          {Array.from({ length: totalPages }).map((_, pageIndex) => (
            <button
              key={pageIndex}
              onClick={() => setCurrentPage(pageIndex)}
              className={`w-4 h-4 rounded-full transition-colors cursor-pointer ${
                pageIndex === currentPage ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
