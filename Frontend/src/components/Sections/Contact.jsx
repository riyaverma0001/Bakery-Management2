import { useGetContactsQuery } from "../../app/ApiSlice";
import config from "../../config";

export default function Contact() {
  const { data, isLoading, error } = useGetContactsQuery();

  if (isLoading) {
    return <p className="text-center py-8 text-gray-400">Loading contact info...</p>;
  }

  if (error) {
    return <p className="text-center py-8 text-red-500">Failed to load contact info</p>;
  }

  const contact = data?.contactData[0];

  if (!contact) {
    return <p className="text-center py-8 text-gray-400">No contact data available</p>;
  }

  return (
    <>
      {/* Repeating image strip */}
      <div
        className="w-full h-2"
        style={{
          backgroundImage: "url('/images/new/Slice1.png')",
          backgroundRepeat: "repeat-x",   // repeat horizontally
          backgroundSize: "auto 100%",    // keep same height
        }}
      />

      <section
        id="contacts"
        className="bg-[#aa5fa4] text-white py-12 md:py-16 px-6 md:px-12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Quick Links */}
          <div>
            <h3 className="text-[#471843] text-[26px] font-poppins font-bold text-lg mb-4">
              Quick Links
            </h3>
            <ul>
              {contact.quickLinks?.map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={link.link}
                    className="text-[17px] hover:text-pink-400 transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Work Times */}
          <div>
            <h3 className="text-[#471843] font-bold text-[26px] text-lg mb-4">
              Work Times
            </h3>
            <ul>
              {contact.workTimes?.map((time, index) => (
                <li key={index} className="text-[17px] mb-1">
                  {time.day} : {time.time}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#471843] font-bold text-[26px] mb-4">
              Contact Info
            </h3>
            <ul>
              <li className="text-lg font-semibold mb-2">{contact.contactInfo.phone}</li>
              <li className="text-[17px] mb-1">{contact.contactInfo.storeName}</li>
              <li className="text-[17px] mb-1">{contact.contactInfo.address}</li>
              <li className="text-[17px]">{contact.contactInfo.email}</li>
            </ul>
          </div>

          {/* About & Social */}
<div>
  <p className="text-[20px] leading-6 font-open-sans">{contact.aboutText}</p>
  
  {/* Social icons */}
  <div className="flex flex-wrap gap-4 mt-6">
    {contact.socialIcons?.map((icon, index) => (
      <a
        key={index}
        href={icon.link}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:border-white"
      >
        {/* Wavy round border */}
        <div
          className="w-12 h-12 flex items-center justify-center bg-[#70406b]"
          style={{
            clipPath:
              "polygon(50% 0%, 65% 10%, 80% 0%, 90% 15%, 100% 30%, 90% 50%, 100% 70%, 90% 85%, 80% 100%, 65% 90%, 50% 100%, 35% 90%, 20% 100%, 10% 85%, 0% 70%, 10% 50%, 0% 30%, 10% 15%, 20% 0%, 35% 10%)",
          }}
        >
          <img
            src={
              icon.image?.startsWith("/uploads")
                ? `${config.API_URL}${icon.image}`
                : icon.image
            }
            alt={icon.platform}
            className="w-7 h-7"
          />
        </div>
      </a>
    ))}
  </div>
</div>

        </div>
      </section>
    </>
  );
}