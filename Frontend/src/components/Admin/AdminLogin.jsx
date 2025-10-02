import { useState } from "react";
import { useLoginAdminMutation } from "../../app/ApiSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const AdminLogin = () => {
  const [LoginAdmin, { isLoading, error }] = useLoginAdminMutation();
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const result = await LoginAdmin(admin).unwrap();
      toast.success("Login Successful");
      localStorage.setItem("adminToken", result.token);
      navigate("/api/adminDashboard");
    } catch (err) {
      toast.error("Login Failed");
    }
  };

  if (isLoading) {
    return <p className="text-center py-4">Loading Login Form...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">
        Failed to load Login Form
      </p>
    );
  }

  return (
    <section className="w-full h-[100vh] flex items-center justify-center bg-[#f4f4f4] px-6">
      {/* Login Box */}
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-md border-t-4 border-[#aa5fa4] text-center">
        {/* Heading */}
        <h2 className="font-bold text-[42px] md:text-[42px] leading-[56px] mb-6">
          <span className="block text-[#aa5fa4]">Welcome Back Admin</span>
          <span className="block text-[#333]">Login to Continue</span>
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-5 text-left">
            <label
              htmlFor="email"
              className="block text-sm mb-2 text-gray-600"
            >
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
              placeholder="Enter your password"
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
            Login
          </button>

          {/* Extra Links */}
          <p className="mt-4 text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a
              href="/api/admin/signup"
              className="text-[#aa5fa4] font-medium hover:underline"
            >
              Sign Up
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};
