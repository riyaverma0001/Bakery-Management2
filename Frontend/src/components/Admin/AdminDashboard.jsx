import {
  useGetAdminDashboardDataQuery,
  useLogoutAdminMutation,
} from "../../app/ApiSlice";
import { Sidebar } from "./Sidebar";
import toast from "react-hot-toast";
import { useState } from "react";
import { Card } from "./Card";

import { TbSquareToggle } from "react-icons/tb";

// Function to decode JWT payload
function decodeJWT(token) {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch (e) {
    return null;
  }
}

export const AdminDashboard = () => {
  const { data, isLoading, error } = useGetAdminDashboardDataQuery();
  const [LogoutAdmin] = useLogoutAdminMutation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await LogoutAdmin().unwrap();
      localStorage.removeItem("adminToken");
      toast.success("Logged Out Successfully.");
      window.location.href = "/api/admin/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isLoading) {
    return <p className="text-center py-6">Loading admin dashboard...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-6 text-red-500">
        Failed to load admin dashboard
      </p>
    );
  }

  // console.log(data)
  const dashboard = data?.adminDashboardData?.[0] || {};
  const welcomeMessageTitle = dashboard?.welcomeMessage?.title;
  const welcomeMessageSubTitle = dashboard?.welcomeMessage?.subtitle;
  const navlinks = dashboard?.navbarLinks || [];
  const productCount = data?.productCount || [];
  const clientCount = data?.clientCount;
  const chefCount = data?.chefCount;

  function capitalizeFirstLetter(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

  // Get admin name from JWT in localStorage
  const token = localStorage.getItem("adminToken");
  const decoded = decodeJWT(token);
  const adminName = decoded?.name || "Admin";
  const displayName = capitalizeFirstLetter(adminName);


  return (
    <div className="flex min-h-screen font-poppins bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Sidebar (responsive) */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white/80 backdrop-blur-md shadow-xl transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0`}
      >
        {/* Close button for mobile */}
        <div className="flex justify-end p-4 md:hidden">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <TbSquareToggle/>
          </button>
        </div>

        {/* Scrollable nav */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          <Sidebar navlinks={navlinks} activePath="/api/adminDashboard" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded bg-purple-100 hover:bg-purple-200 transition"
            onClick={() => setSidebarOpen(true)}
          >
            <TbSquareToggle/>
          </button>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#aa5fa4]">
            Admin Dashboard
          </h2>

          <form onSubmit={handleLogout} method="POST">
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-600 font-medium rounded-lg shadow transition"
            >
              <img
                src="/images/newicons/adminLogout.png"
                alt="Logout"
                className="w-5 h-5"
              />
              <span className="hidden sm:block">Logout</span>
            </button>
          </form>
        </div>

        {/* Welcome message */}
        <div className="bg-gradient-to-r from-purple-200 via-pink-100 to-purple-100 p-6 rounded-2xl shadow-lg mb-8 text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#aa5fa4] mb-3">
            {welcomeMessageTitle} {displayName} !
          </h3>
          <p
            className="text-gray-700 text-sm sm:text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
          >
            {welcomeMessageSubTitle}
          </p>
        </div>

        {/* Bakery info section */}
        <div className="flex flex-col md:flex-row items-center bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-8 gap-6">
          {/* Bakery image */}
          <div className="flex-shrink-0">
            <img
              src="/images/maincake.jpeg" // Replace with your bakery image path
              alt="Bakery"
              className="w-64 h-40 md:w-80 md:h-48 object-cover rounded-2xl shadow-md"
            />
          </div>

          {/* Bakery description */}
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#aa5fa4] mb-2">
              About Our Bakery
            </h3>
            <p
              className="text-gray-700 text-sm sm:text-lg max-w-xl"
              style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
            >
              Welcome to our bakery! We specialize in freshly baked goods made
              from the finest ingredients. From classic breads to delicious
              pastries, we bring joy to every bite. Our mission is to make your
              day a little sweeter with our handcrafted creations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
  <Card 
    title="Products" 
    value={data?.productCount || 0}  
    icon="/images/newicons/product.png" 
  />
  <Card 
    title="Clients" 
    value={data?.clientCount || 0} 
    icon="/images/newicons/client.png" 
  />
  <Card 
    title="Chefs" 
    value={data?.chefCount || 0} 
    icon="/images/newicons/chef.png" 
  />
</div>


      </main>
    </div>
  );
};


{/* Cards */}
        // <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        //   {cards.map((card, idx) => (
            // <div
            //   key={idx}
            //   className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition text-center"
            // >
              {/* Card Icon (optional) */}
              {/* {card.icon && (
                // <img
                //   src={card.icon}
                //   alt={card.title}
                //   className="mx-auto w-12 h-12 mb-4"
                // />
              )} */}
              // <h3 className="text-[#aa5fa4] font-semibold mb-2 text-lg">
              //   {card.title}
              // </h3>
              // <p
            //     className="text-2xl sm:text-3xl font-bold text-gray-800"
            //     style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
            //   >
            //     {card.value}
            //   </p>
            // </div>
        //   ))}
        // </div>