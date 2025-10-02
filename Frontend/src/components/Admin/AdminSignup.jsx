import { useState } from "react";
import { useSignupAdminMutation } from "../../app/ApiSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const AdminSignup = () => {
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
    confirmPassword: "",
  });

  const [SignupAdmin, { isLoading, error }] = useSignupAdminMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (admin.password !== admin.confirmPassword) {
      toast.error("Passwords do not match ❌");
      return;
    }

    try {
      const result = await SignupAdmin(admin).unwrap();
      toast.success("Account created successfully ✅");
      navigate("/api/admin/login");
    } catch (err) {
      toast.error(err?.data?.message || "Signup failed. Please try again.");
    }
  };

  if (isLoading) {
    return <p className="text-center py-4">Loading Signup Form...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">
        Failed to load Signup Form
      </p>
    );
  }

  return (
    <section className="w-full h-[100vh] flex items-center justify-center bg-[#f4f4f4] px-6">
      {/* Signup Box */}
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border-t-4 border-[#aa5fa4] text-center">
        {/* Heading */}
        <h2 className="font-bold text-[42px] md:text-[42px] leading-[56px] mb-6">
          <span className="block text-[#aa5fa4]">Create Admin Account</span>
          <span className="block text-[#333]">Sign Up to Continue</span>
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-5 text-left">
            <label htmlFor="name" className="block text-sm mb-2 text-gray-600">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#aa5fa4] shadow-sm"
            />
          </div>

          {/* Email */}
          <div className="mb-5 text-left">
            <label htmlFor="email" className="block text-sm mb-2 text-gray-600">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#aa5fa4] shadow-sm"
            />
          </div>

          {/* Password */}
          <div className="mb-5 text-left">
            <label
              htmlFor="password"
              className="block text-sm mb-2 text-gray-600"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#aa5fa4] shadow-sm"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-5 text-left">
            <label
              htmlFor="confirmPassword"
              className="block text-sm mb-2 text-gray-600"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Re-enter your password"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#aa5fa4] shadow-sm"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-[22px] bg-[#aa5fa4] text-white font-semibold text-[16px] hover:bg-[#8f4f8a] transition"
          >
            Sign Up
          </button>

          {/* Extra Links */}
          <p className="mt-4 text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/api/admin/login"
              className="text-[#aa5fa4] font-medium hover:underline"
            >
              Login
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};
