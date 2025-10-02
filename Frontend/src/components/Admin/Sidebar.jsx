/* src/components/Sidebar.jsx */
export const Sidebar = ({ navlinks, activePath }) => {
  return (
    <aside className="w-60 bg-[#f4f4f4] border-r border-gray-200 flex flex-col p-6">
      {/* Logo */}
      <div className="mb-6 -mt-7 md:mb-10 flex justify-center">
        <img src="/images/cakerylogo.png" alt="Logo" className="w-40" />
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-3">
        {navlinks?.map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            className={`px-5 py-3 rounded-xl text-[15px] font-medium transition-all duration-300 ${
              activePath === link.href
                ? "bg-[#aa5fa4] text-white shadow-lg"
                : "text-gray-700 hover:bg-[#e0c3e6] hover:text-[#aa5fa4] hover:shadow-md"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
};
