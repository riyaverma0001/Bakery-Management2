import { useState, useRef } from "react";
import { useGetHeaderQuery, useLogoutUserMutation, useGetCartQuery } from "../../app/ApiSlice";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
import config from "../../config";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data, isLoading, error } = useGetHeaderQuery();
  const [LogoutUser] = useLogoutUserMutation();
  const navigate = useNavigate();
  const cartIconRef = useRef(null);

  // Decode token to get userId
  let userId = null;
  const token = localStorage.getItem("userToken");
  if (token) {
    try {
      const decoded = jwtDecode(token);
      userId = decoded.id || decoded.userId || decoded._id;
    } catch (err) {
      localStorage.removeItem("userToken");
      userId = null;
    }
  }

  // Fetch cart for user
  const { data: cartData } = useGetCartQuery(userId, { skip: !userId });
  const cartItems = cartData?.cartData?.items || [];
  const totalCartItems = cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);

  const handleLogout = async () => {
    try {
      await LogoutUser().unwrap();
      toast.success("Logged Out Successfully.");
      localStorage.removeItem("userToken");
      window.location.href = "/api/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleCartClick = () => {
    if (userId) {
      navigate(`/api/cart/${userId}`);
    } else {
      toast.error("Please login to view your cart");
      navigate("/api/login");
    }
  };

  if (isLoading) return <p className="text-center py-4">Loading header...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Failed to load header</p>;

  const logo = data?.headerData[0]?.logo?.startsWith("/uploads")
    ? `${config.API_URL}${data.headerData[0].logo}`
    : data.headerData[0].logo;

  const navLinks = data?.headerData[0]?.navLinks || [];
  const contact = data?.headerData[0]?.contact;
  const socialIcons = data?.headerData[0]?.socialIcons;

  // Split links for left and right
  const mid = Math.ceil(navLinks.length / 2);
  const leftLinks = navLinks.slice(0, mid);
  const rightLinks = navLinks.slice(mid);

  return (
    <>
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-50">
        {/* Top Contact & Social */}
        <div className="flex justify-between items-center bg-black text-white px-4 sm:px-6 py-2 text-sm">
          <div className="flex gap-6 items-center text-[16px]">
            <p className="flex items-center gap-2">
              <img src="/images/newicons/phone.png" alt="phone" className="w-4 h-4" />
              {contact?.phone}
            </p>
            <p className="flex items-center gap-2">
              <img src="/images/newicons/email.png" alt="email" className="w-4 h-4" />
              {contact?.email}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialIcons?.map((icon, i) => (
              <a key={i} href={icon.link} target="_blank" rel="noreferrer">
                <img
                  src={icon.image?.startsWith("/uploads") ? `${config.API_URL}${icon.image}` : icon.image}
                  alt={icon.platform}
                  className="w-5 h-5"
                />
              </a>
            ))}
            <div className="border-l border-white h-5 mx-2 hidden sm:block"></div>

            {/* Cart Icon with count */}
            <a
              id="cart-icon"
              onClick={handleCartClick}
              ref={cartIconRef}
              className="relative"
            >
              <img src="/images/newicons/cart.png" alt="cart" />
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold"
                style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                  {totalCartItems}
                </span>
              )}
            </a>

            <form action="/api/logout" onSubmit={handleLogout} method="POST">
              <button type="submit" className="p-0 m-0 cursor-pointer">
                <img src="/images/newicons/logout.png" alt="Logout" className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Navbar */}
        <nav className="bg-white text-gray-900 font-bold h-16 relative z-10">
          <div className="flex justify-between items-center px-4 sm:px-6 h-full">
            {/* Left Links */}
            <div className="hidden md:flex gap-6 font-medium text-[20px]">
              {leftLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.link}
                  smooth={true}
                  duration={500}
                  spy={true}
                  className="hover:text-[#aa5fa4] cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Logo */}
            <div className="logo mx-4 relative z-50">
              <img src={logo} alt="Bakery logo" className="h-32 w-auto relative z-50 mt-16" />
            </div>

            {/* Right Links */}
            <div className="hidden md:flex gap-6 font-medium text-[20px]">
              {rightLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.link}
                  smooth={true}
                  duration={500}
                  spy={true}
                  className="hover:text-purple-600 cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-900 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <span className="text-2xl">✕</span> : <span className="text-2xl">☰</span>}
            </button>
          </div>

          {/* Mobile Links */}
          {isMenuOpen && (
            <div className="flex flex-col md:hidden bg-white shadow-lg">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.link}
                  smooth={true}
                  duration={500}
                  spy={true}
                  className="py-3 px-4 text-gray-800 hover:bg-gray-100 border-b border-gray-200 w-full text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </nav>

        {/* Curve Image */}
        <img
          src="/images/new/navcurve.png"
          alt="curveBorder"
          className="relative w-full hidden sm:block -mt-1"
        />
      </div>
    </>
  );
}
